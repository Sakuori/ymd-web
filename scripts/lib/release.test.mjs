import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import {
  addonSizes,
  depsDir,
  downloadedAddons,
  drawing,
  installers,
  parseChangelog,
} from "./release.mjs";

const REPO = "Sakuori/ymd";
const asset = (tag, name, size = 10) => ({
  name,
  size,
  digest: `sha256:${"a".repeat(64)}`,
  browser_download_url: `https://github.com/${REPO}/releases/download/${tag}/${name}`,
});
const release = (tag, date, names) => ({
  tag_name: tag,
  published_at: `${date}T10:00:00Z`,
  assets: names.map((name) => asset(tag, name)),
});
const PC = (v) => [`ymd_${v}_x64-setup.exe`, `ymd_${v}_amd64.AppImage`, `ymd_${v}_amd64.deb`];

test("each system gets the newest release that has its installer", () => {
  const found = installers(
    [
      release("v2.0.0", "2026-02-02", PC("2.0.0")),
      release("v1.0.0", "2026-01-01", [...PC("1.0.0"), "ymd_1.0.0_universal.dmg"]),
    ],
    REPO,
  );
  assert.equal(found.windows[0].version, "2.0.0");
  assert.equal(found.windows[0].date, "2026-02-02");
  assert.deepEqual(
    found.linux.map((f) => f.name),
    ["ymd_2.0.0_amd64.AppImage", "ymd_2.0.0_amd64.deb"],
  );
  assert.equal(found.macos[0].version, "1.0.0");
  assert.equal(
    found.macos[0].url,
    "https://github.com/Sakuori/ymd/releases/download/v1.0.0/ymd_1.0.0_universal.dmg",
  );
});

test("the two files of Linux always come from the same release", () => {
  const { linux } = installers(
    [
      release("v2.0.0", "2026-02-02", ["ymd_2.0.0_x64-setup.exe", "ymd_2.0.0_amd64.AppImage"]),
      release("v1.0.0", "2026-01-01", [...PC("1.0.0"), "ymd_1.0.0_universal.dmg"]),
    ],
    REPO,
  );
  assert.deepEqual(
    linux.map((f) => f.version),
    ["1.0.0", "1.0.0"],
  );
});

test("what comes from the app cannot bring code into the pages", () => {
  const [{ body }] = parseChangelog(
    "## [1.0.0] - 2026-01-01\n\n- <kbd>Ctrl</kbd> `<b>` <script>x()</script> <img src=x onerror=x()> <https://a.b>",
  );
  assert.equal(
    body,
    "- <kbd>Ctrl</kbd> `<b>` &lt;script>x()&lt;/script> &lt;img src=x onerror=x()> <https://a.b>",
  );
  assert.equal(drawing('<svg><path d="M0 0"/></svg>', "a.svg"), '<svg><path d="M0 0"/></svg>');
  assert.throws(() => drawing("<svg><script>x()</script></svg>", "a.svg"), /a\.svg/);
  assert.throws(() => drawing('<svg onload="x()"/>', "a.svg"), /a\.svg/);
});

test("a system without any installer, a file without its sum or a strange address stop it", () => {
  assert.throws(() => installers([release("v2.0.0", "2026-02-02", PC("2.0.0"))], REPO), /\.dmg/);
  const all = [...PC("1.0.0"), "ymd_1.0.0_universal.dmg"];
  const unsigned = release("v1.0.0", "2026-01-01", all);
  delete unsigned.assets[0].digest;
  assert.throws(() => installers([unsigned], REPO), /SHA-256/);
  const moved = release("v1.0.0", "2026-01-01", all);
  moved.assets[0].browser_download_url = "https://example.com/ymd.exe";
  assert.throws(() => installers([moved], REPO), /somewhere else/);
});

