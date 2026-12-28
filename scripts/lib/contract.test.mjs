// The cookie bridge contract is published in the guide, in both languages. The extension of the
// app must keep to it: same key, and the ID that Chrome derives from it.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");
const { key } = JSON.parse(read(".ymd/extension/manifest.json"));

/** Chrome's extension ID: sha256 of the key, first 16 bytes, each nibble mapped 0-f to a-p. */
const extensionId = (base64) =>
  [...createHash("sha256").update(Buffer.from(base64, "base64")).digest("hex").slice(0, 32)]
    .map((nibble) => String.fromCharCode("a".charCodeAt(0) + parseInt(nibble, 16)))
    .join("");

for (const page of ["desarrollo/puente-de-cookies.md", "en/desarrollo/puente-de-cookies.md"]) {
  test(`${page} publishes the key and the ID of the extension`, () => {
    const doc = read(`src/content/docs/${page}`);
    assert.equal(/```\s*\n(MII[A-Za-z0-9+/=]+)\s*\n```/.exec(doc)?.[1], key);
    const id = /(?:Extension ID|ID de la extensión).*?`([a-p]{32})`/.exec(doc)?.[1];
    assert.equal(id, extensionId(key));
  });
}
