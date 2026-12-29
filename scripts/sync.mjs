// Takes what the site shares with the app from its latest published release, at one fixed tag:
// design tokens, brand, add-on pictures and texts, add-on sizes, CHANGELOG.md, the installers of
// each system and the browser demo. Nothing it writes is committed.
//
//   node scripts/sync.mjs            the latest release
//   YMD_TAG=v0.16.0 node scripts/sync.mjs
//
// GITHUB_TOKEN is optional: it only raises the rate limit of the API.
import { execFileSync, execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  addonSizes,
  depsDir,
  downloadedAddons,
  drawing,
  installers,
  parseChangelog,
} from "./lib/release.mjs";

const REPO = "Sakuori/ymd";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const app = join(root, ".ymd");
const out = join(root, "src/generated");
const demo = join(root, "public/demo");

const stdio = ["ignore", "inherit", "inherit"];
// the programs it starts, the build of the app among them, do not get the token
const { GITHUB_TOKEN: token, ...env } = process.env;
const run = (command, args, cwd = root) => execFileSync(command, args, { cwd, env, stdio });
const git = (args) => execFileSync("git", args, { encoding: "utf8" }).trim();

async function releases(page = 1) {
  const list = `https://api.github.com/repos/${REPO}/releases?per_page=100&page=${page}`;
  const answer = await fetch(list, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    signal: AbortSignal.timeout(30_000),
  });
  if (!answer.ok) throw new Error(`GitHub answered ${answer.status} for the releases of ${REPO}`);
  const found = await answer.json();
  const rest = found.length === 100 ? await releases(page + 1) : [];
  return [...found.filter((r) => !r.draft && !r.prerelease), ...rest];
}

const published = await releases();
const tag = process.env.YMD_TAG || published[0]?.tag_name;
if (!/^v\d+\.\d+\.\d+$/.test(tag ?? "")) throw new Error(`not a release tag: ${tag}`);
const upTo = published.slice(published.findIndex((r) => r.tag_name === tag));
if (upTo[0]?.tag_name !== tag) throw new Error(`${tag} is not a published release`);

// the source, at that tag and nothing else
const stamp = join(app, ".tag");
if (!existsSync(stamp) || readFileSync(stamp, "utf8") !== tag) {
  rmSync(app, { recursive: true, force: true });
  run("git", [
    ...["-c", "advice.detachedHead=false", "clone", "--quiet", "--depth", "1"],
    ...["--branch", tag, `https://github.com/${REPO}.git`, app],
  ]);
  writeFileSync(stamp, tag);
}
const commit = git(["-C", app, "rev-parse", "HEAD"]);
const source = (path) => readFileSync(join(app, path), "utf8");

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "changelog"), { recursive: true });
cpSync(join(app, "src/styles/tokens.css"), join(out, "tokens.css"));
cpSync(join(app, "src/assets/addons"), join(out, "addons"), { recursive: true });
for (const name of ["isotype.svg", "logotype.svg"])
  writeFileSync(join(out, name), drawing(source(`src/assets/brand/${name}`), name));

const downloaded = downloadedAddons(depsDir(app));
const texts = {};
for (const lang of ["es", "en"]) {
  const all = JSON.parse(source(`src/i18n/${lang}.json`));
  const names = {
    ...Object.fromEntries(downloaded.map((id) => [id, all.deps[id].name])),
    // it comes with ymd and is called that in every language
    telegram: "Telegram",
  };
  texts[lang] = { addons: all.addons, names };
}
// up to 0.16.0 the changelog links to the first address of this site, which no longer exists
const changelog = source("CHANGELOG.md").replaceAll(
  "https://galexbh.github.io/ymd/",
  "https://ymd.galexbh.dev/",
);
const versions = parseChangelog(changelog);
if (versions[0]?.version !== tag.slice(1))
  throw new Error(`CHANGELOG.md starts at ${versions[0]?.version}, not at ${tag}`);
for (const { version, date, highlights, body } of versions) {
  const head = JSON.stringify({ version, date, highlights });
  writeFileSync(join(out, "changelog", `${version}.md`), `---\n${head}\n---\n\n${body}\n`);
}
const release = {
  tag,
  commit,
  installers: installers(upTo, REPO),
  addons: addonSizes(
    (name) => readFileSync(join(depsDir(app), `${name}.rs`), "utf8"),
    downloaded.includes("karaoke"),
  ),
  texts,
};
writeFileSync(join(out, "release.json"), `${JSON.stringify(release, null, 2)}\n`);

// the demo: the app's own interface, with its sample backend instead of yt-dlp
const built = join(demo, ".tag");
if (!existsSync(built) || readFileSync(built, "utf8") !== tag) {
  // through a shell because pnpm is a .cmd on Windows; the command is a constant
  execSync("pnpm install --frozen-lockfile --ignore-scripts --filter ymd", {
    cwd: app,
    env,
    stdio,
  });
  rmSync(demo, { recursive: true, force: true });
  const vite = join(app, "node_modules/vite/bin/vite.js");
  run(
    process.execPath,
    [vite, "build", "--mode", "mock", "--base", "/demo/", "--outDir", demo, "--emptyOutDir"],
    app,
  );
  writeFileSync(built, tag);
}
console.info(`ymd ${tag} (${commit.slice(0, 7)}), ${versions.length} versions`);
