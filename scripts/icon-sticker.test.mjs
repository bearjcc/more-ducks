#!/usr/bin/env node
/** Sticker map resolves to files; HUD loads img stickers. */
import { readFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const map = JSON.parse(readFileSync(new URL("../assets/icons/map.json", import.meta.url), "utf8"));
const PORT = 8799;

const slugs = new Set();
for (const section of Object.values(map)) {
  if (section && typeof section === "object") {
    for (const v of Object.values(section)) slugs.add(v);
  }
}
slugs.delete("bread");
slugs.delete("repeat");

let failed = 0;
for (const slug of slugs) {
  const path = new URL(`../assets/icons/svg/${slug}.svg`, import.meta.url);
  try {
    readFileSync(path);
    console.log(`  ✓ svg/${slug}.svg`);
  } catch {
    console.error(`  ✗ missing svg/${slug}.svg`);
    failed++;
  }
}

const server = spawn("python3", ["-m", "http.server", String(PORT)], { cwd: ROOT, stdio: "ignore" });
try {
  await new Promise((r) => setTimeout(r, 400));
  const browser = await chromium.launch({
    executablePath: "/usr/local/bin/google-chrome",
    headless: true,
  });
  for (const night of [false, true]) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`http://127.0.0.1:${PORT}/?v=sticker`, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => window.MoreDucks?.engine, null, { timeout: 15000 });
    if (night) {
      await page.evaluate(async () => {
        const { applyTimeOfDay } = await import("/src/ui/theme.js");
        applyTimeOfDay("night");
      });
      await page.waitForTimeout(300);
    }
    const hud = await page.evaluate(() => {
      const gear = document.querySelector("#settings-gear .gw-sticker");
      const duck = document.querySelector(".counter--ducks .gw-sticker");
      const feed = document.querySelector("#duck-feed-btn .gw-sticker");
      const cs = (el) => (el instanceof HTMLImageElement ? getComputedStyle(el).filter : "");
      return {
        gear: gear instanceof HTMLImageElement,
        duck: duck instanceof HTMLImageElement,
        feed: feed instanceof HTMLImageElement,
        filter: cs(gear),
      };
    });
    const mode = night ? "night" : "day";
    for (const [k, ok] of Object.entries(hud)) {
      if (k === "filter") continue;
      if (!ok) {
        console.error(`  ✗ ${mode} HUD missing sticker: ${k}`);
        failed++;
      }
    }
    if (hud.gear && hud.duck && hud.feed) {
      console.log(`  ✓ ${mode} HUD stickers present`);
    }
    if (night && hud.filter === "none") {
      console.error(`  ✗ night HUD sticker has no visibility filter`);
      failed++;
    } else if (night) {
      console.log(`  ✓ night sticker halo (${hud.filter.slice(0, 40)}…)`);
    }
    await page.close();
  }
  await browser.close();
} finally {
  server.kill("SIGTERM");
}

if (failed) {
  console.error(`\nicon-sticker: ${failed} failure(s)`);
  process.exit(1);
}
console.log("\nicon-sticker: all checks passed");