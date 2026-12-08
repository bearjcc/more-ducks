#!/usr/bin/env node
/** 4× screenshot of duck icon sheet for visual review. */
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PORT = 8797;
const OUTS = ["/opt/cursor/artifacts", "/cursor/stores/self/artifacts"];
for (const d of OUTS) mkdirSync(d, { recursive: true });

const server = spawn("python3", ["-m", "http.server", String(PORT)], { cwd: ROOT, stdio: "ignore" });

try {
  await new Promise((r) => setTimeout(r, 400));
  const browser = await chromium.launch({
    executablePath: "/usr/local/bin/google-chrome",
    headless: true,
  });
  const context = await browser.newContext({
    viewport: { width: 520, height: 160 },
    deviceScaleFactor: 4,
  });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:${PORT}/scripts/duck-icon-sheet.html`, { waitUntil: "networkidle" });
  await page.waitForSelector(".gw-icon--duck");
  for (const outRoot of OUTS) {
    await page.screenshot({ path: `${outRoot}/duck-icon-sheet-4x.png`, fullPage: true });
  }
  console.log("wrote duck-icon-sheet-4x.png");
  await browser.close();
} finally {
  server.kill("SIGTERM");
}