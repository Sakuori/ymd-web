// Reads what the site shows out of ymd's releases and source. No side effects: tested on its own.
import { existsSync } from "node:fs";
import { join } from "node:path";

/** The files each system downloads, all from the newest release that has every one of them. */
export function installers(releases, repo) {
  const find = (...endings) => {
    for (const release of releases) {
      const assets = endings.map((ending) => release.assets.find((a) => a.name.endsWith(ending)));
      if (assets.includes(undefined)) continue;
      return assets.map((asset) => {
        const url = `https://github.com/${repo}/releases/download/${release.tag_name}/${asset.name}`;
        const sha256 = /^sha256:([0-9a-f]{64})$/.exec(asset.digest ?? "")?.[1];
        if (!sha256) throw new Error(`${asset.name} has no SHA-256`);
        if (asset.browser_download_url !== url) throw new Error(`${asset.name} is somewhere else`);
        return {
          version: release.tag_name.replace(/^v/, ""),
          date: release.published_at.slice(0, 10),
          name: asset.name,
          size: asset.size,
          sha256,
          url,
        };
      });
    }
    throw new Error(`no release has ${endings.join(" and ")}`);
  };
  return {
    windows: find("_x64-setup.exe"),
    linux: find("_amd64.AppImage", "_amd64.deb"),
    macos: find("_universal.dmg"),
  };
}

/** Where the source of the app has the add-ons. Up to 0.16.0 the core was not a package apart. */
export function depsDir(app) {
  const dirs = ["src-tauri/core/src/deps", "src-tauri/src/deps"].map((dir) => join(app, dir));
  const found = dirs.find((dir) => existsSync(dir));
  if (!found) throw new Error("the source of ymd has no folder for its tools");
  return found;
}

/** An SVG that only draws. The site puts it inside its pages, so it cannot bring code. */
export function drawing(svg, name) {
  if (/<(?:script|foreignObject|style|a|use|image)\b|\son\w+\s*=|javascript:/i.test(svg))
    throw new Error(`${name} has more than a drawing`);
  return svg;
}

/** Published versions of a Keep a Changelog file, newest first. Unreleased changes stay out. */
export function parseChangelog(text) {
  const heading = /^## \[(\d+\.\d+\.\d+)\] - (\d{4}-\d{2}-\d{2})[ \t]*$/gm;
  const found = [...text.matchAll(heading)];
  return found.map((match) => {
    const start = match.index + match[0].length;
    const next = text.indexOf("\n## ", start);
    const body = text
      .slice(start, next < 0 ? undefined : next)
      // the addresses of the versions, at the end of the file
      .replace(/^\[(?:Unreleased|\d+\.\d+\.\d+)\]: .*$/gm, "")
      // Markdown lets HTML through: <kbd> is the only one it uses, anything else is shown as text
      .replace(/`[^`\n]*`|<(?=[a-z/!?])(?!\/?kbd>|https?:)/gi, (m) => (m === "<" ? "&lt;" : m))
      .trim();
    return {
      version: match[1],
      date: match[2],
      highlights: highlights(body),
      body: body.replace(/^###(?= )/gm, "##"),
    };
  });
}

/** What a version is about: the names in bold that open its first entries, or its sections. */
function highlights(body) {
  const names = [...body.matchAll(/^- \*\*([^*]+?)\*\*/gm)].map((m) =>
    m[1].replace(/[:.]$/, "").trim(),
  );
  const short = [...new Set(names)].filter((name) => name.length <= 40);
  const sections = [...body.matchAll(/^### (.+?)[ \t]*$/gm)].map((m) => m[1]);
  return (short.length > 0 ? short : sections).slice(0, 3);
}

/** The add-ons of a version that download something. Karaoke is not in the first ones. */
export function downloadedAddons(deps) {
  const karaoke = existsSync(join(deps, "karaoke.rs")) ? ["karaoke"] : [];
  return ["transcriber", "translator", "separator", ...karaoke];
}

/** Bytes that each add-on downloads, as pinned in the source of the app. */
export function addonSizes(read, karaoke = false) {
  const number = (text) => Number(text.replaceAll("_", ""));
  const one = (text, pattern, what) => {
    const match = pattern.exec(text);
    if (!match) throw new Error(`the source no longer says ${what}`);
    return number(match[1]);
  };
  const program = (text, os, what) =>
    one(
      text,
      new RegExp(`Os::${os}, Arch::X86_64\\) => (?:Some\\()?\\([^)]*?\\b([0-9_]{6,}),`, "s"),
      what,
    );
  const pinned = (name) => {
    const text = read(name);
    return {
      text,
      windows: program(text, "Windows", `the size of the ${name} for Windows`),
      linux: program(text, "Linux", `the size of the ${name} for Linux`),
    };
  };
  const transcriber = pinned("transcriber");
  const speech = one(transcriber.text, /bytes: ([0-9_]{8,}),/, "the size of the speech model");
  const translator = pinned("translator");
  const separator = pinned("separator");
  const fast = one(separator.text, /kuielab-vocals\.onnx",\s*([0-9_]+),/, "the fast model");
  const best = one(separator.text, /kim-vocals-q8_0\.gguf",\s*([0-9_]+),/, "the best model");
  const sung = karaoke && pinned("karaoke");
  return {
    transcriber: { windows: transcriber.windows + speech, linux: transcriber.linux + speech },
    translator: { windows: translator.windows, linux: translator.linux },
    separator: { windows: separator.windows + fast, linux: separator.linux + fast, best },
    ...(karaoke ? { karaoke: { windows: sung.windows, linux: sung.linux } } : {}),
  };
}
