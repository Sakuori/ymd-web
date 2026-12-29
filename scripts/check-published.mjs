// Compares what the site says with the files that are really published: the size of each
// installer and what each add-on downloads. Needs the network and a `pnpm sync` before.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { depsDir } from "./lib/release.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const release = JSON.parse(read("src/generated/release.json"));
const deps = depsDir(fileURLToPath(new URL("../.ymd", import.meta.url)));
const rust = (name) => readFileSync(join(deps, `${name}.rs`), "utf8");
const token = process.env.GITHUB_TOKEN;

async function published(url) {
  const answer = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(30_000) });
  if (!answer.ok) throw new Error(`${url} answered ${answer.status}`);
  return Number(answer.headers.get("content-length"));
}
async function assets(repo) {
  const answer = await fetch(`https://api.github.com/repos/Sakuori/${repo}/releases`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    signal: AbortSignal.timeout(30_000),
  });
  if (!answer.ok) throw new Error(`${repo} answered ${answer.status}`);
  const releases = await answer.json();
  return (tag, name) => {
    const all = releases.find((r) => r.tag_name === tag)?.assets ?? [];
    const found = all.filter(
      (a) => a.name.includes(name) && /\.(zip|tar\.gz|onnx|gguf)$/.test(a.name),
    );
    if (found.length !== 1) throw new Error(`${repo} ${tag}: ${found.length} files for ${name}`);
    return found[0].size;
  };
}
const version = (name) => /const VERSION: &str = "([^"]+)"/.exec(rust(name))[1];
const SYSTEMS = { windows: "x86_64-pc-windows", linux: "x86_64-unknown-linux" };

const [speech, transcribe, translate, separate, sing] = await Promise.all([
  (async () => {
    const text = rust("transcriber");
    const [, base] = /"(https:\/\/huggingface\.co\/[^"{]+)\{commit\}/.exec(text);
    const [, commit] = /commit = "([0-9a-f]{40})"/.exec(text);
    const [, name] = /"([\w.-]+\.gguf)"/.exec(text);
    return published(`${base}${commit}/${name}`);
  })(),
  assets("ymd-transcribe"),
  assets("ymd-translate"),
  assets("ymd-separate"),
  release.addons.karaoke && assets("ymd-karaoke"),
]);
const expected = { transcriber: {}, translator: {}, separator: {}, ...(sing && { karaoke: {} }) };
for (const [system, target] of Object.entries(SYSTEMS)) {
  expected.transcriber[system] = transcribe(version("transcriber"), target) + speech;
  expected.translator[system] = translate(version("translator"), target);
  expected.separator[system] =
    separate(version("separator"), target) + separate("models-1", "kuielab-vocals");
  if (sing) expected.karaoke[system] = sing(version("karaoke"), target);
}
expected.separator.best = separate("models-1", "kim-vocals");

const wrong = [];
const check = (what, says, is) => {
  console.info(`${says === is ? "ok " : "BAD"} ${what}: ${says}`);
  if (says !== is) wrong.push(`${what}: the site says ${says}, it is ${is}`);
};
for (const [addon, sizes] of Object.entries(expected))
  for (const [part, is] of Object.entries(sizes))
    check(`${addon} ${part}`, release.addons[addon][part], is);
await Promise.all(
  Object.values(release.installers)
    .flat()
    .map(async ({ name, size, url }) => check(name, size, await published(url))),
);
if (wrong.length > 0) {
  console.error(wrong.join("\n"));
  process.exitCode = 1;
}
