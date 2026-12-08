#!/usr/bin/env node
/** Upgrades panel shows purchasable cards at phone and laptop widths. */
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PORT = 8774;
const captureHelper = readFileSync(new URL("capture-page.js", import.meta.url), "utf8");

/** @param {import("playwright").Page} page @param {number} w @param {number} h */
async function assertUpgradeCards(page, w, h) {
  await page.setViewportSize({ width: w, height: h });
  await page.evaluate(async () => {
    await window.__mdCapture.playMidGame();
  });
  await page.evaluate(async () => {
    const { openPanel } = await import("/src/ui/render.js");
    openPanel("upgrades", "split");
    window.MoreDucks.advanceGame(0.1);
  });
  await page.waitForFunction(
    () => {
      const panel = document.querySelector('[data-panel="upgrades"]');
      const list = document.getElementById("upgrade-list");
      if (!panel?.classList.contains("is-active") || !list) return false;
      const cards = list.querySelectorAll(".card");
      let visible = 0;
      for (const c of cards) {
        if (c instanceof HTMLElement && c.style.display !== "none") visible++;
      }
      return visible >= 1 && document.body.dataset.panelOpen === "upgrades";
    },
    null,
    { timeout: 5000 },
  );
  const snap = await page.evaluate(() => {
    const list = document.getElementById("upgrade-list");
    const cards = list?.querySelectorAll(".card") ?? [];
    let visible = 0;
    let hasSvgIcon = false;
    for (const c of cards) {
      if (c instanceof HTMLElement && c.style.display !== "none") {
        visible++;
        if (c.querySelector(".card__icon .gw-icon")) hasSvgIcon = true;
      }
    }
    return {
      visible,
      panelH: document.querySelector(".tab-panels")?.getBoundingClientRect().height ?? 0,
      mode: document.body.dataset.viewMode,
      panel: document.body.dataset.panelOpen,
      hasSvgIcon,
    };
  });
  if (snap.visible < 1) throw new Error(`${w}x${h}: no upgrade cards visible`);
  if (snap.panelH < 40) throw new Error(`${w}x${h}: tab-panels height ${snap.panelH}`);
  if (snap.panel !== "upgrades") throw new Error(`${w}x${h}: panel open is ${snap.panel}`);
  if (!snap.hasSvgIcon) throw new Error(`${w}x${h}: upgrade cards missing stroke icons`);
  console.log(`  ✓ ${w}x${h}: ${snap.visible} upgrade cards, panel height ${Math.round(snap.panelH)}`);
}

let failed = 0;
const server = spawn("python3", ["-m", "http.server", String(PORT)], { cwd: ROOT, stdio: "ignore" });
try {
  await new Promise((r) => setTimeout(r, 450));
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "/usr/local/bin/google-chrome",
    headless: true,
  });
  const page = await browser.newPage();
  await page.addInitScript(captureHelper);
  await page.goto(`http://127.0.0.1:${PORT}/?v=upg-panel`, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.__mdCapture && window.MoreDucks?.engine, null, {
    timeout: 15000,
  });
  const intro = page.locator(".modal-overlay:not([hidden]) .modal__btn");
  if (await intro.count()) await intro.click();
  await page.evaluate(() => {
    document.body.dataset.started = "1";
  });
  for (const [w, h] of /** @type {const} */ ([[390, 844], [1440, 900]])) {
    try {
      await assertUpgradeCards(page, w, h);
    } catch (e) {
      console.error(`  ✗ ${/** @type {Error} */ (e).message}`);
      failed++;
    }
  }
  await browser.close();
} finally {
  server.kill("SIGTERM");
}

if (failed) {
  console.error(`\nupgrades-panel-content: ${failed} failure(s)`);
  process.exit(1);
}
console.log("\nupgrades-panel-content: all checks passed");