test("the changelog leaves out what is not published", () => {
  const versions = parseChangelog(
    [
      "# Changelog",
      "## [Unreleased]\n\n- **Secreto**: todavía no.",
      "## [1.1.0] - 2026-02-02\n\n### Novedades\n\n- **Separar voz**: divide.\n- **Separador**: hace.\n- **Separar voz**: otra vez.",
      "## [1.0.0] - 2026-01-01\n\n### Correcciones\n\n- Una.\n\n[1.0.0]: https://example.com",
    ].join("\n\n"),
  );
  assert.deepEqual(
    versions.map((v) => [v.version, v.date]),
    [
      ["1.1.0", "2026-02-02"],
      ["1.0.0", "2026-01-01"],
    ],
  );
  assert.deepEqual(versions[0].highlights, ["Separar voz", "Separador"]);
  assert.deepEqual(versions[1].highlights, ["Correcciones"]);
  assert.equal(versions[1].body, "## Correcciones\n\n- Una.");
  assert.ok(!versions.some((v) => v.body.includes("Secreto")));
});

test("the sizes come from the source of the app, and a change of shape is an error", () => {
  const program = (win, linux) =>
    `(Os::Windows, Arch::X86_64) => ("x86_64-pc.zip", ArchiveKind::Zip, ${win}, "aa"),
     (Os::Linux, Arch::X86_64) => ("x86_64-linux.tar.gz", ArchiveKind::TarGz, ${linux}, "bb"),`;
  const files = {
    transcriber: `${program("2_000_000", "3_000_000")} bytes: 740_000_000,`,
    translator: program("315_198", "412_367"),
    separator: `${program("24_000_000", "26_000_000")}
      model("kuielab-vocals.onnx", 29_000_000, "x") model("kim-vocals-q8_0.gguf", 251_000_000, "y")`,
  };
  const sizes = addonSizes((name) => files[name]);
  assert.deepEqual(sizes.transcriber, { windows: 742_000_000, linux: 743_000_000 });
  assert.deepEqual(sizes.translator, { windows: 315_198, linux: 412_367 });
  assert.deepEqual(sizes.separator, { windows: 53_000_000, linux: 55_000_000, best: 251_000_000 });
  assert.throws(() => addonSizes(() => "fn nothing() {}"), /no longer says/);
  assert.equal(sizes.karaoke, undefined);
});

test("Karaoke is there from the version that brings it, and then it has to say its size", (t) => {
  const deps = mkdtempSync(join(tmpdir(), "ymd-web-"));
  t.after(() => rmSync(deps, { recursive: true }));
  assert.deepEqual(downloadedAddons(deps), ["transcriber", "translator", "separator"]);
  writeFileSync(join(deps, "karaoke.rs"), "");
  assert.equal(downloadedAddons(deps)[3], "karaoke");

  const pins = (some, close) =>
    `(Os::Windows, Arch::X86_64) => ${some}("x.zip", ArchiveKind::Zip, 1_000_000, "aa")${close},
     (Os::Linux, Arch::X86_64) => ${some}("x.tar.gz", ArchiveKind::TarGz, 1_100_000, "bb")${close},
     bytes: 740_000_000, kuielab-vocals.onnx", 29_000_000, kim-vocals-q8_0.gguf", 251_000_000,`;
  for (const text of [pins("", ""), pins("Some(", ")")])
    assert.deepEqual(addonSizes(() => text, true).karaoke, {
      windows: 1_000_000,
      linux: 1_100_000,
    });
  const without = (name) => (name === "karaoke" ? "=> None" : pins("", ""));
  assert.throws(() => addonSizes(without, true), /the size of the karaoke for Windows/);
});

test("the add-ons are found where each version has them", (t) => {
  const app = mkdtempSync(join(tmpdir(), "ymd-web-"));
  t.after(() => rmSync(app, { recursive: true }));
  assert.throws(() => depsDir(app), /no folder/);
  for (const dir of ["src-tauri/src/deps", "src-tauri/core/src/deps"]) {
    mkdirSync(join(app, dir), { recursive: true });
    assert.equal(depsDir(app), join(app, dir));
  }
});
