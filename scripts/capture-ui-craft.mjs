#!/usr/bin/env node
/** UI craft screenshots: 1440 + 390, day + night, chat / upgrades / collections / settings. */
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { forceTheme } from "./lib/theme-capture.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PORT = 8771;
const OUTS = ["/opt/cursor/artifacts", "/cursor/stores/self/artifacts"];
for (const d of OUTS) mkdirSync(d, { recursive: true });
const captureHelper = readFileSync(new URL("capture-page.js", import.meta.url), "utf8");

/** @type {{ key: string, w: number, h: number, theme: "day"|"night", setup: () => Promise<void> }[]} */
const shots = [];

/** @param {import("playwright").Page} page */
async function openSettings(page) {
  await page.evaluate(async () => {
    const { openSettings } = await import("/src/ui/settings.js");
    openSettings();
  });
  await page.waitForTimeout(350);
}

/** @param {import("playwright").Page} page @param {string} tab */
async function openTab(page, tab) {
  await page.evaluate(async (t) => {
    const { openTab, setViewMode } = await import("/src/ui/render.js");
    openTab(t);
    setViewMode(t === "dashboard" ? "manage" : "split");
    window.__mdCapture?.clearToasts();
  }, tab);
  await page.waitForTimeout(350);
}

const server = spawn("python3", ["-m", "http.server", String(PORT)], { cwd: ROOT, stdio: "ignore" });
try {
  await new Promise((r) => setTimeout(r, 450));
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "/usr/local/bin/google-chrome",
    headless: true,
  });
  const base = `http://127.0.0.1:${PORT}/?v=ui-craft`;

  async function prepPage(vp) {
    const page = await browser.newPage({ viewport: vp });
    await page.addInitScript(captureHelper);
    await page.goto(base, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => window.__mdCapture && window.MoreDucks?.engine, null, {
      timeout: 15000,
    });
    const intro = page.locator(".modal-overlay:not([hidden]) .modal__btn");
    if (await intro.count()) await intro.click();
    await page.evaluate(() => {
      document.body.dataset.started = "1";
      window.__mdCapture.playMidGame();
      window.__mdCapture.quietMilestones();
    });
    await page.waitForTimeout(300);
    return page;
  }

  const plan = [
    { key: "chat", w: 1440, h: 900, run: async (p) => {
      await p.evaluate(async () => {
        const { closeTab } = await import("/src/ui/render.js");
        closeTab();
      });
    }},
    { key: "chat", w: 390, h: 844, run: async (p) => {
      await p.evaluate(async () => {
        const { closeTab } = await import("/src/ui/render.js");
        closeTab();
      });
    }},
    { key: "upgrades-split", w: 1440, h: 900, run: (p) => openTab(p, "upgrades") },
    { key: "upgrades-split", w: 390, h: 844, run: (p) => openTab(p, "upgrades") },
    { key: "upgrades-manage", w: 390, h: 844, run: async (p) => {
      await openTab(p, "upgrades");
      await p.evaluate(async () => {
        const { setViewMode } = await import("/src/ui/render.js");
        setViewMode("manage");
      });
    }},
    { key: "collections", w: 390, h: 844, run: (p) => openTab(p, "collections") },
    { key: "settings", w: 390, h: 844, run: openSettings },
  ];

  for (const theme of /** @type {const} */ (["day", "night"])) {
    for (const item of plan) {
      const page = await prepPage({ width: item.w, height: item.h });
      await forceTheme(page, theme);
      await item.run(page);
      const name = `ui-craft-${item.key}-${item.w}-${theme}.png`;
      for (const out of OUTS) {
        await page.screenshot({ path: `${out}/${name}`, scale: "css" });
      }
      console.log("wrote", name);
      await page.close();
    }
  }

  await browser.close();
} finally {
  server.kill("SIGTERM");
}