// H3.5-B visual review captures.
// Uses Playwright (already installed via npx --yes playwright) and
// the Chromium binary cached at %LOCALAPPDATA%\ms-playwright.
//
// Captures:
//   - Desktop (1440x900) full page
//   - Desktop hero only (viewport)
//   - Mobile (390x844) full page
//   - Mobile hero only (viewport)
//
// Run with:
//   node scripts/visual-review.mjs

import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const OUT_DIR = resolve("docs/H3.5/captures");
mkdirSync(OUT_DIR, { recursive: true });

const URL = "http://localhost:3000/";
const HERO_SELECTOR = "h1#landing-hero-title";

const SHOTS = [
  {
    name: "desktop-full",
    viewport: { width: 1440, height: 900 },
    fullPage: true,
    deviceScaleFactor: 1,
  },
  {
    name: "desktop-hero",
    viewport: { width: 1440, height: 900 },
    fullPage: false,
    selector: HERO_SELECTOR,
  },
  {
    name: "mobile-full",
    viewport: { width: 390, height: 844 },
    fullPage: true,
    deviceScaleFactor: 1,
  },
  {
    name: "mobile-hero",
    viewport: { width: 390, height: 844 },
    fullPage: false,
    selector: HERO_SELECTOR,
  },
  {
    name: "desktop-full-2x",
    viewport: { width: 1440, height: 900 },
    fullPage: true,
    deviceScaleFactor: 2,
  },
];

const browser = await chromium.launch();
for (const shot of SHOTS) {
  const ctx = await browser.newContext({
    viewport: shot.viewport,
    deviceScaleFactor: shot.deviceScaleFactor ?? 1,
    colorScheme: "light",
    locale: "ja-JP",
  });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: "networkidle", timeout: 60_000 });
  // Allow Framer Motion to settle so the hero demo lands on a step.
  await page.waitForTimeout(800);
  const path = resolve(OUT_DIR, `${shot.name}.png`);
  if (shot.selector) {
    const el = page.locator(shot.selector);
    await el.scrollIntoViewIfNeeded();
    await page.screenshot({ path, fullPage: false });
  } else {
    await page.screenshot({ path, fullPage: shot.fullPage });
  }
  console.log(`[ok] ${shot.name} -> ${path}`);
  await ctx.close();
}
await browser.close();
