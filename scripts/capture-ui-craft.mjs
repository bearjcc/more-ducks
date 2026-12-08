#!/usr/bin/env node
/** UI craft screenshots: 1440 + 390, day + night; asserts panel content before shot. */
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

let failed = 0;
/** @param {boolean} ok @param {string} msg */
function assert(ok, msg) {
  if (ok) console.log(`  ✓ ${msg}`);
  else {
    console.error(`  ✗ ${msg}`);
    failed++;
  }
}

/**
 * @param {import("playwright").Page} page
 * @param {{ expectPanel?: string, minCards?: number, minDexCells?: number, expectSettings?: boolean }} spec
 */
async function assertShotContent(page, spec) {
  const r = await page.evaluate((s) => {
    const panelOpen = document.body.dataset.panelOpen ?? null;
    const mode = document.body.dataset.viewMode ?? "chat";
    const panel = s.expectPanel
      ? document.querySelector(`.tab-panel[data-panel="${s.expectPanel}"]`)
      : null;
    const cards =
      s.expectPanel === "upgrades"
        ? document.querySelectorAll("#upgrade-list .card")
        : s.expectPanel === "flock"
          ? document.querySelectorAll("#producer-list .card")
          : document.querySelectorAll(".tab-panel.is-active .card");
    let visibleCards = 0;
    for (const c of cards) {
      if (c instanceof HTMLElement && c.style.display !== "none") visibleCards++;
    }
    const dexCells = document.querySelectorAll("#duckdex-grid .dex-cell").length;
    const ov = document.querySelector(".settings-overlay");
    const settingsOpen = ov instanceof HTMLElement && !ov.hidden;
    let emojiInCardIcons = false;
    let stickerCards = 0;
    for (const icon of document.querySelectorAll(".tab-panel.is-active .card__icon .gw-sticker")) {
      if (icon instanceof HTMLImageElement) stickerCards++;
    }
    for (const icon of document.querySelectorAll(".tab-panel.is-active .card__icon")) {
      const t = icon.textContent?.trim() ?? "";
      if (t && /\p{Extended_Pictographic}/u.test(t)) emojiInCardIcons = true;
    }
    return {
      mode,
      panelOpen,
      panelActive: panel?.classList.contains("is-active") ?? false,
      panelHidden: panel?.hidden ?? true,
      visibleCards,
      dexCells,
      settingsOpen,
      emojiInCardIcons,
      stickerCards,
      panelH: document.querySelector(".tab-panels")?.getBoundingClientRect().height ?? 0,
    };
  }, spec);

  if (spec.expectSettings) {
    assert(r.settingsOpen, "settings gamewin is open");
    return;
  }
  if (spec.expectHud) {
    const ok = await page.evaluate(() => {
      const gear = document.querySelector("#settings-gear .gw-sticker");
      const duck = document.querySelector(".counter--ducks .gw-sticker");
      const moon = document.querySelector("#time-toggle .gw-sticker");
      return (
        gear instanceof HTMLImageElement &&
        duck instanceof HTMLImageElement &&
        moon instanceof HTMLImageElement
      );
    });
    assert(ok, "HUD sticker icons (gear, duck, time)");
    return;
  }
  if (spec.expectPanel) {
    assert(r.panelOpen === spec.expectPanel, `data-panel-open is ${spec.expectPanel} (got ${r.panelOpen})`);
    assert(r.panelActive && !r.panelHidden, `${spec.expectPanel} tab-panel is active and visible`);
    assert(r.mode === "split" || r.mode === "manage", `view mode is split/manage (got ${r.mode})`);
    assert(r.panelH >= 48, `tab-panels height ${r.panelH}px`);
  } else {
    assert(r.mode === "chat" || !r.panelOpen, "chat layout (panel closed)");
  }
  const minCards = spec.minCards ?? 0;
  if (minCards > 0) assert(r.visibleCards >= minCards, `≥${minCards} .card visible (got ${r.visibleCards})`);
  const minDex = spec.minDexCells ?? 0;
  if (minDex > 0) assert(r.dexCells >= minDex, `≥${minDex} dex cells (got ${r.dexCells})`);
  if (minCards > 0) {
    assert(!r.emojiInCardIcons, "upgrade/card icons are stickers not emoji");
    assert(r.stickerCards >= minCards, `≥${minCards} sticker card icons (got ${r.stickerCards})`);
  }
}

