// Content security policy of every page, written into its HTML after the build because GitHub
// Pages cannot send headers. Only code of this site runs: files of its own, and the inline
// scripts it was built with, each by its hash.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

/** The page may load from its own server and nowhere else. */
const SITE = {
  "default-src": "'none'",
  "script-src": "'self' 'wasm-unsafe-eval'", // the guide's search is WebAssembly
  "style-src": "'self' 'unsafe-inline'",
  "img-src": "'self' data:",
  "font-src": "'self' data:",
  "connect-src": "'self'",
  "frame-src": "'self'",
  "worker-src": "'self'",
  "base-uri": "'none'",
  "form-action": "'none'",
};
/** The demo has no network at all. */
const DEMO = {
  ...SITE,
  "script-src": "'self'",
  "img-src": "'self' data: blob:",
  "connect-src": "'none'",
  "frame-src": "'none'",
  "worker-src": "'none'",
};

const RUNS = /^(?:module|text\/javascript|application\/javascript|importmap|speculationrules)?$/i;

/** `sha256-…` of each inline script of a page that a browser would run. */
export function inlineScripts(html) {
  const found = new Set();
  for (const [, attributes, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const type = /\btype\s*=\s*["']?([^"'\s>]*)/i.exec(attributes)?.[1] ?? "";
    if (/\bsrc\s*=/i.test(attributes) || !RUNS.test(type) || code === "") continue;
    // the browser hashes the text after joining the line endings of Windows
    const text = code.replace(/\r\n?/g, "\n");
    found.add(`'sha256-${createHash("sha256").update(text).digest("base64")}'`);
  }
  return [...found];
}

export function withPolicy(html, demo = false) {
  if (/http-equiv\s*=\s*["']?content-security-policy/i.test(html))
    throw new Error("it already has a policy");
  const rules = { ...(demo ? DEMO : SITE) };
  rules["script-src"] = [rules["script-src"], ...inlineScripts(html)].join(" ");
  const text = Object.entries(rules)
    .map(([name, value]) => `${name} ${value}`)
    .join("; ");
  const meta = `<meta http-equiv="content-security-policy" content="${text}">`;
  // before anything that could run; the charset stays first
  const next = html.replace(/<head\b[^>]*>(?:\s*<meta charset[^>]*>)?/i, (head) => head + meta);
  if (next === html) throw new Error("it has no <head>");
  return next;
}

export function policy() {
  return {
    name: "ymd-policy",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const pages = readdirSync(root, { recursive: true, encoding: "utf8" }).filter(
          (file) => file.endsWith(".html") && !/^google[0-9a-f]+\.html$/.test(file),
        );
        for (const page of pages) {
          const file = join(root, page);
          const demo = relative(root, file).split(sep)[0] === "demo";
          try {
            writeFileSync(file, withPolicy(readFileSync(file, "utf8"), demo));
          } catch (error) {
            throw new Error(`${page}: ${error.message}`, { cause: error });
          }
        }
        logger.info(`policy in ${pages.length} pages`);
      },
    },
  };
}
