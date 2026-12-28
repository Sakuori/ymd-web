import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { inlineScripts, withPolicy } from "./policy.mjs";

const hash = (code) => `'sha256-${createHash("sha256").update(code).digest("base64")}'`;

test("only the inline scripts a browser runs get a hash", () => {
  const html = `<script>one()</script><script src="/a.js"></script><script type="module">two()</script>
    <script type="application/json">{"three":3}</script><script>one()</script>`;
  assert.deepEqual(inlineScripts(html), [hash("one()"), hash("two()")]);
});

test("line endings do not change the hash", () => {
  assert.deepEqual(inlineScripts("<script>a()\r\nb()</script>"), [hash("a()\nb()")]);
});

test("the policy goes before any script, after the charset", () => {
  const html = `<html><head><meta charset="utf-8"><script>one()</script></head></html>`;
  const page = withPolicy(html);
  assert.match(
    page,
    /^<html><head><meta charset="utf-8"><meta http-equiv="content-security-policy"/,
  );
  assert.ok(page.includes(hash("one()")));
  assert.match(page, /default-src 'none'/);
  assert.doesNotMatch(page, /script-src[^;]*unsafe-inline/);
});

test("the demo has no network", () => {
  const page = withPolicy("<head></head>", true);
  assert.match(page, /connect-src 'none'/);
  assert.match(page, /form-action 'none'/);
});

test("a page without a head, or with a policy already, stops the build", () => {
  assert.throws(() => withPolicy("<p>hello</p>"), /no <head>/);
  assert.throws(() => withPolicy(withPolicy("<head></head>")), /already/);
});