/** @param {import("playwright").Page} page @param {string} tab @param {"split"|"manage"} mode */
async function openPanelShot(page, tab, mode) {
  await page.evaluate(
    async ({ t, m }) => {
      const { openPanel } = await import("/src/ui/render.js");
      openPanel(t, m);
      window.MoreDucks.advanceGame(0.12);
      await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
    },
    { t: tab, m: mode },
  );
  await page.waitForTimeout(280);
}

/** @param {import("playwright").Page} page */
async function openSettingsShot(page) {
  await page.evaluate(async () => {
    const { openSettings } = await import("/src/ui/settings.js");
    openSettings();
  });
  await page.waitForTimeout(320);
}

const plan = [
  { key: "chat", w: 1440, h: 900, run: async (p) => {
    await p.evaluate(async () => {
      const { closeTab } = await import("/src/ui/render.js");
      closeTab();
    });
  }, assert: {} },
  { key: "chat", w: 390, h: 844, run: async (p) => {
    await p.evaluate(async () => {
      const { closeTab } = await import("/src/ui/render.js");
      closeTab();
    });
  }, assert: {} },
  { key: "upgrades-split", w: 1440, h: 900, run: (p) => openPanelShot(p, "upgrades", "split"), assert: { expectPanel: "upgrades", minCards: 1 } },
  { key: "upgrades-split", w: 390, h: 844, run: (p) => openPanelShot(p, "upgrades", "split"), assert: { expectPanel: "upgrades", minCards: 1 } },
  { key: "upgrades-manage", w: 390, h: 844, run: (p) => openPanelShot(p, "upgrades", "manage"), assert: { expectPanel: "upgrades", minCards: 1 } },
  { key: "collections", w: 390, h: 844, run: (p) => openPanelShot(p, "collections", "split"), assert: { expectPanel: "collections", minDexCells: 1 } },
  { key: "hud", w: 390, h: 844, run: async (p) => {
    await p.evaluate(async () => {
      const { closeTab } = await import("/src/ui/render.js");
      closeTab();
    });
  }, assert: { expectHud: true } },
];

const server = spawn("python3", ["-m", "http.server", String(PORT)], { cwd: ROOT, stdio: "ignore" });
try {
  await new Promise((r) => setTimeout(r, 450));
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "/usr/local/bin/google-chrome",
    headless: true,
  });
  const base = `http://127.0.0.1:${PORT}/?v=ui-craft2`;

  for (const theme of /** @type {const} */ (["day", "night"])) {
    for (const item of plan) {
      const page = await browser.newPage({ viewport: { width: item.w, height: item.h } });
      await page.addInitScript(captureHelper);
      await page.goto(base, { waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => window.__mdCapture && window.MoreDucks?.engine, null, {
        timeout: 15000,
      });
      const intro = page.locator(".modal-overlay:not([hidden]) .modal__btn");
      if (await intro.count()) await intro.click();
      await page.evaluate(async () => {
        document.body.dataset.started = "1";
        await window.__mdCapture.playMidGame();
      });
      await forceTheme(page, theme);
      await item.run(page);
      console.log(`assert ${item.key} ${item.w} ${theme}`);
      await assertShotContent(page, item.assert);
      if (failed) {
        await page.close();
        break;
      }
      const name = `ui-craft-${item.key}-${item.w}-${theme}.png`;
      for (const out of OUTS) {
        if (item.key === "hud") {
          const hud = page.locator("header.hud");
          await hud.screenshot({ path: `${out}/${name}`, scale: "css" });
        } else {
          await page.screenshot({ path: `${out}/${name}`, scale: "css" });
        }
      }
      console.log("wrote", name);
      await page.close();
    }
    if (failed) break;
  }

  await browser.close();
} finally {
  server.kill("SIGTERM");
}

if (failed) {
  console.error(`\ncapture-ui-craft: ${failed} assertion failure(s); screenshots may be incomplete`);
  process.exit(1);
}