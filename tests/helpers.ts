import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { Page } from "@playwright/test";

export const dist = fileURLToPath(new URL("../dist/", import.meta.url));
export const release = JSON.parse(
  readFileSync(new URL("../src/generated/release.json", import.meta.url), "utf8"),
) as typeof import("../src/generated/release.json");

const files = readdirSync(dist, { recursive: true, encoding: "utf8" }).map((file) =>
  file.replaceAll("\\", "/"),
);
/** Addresses of the site's own pages: neither the demo nor the diagrams that go in a frame. */
export const pages = files
  .filter((file) => file.endsWith("index.html") && !file.startsWith("demo/"))
  .map((file) => `/${file.replace(/index\.html$/, "")}`)
  .sort();
export const html = (path: string) => readFileSync(`${dist}${path.slice(1)}index.html`, "utf8");

/** Collects what no page may do: complain in the console, fail to load or call another server. */
export function watch(page: Page) {
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") problems.push(m.text());
  });
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("requestfailed", (request) => {
    // leaving a page cancels the pictures still on their way
    if (request.failure()?.errorText !== "net::ERR_ABORTED")
      problems.push(`failed: ${request.url()}`);
  });
  page.on("request", (request) => {
    if (!/^(http:\/\/127\.0\.0\.1:4322\/|data:|blob:)/.test(request.url()))
      problems.push(`outside: ${request.url()}`);
  });
  return problems;
}

export const AGENTS = {
  windows:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/150.0 Safari/537.36",
  linux: "Mozilla/5.0 (X11; Linux x86_64; rv:150.0) Gecko/20100101 Firefox/150.0",
  macos: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15",
  android:
    "Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 Chrome/150.0 Mobile Safari/537.36",
};
