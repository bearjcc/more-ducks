#!/usr/bin/env node
/** Discovered Answerdex cells show their label, not "?". */
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PORT = 8798;
const captureHelper = readFileSync(new URL("capture-page.js", import.meta.url), "utf8");

const server = spawn("python3", ["-m", "http.server", String(PORT)], { cwd: ROOT, stdio: "ignore" });
let failed = 0;

try {
  await new Promise((r) => setTimeout(r, 400));
  const browser = await chromium.launch({
    executablePath: "/usr/local/bin/google-chrome",
    headless: true,
  });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.addInitScript(captureHelper);
  await page.goto(`http://127.0.0.1:${PORT}/?v=answerdex-disc`, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.MoreDucks?.engine, null, { timeout: 15000 });
  const discovered = ["🦆🔥", "🦆👑", "🦆💦"];
  await page.evaluate(async (seen) => {
    const { meta } = window.MoreDucks;
    meta.answerdexSeen = seen;
    const { updateAnswerdex } = await import("/src/ui/answerdex.js");
    updateAnswerdex(meta);
  }, discovered);
  const snapshot = await page.evaluate(() => {
    const count = document.getElementById("answerdex-have")?.textContent;
    const cells = [...document.querySelectorAll(".answerdex__cell")].map((c) => ({
      text: c.textContent,
      seen: c.classList.contains("is-seen"),
    }));
    return { count, cells };
  });
  const seenCells = snapshot.cells.filter((c) => c.seen);
  if (snapshot.count !== String(discovered.length)) {
    console.error(`  ✗ count ${snapshot.count} expected ${discovered.length}`);
    failed++;
  } else {
    console.log(`  ✓ count matches discoveries (${snapshot.count})`);
  }
  for (const text of discovered) {
    const cell = seenCells.find((c) => c.text === text);
    if (!cell) {
      console.error(`  ✗ missing visible label for ${text}`);
      failed++;
    } else {
      console.log(`  ✓ cell shows ${text}`);
    }
  }
  if (seenCells.some((c) => c.text === "?")) {
    console.error("  ✗ discovered grid still shows ?");
    failed++;
  }
  await browser.close();
} finally {
  server.kill("SIGTERM");
}

if (failed) {
  console.error(`\nanswerdex-discovered: ${failed} failure(s)`);
  process.exit(1);
}
console.log("\nanswerdex-discovered: all checks passed");