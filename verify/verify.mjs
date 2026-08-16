import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cases = [
  { name: "baseline", file: "examples/ab-baseline/blackhole.html", shot: "compare/baseline.png" },
  { name: "routed", file: "examples/ab-routed/blackhole.html", shot: "compare/routed.png" },
];

const sha = (buf) => createHash("sha256").update(buf).digest("hex").slice(0, 16);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function verifyOne(browser, c) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  const consoleErrors = [];
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });
  page.on("pageerror", (e) => consoleErrors.push(String(e)));

  const url = "file:///" + path.resolve(root, c.file).replace(/\\/g, "/");
  await page.goto(url, { waitUntil: "load", timeout: 60000 });
  await wait(4000); // let WebGL scene settle

  const canvas = page.locator("canvas");
  const canvasCount = await canvas.count();
  const box = canvasCount ? await canvas.first().boundingBox() : null;
  const shotPath = path.resolve(root, c.shot);

  if (!box) {
    return { name: c.name, ok: false, reason: "no canvas" };
  }

  await canvas.first().screenshot({ path: shotPath });
  const before = sha(readFileSync(shotPath));

  const cx = box.x + box.width / 2;
  const cy = box.y + box.height / 2;

  await page.mouse.move(cx, cy);
  await page.mouse.down();
  await page.mouse.move(cx + 120, cy - 60, { steps: 12 });
  await page.mouse.up();
  await wait(800);
  const dragPath = shotPath.replace(".png", "-drag.png");
  await canvas.first().screenshot({ path: dragPath });
  const dragChanged = sha(readFileSync(dragPath)) !== before;

  await page.mouse.move(cx, cy);
  await page.mouse.wheel(0, -500);
  await wait(800);
  const wheelPath = shotPath.replace(".png", "-wheel.png");
  await canvas.first().screenshot({ path: wheelPath });
  const wheelChanged = sha(readFileSync(wheelPath)) !== before;

  await page.close();
  return {
    name: c.name,
    ok: true,
    canvasCount,
    screenshot: c.shot,
    screenshotBytes: readFileSync(shotPath).length,
    dragChanged,
    wheelChanged,
    consoleErrors: consoleErrors.slice(0, 5),
  };
}

const channel = process.env.BROWSER_CHANNEL || (process.platform === "win32" ? "msedge" : "chromium");
const browser = await chromium.launch({ channel, headless: true });
try {
  const results = [];
  for (const c of cases) {
    results.push(await verifyOne(browser, c));
  }
  console.log(JSON.stringify(results, null, 2));
} finally {
  await browser.close();
}
