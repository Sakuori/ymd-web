import { existsSync } from "node:fs";
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { dist, html, pages, watch } from "./helpers";

const ORIGIN = "https://ymd.galexbh.dev";

// every page, in groups so they run side by side
const GROUPS = 12;
for (let group = 0; group < GROUPS; group += 1) {
  test(`every page loads clean and fits any screen, group ${group + 1}`, async ({ page }) => {
    const problems = watch(page);
    for (const path of pages.filter((_, i) => i % GROUPS === group)) {
      await page.setViewportSize({ width: 1366, height: 768 });
      await page.goto(path);
      const lang = path.startsWith("/en/") ? "en" : "es";
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("h1"), path).toHaveCount(1);
      await expect(page.locator('meta[name="description"]').first()).toHaveAttribute(
        "content",
        /.{15,}/,
      );
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", ORIGIN + path);
      for (const width of [1366, 390]) {
        await page.setViewportSize({ width, height: 768 });
        const extra = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(extra, `${path} at ${width}px`).toBeLessThanOrEqual(1);
        // no table wider than the article, unless it scrolls on its own
        const wide = await page.evaluate(() =>
          [...document.querySelectorAll<HTMLElement>("main table")]
            .filter((t) => t.offsetWidth > (t.parentElement?.clientWidth ?? 0) + 1)
            .map((t) => t.innerText.slice(0, 40)),
        );
        expect(wide, `${path} at ${width}px`).toEqual([]);
      }
    }
    expect(problems).toEqual([]);
  });
}

test("every page has its twin in the other language", () => {
  const twins = pages.map((path) =>
    path.startsWith("/en/") ? path.replace("/en/", "/") : `/en${path}`,
  );
  expect(twins.sort()).toEqual(pages);
});

test("every internal link leads somewhere, with its anchor", () => {
  const anchors = new Map<string, Set<string>>();
  const ids = (path: string) => {
    let found = anchors.get(path);
    if (!found) {
      found = new Set([...html(path).matchAll(/\sid="?([^"\s>]+)/g)].map((m) => m[1]));
      anchors.set(path, found);
    }
    return found;
  };
  const broken: string[] = [];
  for (const path of pages) {
    for (const [, raw] of html(path).matchAll(/\s(?:href|src|data-archify)="?([^"\s>]+)/g)) {
      const url = new URL(raw.replaceAll("&amp;", "&"), ORIGIN + path);
      if (url.origin !== ORIGIN) continue;
      const target = decodeURIComponent(url.pathname);
      const isPage = pages.includes(target);
      if (!isPage && !(existsSync(dist + target.slice(1)) && !target.endsWith("/")))
        broken.push(`${path} -> ${raw}`);
      const anchor = decodeURIComponent(url.hash.slice(1));
      if (isPage && anchor && !ids(target).has(anchor)) broken.push(`${path} -> ${raw}`);
    }
  }
  expect(broken).toEqual([]);
});

test("nothing links to the old addresses of the site", () => {
  const old = /(?:href|src)="?(?:https:\/\/(?:galexbh|veynd)\.github\.io)?\/ymd\//;
  const found = pages.filter((path) => old.test(html(path)));
  expect(found).toEqual([]);
});

const SAMPLE = [
  "/",
  "/en/",
  "/descargar/",
  "/probar/",
  "/add-ons/",
  "/add-ons/separador/",
  "/add-ons/telegram/",
  "/add-ons/karaoke/",
  "/novedades/",
  "/novedades/0.16.0/",
  "/guia/separar/",
  "/guia/karaoke/",
  "/guia/telegram/",
  "/en/solucion-de-problemas/",
  "/desarrollo/tests-y-ci/",
  "/no-existe/",
];
const isSearch = (nodes: { html: string }[]) =>
  nodes.every(({ html }) => /^<button data-open-modal/.test(html));
for (const colorScheme of ["light", "dark"] as const) {
  for (const path of SAMPLE) {
    test(`accessible: ${path} in ${colorScheme}`, async ({ browser }) => {
      const context = await browser.newContext({ colorScheme, reducedMotion: "reduce" });
      const page = await context.newPage();
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
        .analyze();
      const found = violations
        // Starlight's search button is called "Buscar" and also draws its shortcut, which it
        // declares in aria-keyshortcuts: the shortcut is not part of its name.
        .filter((v) => !(v.id === "label-content-name-mismatch" && isSearch(v.nodes)))
        .map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`);
      expect(found).toEqual([]);
      await context.close();
    });
  }
}
