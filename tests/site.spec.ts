import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { gzipSync } from "node:zlib";
import { expect, test } from "@playwright/test";
import { AGENTS, html, pages, release, watch } from "./helpers";

const { installers } = release;
const RELEASE =
  /^https:\/\/github\.com\/Sakuori\/ymd\/releases\/download\/v\d+\.\d+\.\d+\/ymd_[\w.-]+$/;

test.describe("download", () => {
  for (const system of ["windows", "linux", "macos"] as const) {
    test.describe(system, () => {
      test.use({ userAgent: AGENTS[system] });
      test("the home page offers the visitor's own installer", async ({ page }) => {
        await page.goto("/");
        const button = page.locator(".hero .pill");
        await expect(button).toHaveAttribute("href", installers[system][0].url);
        await expect(button).toBeInViewport();
      });
      test("the download page starts on the visitor's system", async ({ page }) => {
        await page.goto("/descargar/");
        await expect(page.locator("[data-system]:visible")).toHaveCount(1);
        const shown = page.locator(`[data-system="${system}"]`);
        await expect(shown).toBeVisible();
        for (const file of installers[system]) {
          await expect(shown.locator(`a[href="${file.url}"]`)).toBeVisible();
          await expect(shown).toContainText(file.sha256);
        }
      });
    });
  }

  test("a system left behind says so", async ({ page }) => {
    test.skip(installers.macos[0].version === release.tag.slice(1), "every system is up to date");
    await page.goto("/descargar/");
    await page.getByRole("button", { name: "Mac" }).click();
    const mac = page.locator('[data-system="macos"]');
    await expect(mac).toContainText(`ymd ${installers.macos[0].version} para Mac`);
    await expect(mac).toContainText("Es la última versión con instalador para Mac");
  });

  test.describe("on a phone", () => {
    test.use({ userAgent: AGENTS.android, viewport: { width: 390, height: 844 } });
    test("the button leads to the page that explains it", async ({ page }) => {
      await page.goto("/");
      const button = page.locator(".hero .pill");
      await expect(button).toBeInViewport();
      await button.click();
      await expect(page).toHaveURL("/descargar/");
      await expect(page.getByText("ymd es para computadora")).toBeVisible();
    });
  });

  test.describe("without scripts", () => {
    test.use({ javaScriptEnabled: false });
    test("the demo says what it needs instead of offering a dead button", async ({ page }) => {
      await page.goto("/probar/");
      await expect(page.getByText("activa JavaScript")).toBeVisible();
      await expect(page.locator("[data-open]")).toBeHidden();
    });
    test("the three systems are in sight", async ({ page }) => {
      await page.goto("/descargar/");
      await expect(page.locator("[data-system]:visible")).toHaveCount(3);
      await page.goto("/");
      await expect(page.locator(".hero .pill")).toHaveAttribute("href", "/descargar/");
    });
  });

  test("the commands that check a file name the real one", async ({ page }) => {
    await page.goto("/en/descargar/");
    for (const [first] of Object.values(installers))
      await expect(page.locator("code", { hasText: first.name })).toHaveCount(1);
  });

  test("the buttons only lead to published releases of ymd", () => {
    for (const path of pages) {
      for (const [, link] of html(path).matchAll(/class="pill[^>]*href="?([^"\s>]+)/g)) {
        if (/^https?:/.test(link)) expect(link).toMatch(RELEASE);
      }
    }
  });
});

test.describe("demo", () => {
  test.use({ locale: "es-HN" });
  test("it loads only when asked, and it works without network or storage", async ({ page }) => {
    const problems = watch(page);
    const asked: string[] = [];
    page.on("request", (r) => r.url().includes("/demo/") && asked.push(r.url()));
    await page.goto("/probar/");
    await page.waitForLoadState("networkidle");
    expect(asked).toEqual([]);

    await page.getByRole("button", { name: "Abrir la demostración" }).click();
    await expect(page.getByText("no descarga nada.").last()).toBeVisible();
    const frame = page.locator("iframe");
    // the notice and the way out come before the app, also for the keyboard
    await expect(page.locator(".demo-bar + .demo-stage iframe")).toHaveCount(1);
    await expect(frame).toHaveAttribute("sandbox", "allow-scripts allow-forms");
    const app = page.frameLocator("iframe");
    await expect(app.getByRole("heading", { name: "Recibir" })).toBeVisible();
    await app.getByTestId("home-url-input").fill("https://www.youtube.com/watch?v=ymdDemo000a");
    await app.getByTestId("home-ingest").click();
    await expect(app.getByTestId("jobs-ledger")).toContainText(/Descargando|Archivado/);
    expect(problems).toEqual([]);

    // what it could try, and must not reach
    const inside = page.frames().find((f) => f.url().includes("/demo/"));
    const tries = await inside?.evaluate(async () => {
      const refused = async (run: () => unknown) => {
        try {
          await run();
          return false;
        } catch {
          return true;
        }
      };
      return {
        elsewhere: await refused(() => fetch("https://example.com/")),
        here: await refused(() => fetch("/")),
        storage: await refused(() => localStorage.length),
        parent: await refused(() => window.parent.document.title),
      };
    });
    expect(tries).toEqual({ elsewhere: true, here: true, storage: true, parent: true });

    await page.getByRole("button", { name: "Cerrar la demostración" }).click();
    await expect(frame).toHaveCount(0);
  });

  test("no form of the demo reaches another server", async ({ page, context }) => {
    const reached: string[] = [];
    const other = createServer((request, response) => {
      reached.push(request.url ?? "");
      response.end();
    });
    await new Promise<void>((ready) => other.listen(0, "127.0.0.1", ready));
    const { port } = other.address() as AddressInfo;
    const send = (address: string) => {
      const form = document.createElement("form");
      form.action = address;
      document.body.append(form);
      form.submit();
    };
    await page.goto("/probar/");
    await page.getByRole("button", { name: "Abrir la demostración" }).click();
    await expect(page.frameLocator("iframe").getByTestId("home-url-input")).toBeVisible();
    const inside = page.frames().find((f) => f.url().includes("/demo/"));
    // the browser may close the frame when it stops the form
    await inside?.evaluate(send, `http://127.0.0.1:${port}/demo`).catch(() => {});
    // the same form from a page without a policy does arrive
    const free = await context.newPage();
    await free.evaluate(send, `http://127.0.0.1:${port}/control`);
    await expect.poll(() => reached).toContain("/control?");
    await page.waitForTimeout(500);
    expect(reached.filter((url) => url.startsWith("/demo"))).toEqual([]);
    other.close();
  });

  test("a narrow screen gets the captures instead", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/probar/");
    await expect(page.getByRole("button", { name: "Abrir la demostración" })).toBeHidden();
    await expect(page.locator(".capture:visible")).toHaveCount(2);
  });
});

test.describe("theme", () => {
  test.use({ colorScheme: "dark" });
  test("follows the system until one is chosen, and the choice reaches the guide", async ({
    page,
  }) => {
    await page.goto("/");
    const root = page.locator("html");
    await expect(root).toHaveAttribute("data-theme", "dark");
    await page.getByRole("button", { name: "Cambiar a tema claro" }).click();
    await expect(root).toHaveAttribute("data-theme", "light");
    await page.goto("/guia/instalacion/");
    await expect(root).toHaveAttribute("data-theme", "light");
    await page.getByRole("button", { name: "Cambiar a tema oscuro" }).click();
    await page.goto("/novedades/");
    await expect(root).toHaveAttribute("data-theme", "dark");
  });

  test("works when the browser blocks storage", async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, "localStorage", {
        get() {
          throw new DOMException("blocked", "SecurityError");
        },
      });
    });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.getByRole("button", { name: "Cambiar a tema claro" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });
});

