// Draws public/og-image.png, the picture shown when the site is shared on
// LinkedIn, WhatsApp and similar. Run `npm run images` after changing the photo or text.
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const file = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const base64 = async (path) => (await readFile(file(path))).toString("base64");

const photo = await base64("assets/profile.png");
const font = await base64("node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2");

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`
  <style>
    @font-face { font-family: Inter; font-weight: 100 900; src: url(data:font/woff2;base64,${font}); }
    body { margin: 0; width: 1200px; height: 630px; box-sizing: border-box; padding: 0 80px; display: flex;
      align-items: center; gap: 64px; background: #030712; color: #fff; font-family: Inter; }
    img { width: 320px; height: 320px; flex: none; border-radius: 50%; border: 4px solid #22d3ee; }
    .role { color: #22d3ee; font-size: 30px; margin: 0; }
    h1 { font-size: 76px; line-height: 1.05; letter-spacing: -0.025em; margin: 16px 0 28px; }
    .line { font-size: 35px; line-height: 1.35; color: #d1d5db; margin: 0; }
  </style>
  <div>
    <p class="role">AI Engineer</p>
    <h1>Getachew Abebe</h1>
    <p class="line">Building intelligent systems for finance, fraud detection and enterprise AI.</p>
  </div>
  <img src="data:image/png;base64,${photo}" alt="" />
`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: file("public/og-image.png") });
await browser.close();
console.log("Wrote public/og-image.png");
