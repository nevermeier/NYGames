#!/usr/bin/env node
// iPad smoke test for a single-file HTML game.
// Usage: node smoke.js <index.html> <outDir> [--tap SEL]... [--hold SEL --hold-ms N]... [--eval JS]... [--seconds N]
// Loads the game in iPad landscape viewports with touch, runs the given steps in order,
// lets the game run, then reports errors, fps and button layout problems.
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error('Usage: node smoke.js <index.html> <outDir> [--tap SEL] [--hold SEL --hold-ms N] [--eval JS] [--seconds N]');
  process.exit(2);
}
const file = path.resolve(args[0]);
const outDir = path.resolve(args[1]);
const steps = [];
let seconds = 5;
for (let i = 2; i < args.length; i++) {
  const a = args[i], v = args[i + 1];
  if (a === '--tap') { steps.push({ t: 'tap', v }); i++; }
  else if (a === '--hold') { steps.push({ t: 'hold', v, ms: 400 }); i++; }
  else if (a === '--hold-ms') { const s = steps[steps.length - 1]; if (s && s.t === 'hold') s.ms = +v; i++; }
  else if (a === '--eval') { steps.push({ t: 'eval', v }); i++; }
  else if (a === '--seconds') { seconds = +v; i++; }
}
fs.mkdirSync(outDir, { recursive: true });

const VIEWPORTS = [
  { name: 'ipad-mini-quer', width: 1024, height: 768 },
  { name: 'ipad-pro-12-quer', width: 1366, height: 1024 },
];

async function holdPointer(page, sel, ms) {
  const box = await page.locator(sel).first().boundingBox();
  if (!box) throw new Error('not visible: ' + sel);
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await page.evaluate(({ sel, x, y, ms }) => new Promise(res => {
    const el = document.querySelector(sel);
    const o = { pointerId: 77, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y, bubbles: true, cancelable: true };
    el.dispatchEvent(new PointerEvent('pointerdown', o));
    setTimeout(() => { el.dispatchEvent(new PointerEvent('pointerup', o)); res(); }, ms);
  }), { sel, x, y, ms });
}

(async () => {
  const browser = await chromium.launch();
  let failed = false;
  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({
      viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1,
      hasTouch: true, isMobile: true,
      userAgent: 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
    });
    // Block external requests (fonts etc.) so the test is offline and deterministic.
    await ctx.route(/^https?:/, r => r.abort());
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error' && !/net::ERR_FAILED|Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
    await page.goto('file://' + file);
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(outDir, vp.name + '-0-start.png') });

    for (const s of steps) {
      try {
        if (s.t === 'tap') await page.locator(s.v).first().tap({ timeout: 3000 });
        else if (s.t === 'hold') await holdPointer(page, s.v, s.ms);
        else if (s.t === 'eval') await page.evaluate(s.v);
      } catch (e) { errors.push(`step ${s.t} ${s.v}: ${e.message.split('\n')[0]}`); }
      await page.waitForTimeout(250);
    }

    // Measure fps while the game runs.
    const fps = await page.evaluate(sec => new Promise(res => {
      let n = 0; const t0 = performance.now();
      (function f() { n++; if (performance.now() - t0 < sec * 1000) requestAnimationFrame(f); else res(n / ((performance.now() - t0) / 1000)); })();
    }), seconds);
    await page.screenshot({ path: path.join(outDir, vp.name + '-1-running.png') });

    // Layout check: visible buttons that are too small or overlap each other.
    const layout = await page.evaluate(() => {
      const vis = [...document.querySelectorAll('button,[role=button]')].filter(b => {
        const r = b.getBoundingClientRect(), cs = getComputedStyle(b);
        return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05;
      }).map(b => ({ id: b.id || b.className || b.textContent.trim().slice(0, 20), r: b.getBoundingClientRect() }));
      const small = vis.filter(b => Math.min(b.r.width, b.r.height) < 44).map(b => `${b.id} ${Math.round(b.r.width)}x${Math.round(b.r.height)}`);
      const overlap = [];
      for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) {
        const a = vis[i].r, b = vis[j].r;
        const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left), oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (ox > 4 && oy > 4) overlap.push(`${vis[i].id} <> ${vis[j].id}`);
      }
      const off = vis.filter(b => b.r.left < 0 || b.r.top < 0 || b.r.right > innerWidth || b.r.bottom > innerHeight).map(b => b.id);
      const clipped = [...document.querySelectorAll('button,[role=button]')].flatMap(b => [b, ...b.querySelectorAll('*')])
        .filter(e => e.offsetWidth > 0 && e.scrollWidth > e.clientWidth + 2 && e.textContent.trim())
        .map(e => e.textContent.trim().slice(0, 20));
      return { count: vis.length, small, overlap, off, clipped: [...new Set(clipped)] };
    });

    console.log(`\n== ${vp.name} (${vp.width}x${vp.height}) ==`);
    console.log(`fps: ${fps.toFixed(1)} (headless, nur grober Richtwert)`);
    console.log(`sichtbare Buttons: ${layout.count}`);
    if (layout.small.length) console.log('kleiner als 44px: ' + layout.small.join(', '));
    if (layout.overlap.length) console.log('überlappen: ' + layout.overlap.join(', '));
    if (layout.clipped.length) console.log('Text abgeschnitten (Fallback-Schrift, da externe Fonts blockiert): ' + layout.clipped.join(', '));
    if (layout.off.length) console.log('außerhalb des Bildschirms: ' + layout.off.join(', '));
    if (errors.length) { failed = true; console.log('FEHLER:\n  ' + errors.join('\n  ')); }
    else console.log('Fehler: keine');
    await ctx.close();
  }
  await browser.close();
  console.log(`\nScreenshots: ${outDir}`);
  process.exit(failed ? 1 : 0);
})();