test("the language link keeps the page", async ({ page }) => {
  for (const [from, to] of [
    ["/add-ons/separador/", "/en/add-ons/separador/"],
    ["/en/guia/separar/", "/guia/separar/"],
  ]) {
    await page.goto(from);
    await page.locator(".site-bar .tools a").click();
    await expect(page).toHaveURL(to);
  }
});

test("on a phone the menu opens in the site and in the guide", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menú" }).click();
  await page.locator(".site-menu").getByRole("link", { name: "Guía" }).click();
  await expect(page).toHaveURL("/guia/instalacion/");
  await expect(page.getByRole("button", { name: "Cambiar a tema oscuro" })).toBeInViewport();
  await page.getByRole("button", { name: "Menú" }).click();
  await page.locator(".site-links").getByRole("link", { name: "Novedades" }).click();
  await expect(page).toHaveURL("/novedades/");
});

test("a lost address speaks its language", async ({ page }) => {
  await page.goto("/no-existe/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Aquí no hay nada archivado");
  await expect(page.getByRole("link", { name: "Guía", exact: true })).toBeVisible();
  await page.goto("/en/missing/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nothing filed here");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("link", { name: "Guide", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Español" }).click();
  await expect(page).toHaveURL("/");
});

test("the news start at the published version and leave out what is not out", async ({ page }) => {
  await page.goto("/novedades/");
  const versions = page.locator(".news li");
  await expect(versions.first()).toContainText(release.tag.slice(1));
  await expect(page.getByText("Unreleased")).toHaveCount(0);
  await versions.first().getByRole("link").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(`ymd ${release.tag.slice(1)}`);
});

test("the search of the guide finds pages under the security policy", async ({ page }) => {
  const problems = watch(page);
  await page.goto("/guia/instalacion/");
  await page.locator("site-search button[data-open-modal]").click();
  await page.locator("site-search input").fill("karaoke");
  await expect(page.locator("site-search").getByRole("link").first()).toBeVisible();
  expect(problems).toEqual([]);
});

test("the diagrams follow the theme of the page", async ({ page }) => {
  const problems = watch(page);
  await page.goto("/desarrollo/arquitectura/");
  const first = page.frameLocator("iframe[data-archify]").first();
  await expect(first.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Cambiar a tema oscuro" }).click();
  await expect(first.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(problems).toEqual([]);
});

test("the home page stays light", async ({ page }) => {
  let code = 0;
  let all = 0;
  const pending: Promise<void>[] = [];
  page.on("response", (response) => {
    pending.push(
      response.body().then((body) => {
        const type = response.headers()["content-type"] ?? "";
        const sent = /image\/(webp|png)/.test(type) ? body.length : gzipSync(body).length;
        all += sent;
        if (!type.startsWith("image/")) code += sent;
      }),
    );
  });
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await Promise.all(pending);
  expect(code).toBeLessThan(60_000);
  expect(all).toBeLessThan(400_000);
  console.info(`home: ${code} bytes of code, ${all} in all`);
});
