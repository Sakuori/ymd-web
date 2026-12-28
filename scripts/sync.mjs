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
import { addonSizes, installers, parseChangelog } from "./lib/release.mjs";

const REPO = "Veynd/ymd";
const ADDONS = ["transcriber", "translator", "separator"];
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const app = join(root, ".ymd");
const out = join(root, "src/generated");
const demo = join(root, "public/demo");

const stdio = ["ignore", "inherit", "inherit"];
const run = (command, args, cwd = root) => execFileSync(command, args, { cwd, stdio });
const git = (args) => execFileSync("git", args, { encoding: "utf8" }).trim();

async function releases() {
  const token = process.env.GITHUB_TOKEN;
  const answer = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    signal: AbortSignal.timeout(30_000),
  });
  if (!answer.ok) throw new Error(`GitHub answered ${answer.status} for the releases of ${REPO}`);
  return (await answer.json()).filter((r) => !r.draft && !r.prerelease);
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
cpSync(join(app, "src/assets/brand/isotype.svg"), join(out, "isotype.svg"));
cpSync(join(app, "src/assets/brand/logotype.svg"), join(out, "logotype.svg"));

const texts = {};
for (const lang of ["es", "en"]) {
  const all = JSON.parse(source(`src/i18n/${lang}.json`));
  const names = Object.fromEntries(ADDONS.map((id) => [id, all.deps[id].name]));
  texts[lang] = { addons: all.addons, names };
}
const versions = parseChangelog(source("CHANGELOG.md"));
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
  addons: addonSizes((name) => source(`src-tauri/src/deps/${name}.rs`)),
  texts,
};
writeFileSync(join(out, "release.json"), `${JSON.stringify(release, null, 2)}\n`);

// the demo: the app's own interface, with its sample backend instead of yt-dlp
const built = join(demo, ".tag");
if (!existsSync(built) || readFileSync(built, "utf8") !== tag) {
  // through a shell because pnpm is a .cmd on Windows; the command is a constant
  execSync("pnpm install --frozen-lockfile --ignore-scripts --filter ymd", { cwd: app, stdio });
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
