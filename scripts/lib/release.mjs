// Reads what the site shows out of ymd's releases and source. No side effects: tested on its own.

/** The file each system downloads, from the newest release that has one. */
export function installers(releases, repo) {
  const find = (ending) => {
    for (const release of releases) {
      const asset = release.assets.find((a) => a.name.endsWith(ending));
      if (!asset) continue;
      const version = release.tag_name.replace(/^v/, "");
      const url = `https://github.com/${repo}/releases/download/${release.tag_name}/${asset.name}`;
      const sha256 = /^sha256:([0-9a-f]{64})$/.exec(asset.digest ?? "")?.[1];
      if (!sha256) throw new Error(`${asset.name} has no SHA-256`);
      if (asset.browser_download_url !== url) throw new Error(`${asset.name} is somewhere else`);
      return {
        version,
        date: release.published_at.slice(0, 10),
        name: asset.name,
        size: asset.size,
        sha256,
        url,
      };
    }
    throw new Error(`no release has a ${ending}`);
  };
  return {
    windows: [find("_x64-setup.exe")],
    linux: [find("_amd64.AppImage"), find("_amd64.deb")],
    macos: [find("_universal.dmg")],
  };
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
      .replace(/^\[[^\]]+\]: .*$/gm, "") // link definitions at the end of the file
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

/** Bytes that each add-on downloads, as pinned in the source of the app. */
export function addonSizes(read) {
  const number = (text) => Number(text.replaceAll("_", ""));
  const one = (text, pattern, what) => {
    const match = pattern.exec(text);
    if (!match) throw new Error(`the source no longer says ${what}`);
    return number(match[1]);
  };
  const program = (text, os, what) =>
    one(text, new RegExp(`Os::${os}, Arch::X86_64\\) => \\([^)]*?\\b([0-9_]{6,}),`, "s"), what);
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
  return {
    transcriber: { windows: transcriber.windows + speech, linux: transcriber.linux + speech },
    translator: { windows: translator.windows, linux: translator.linux },
    separator: { windows: separator.windows + fast, linux: separator.linux + fast, best },
  };
}
