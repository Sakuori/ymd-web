// Takes the captures of the site from the demo, with its made-up files, and draws the cards shown
// when a page is shared. Run it when the app changes its looks: `pnpm sync && pnpm pictures`.
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const server = createServer((request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  try {
    const body = readFileSync(join(root, "public", pathname.replace(/\/$/, "/index.html")));
    response.writeHead(200, { "Content-Type": TYPES[extname(pathname) || ".html"] ?? "" });
    response.end(body);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
const base = `http://127.0.0.1:${server.address().port}/demo/?scenario=complete&platform=windows`;
const browser = await chromium.launch();

async function captures(lang, theme) {
  const context = await browser.newContext({
    viewport: { width: 1240, height: 780 },
    deviceScaleFactor: 2,
    colorScheme: theme,
    locale: lang === "es" ? "es-HN" : "en-US",
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  await page.clock.install({ time: new Date("2026-12-28T15:00:00Z") });
  await page.goto(base);
  await page.clock.runFor(800);
  const input = page.getByTestId("home-url-input");
  const link = (id) => `https://www.youtube.com/watch?v=${id}`;
  const download = async (id, wait) => {
    await input.fill(link(id));
    await page.clock.runFor(1500);
    await input.press("Enter");
    await page.clock.runFor(1200 + wait);
  };
  const shoot = async (name) => {
    await page.mouse.move(0, 0);
    await page.evaluate(() => document.activeElement?.blur());
    const file = join(root, `src/assets/captures/${name}-${lang}-${theme}.webp`);
    await sharp(await page.screenshot())
      .webp({ quality: 90 })
      .toFile(file);
  };
  await download("ymdDemo000a", 9000);
  await download("ymdDemo000e", 1500);
  // a pasted link opens the card of the video
  await input.fill(link("ymdDemo00cc"));
  await input.evaluate((field) => {
    const clipboardData = new DataTransfer();
    clipboardData.setData("text", field.value);
    field.dispatchEvent(new ClipboardEvent("paste", { clipboardData, bubbles: true }));
  });
  await page.clock.runFor(1100);
  await page.setViewportSize({ width: 1010, height: 640 });
  await page.clock.runFor(300);
  await shoot("receive");
  await page.setViewportSize({ width: 1240, height: 780 });
  await input.press("Enter");
  await page.clock.runFor(45_000);
  await page.getByTestId("nav-catalog").click();
  await page.clock.runFor(600);
  await shoot("catalog");
  await context.close();
}

async function card(lang, lines) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const data = (file, type) =>
    `data:${type};base64,${readFileSync(join(root, file)).toString("base64")}`;
  const tokens = readFileSync(join(root, "src/generated/tokens.css"), "utf8");
  const logo = readFileSync(join(root, "src/generated/logotype.svg"), "utf8");
  await page.setContent(`<html data-theme="light"><style>${tokens}
    body { margin: 0; width: 1200px; height: 630px; overflow: hidden; display: grid;
      grid-template-columns: 1fr 520px; align-items: center; color: var(--text);
      background: var(--ground), var(--ground-base); font-family: var(--font-display) }
    div { padding-left: 76px } svg { display: block; height: 74px; width: auto; margin-bottom: 44px }
    h1 { margin: 0; font-size: 58px; line-height: 1.1; font-weight: 600; letter-spacing: -0.015em }
    img { width: 500px }</style>
    <div>${logo}<h1>${lines.join("<br>")}</h1></div>
    <img src="${data("src/assets/pictures/tray.webp", "image/webp")}"></html>`);
  await page.waitForFunction(() => document.images[0].complete);
  const file = join(root, `public/share-${lang}.png`);
  await sharp(await page.screenshot())
    .png({ palette: true, quality: 90 })
    .toFile(file);
  await page.close();
}

try {
  await Promise.all([
    ...["es", "en"].flatMap((lang) => ["light", "dark"].map((theme) => captures(lang, theme))),
    card("es", ["Tus videos", "y tu música.", "Guardados", "y a mano."]),
    card("en", ["Your videos", "and your music.", "Saved and", "within reach."]),
  ]);
} finally {
  await browser.close();
  server.close();
}
