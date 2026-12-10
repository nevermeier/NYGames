// Messwerte für die Tagestipps der Spielebibliothek.
// Usage: node perf.js [games/<spiel>/index.html ...] [--write] [--seconds N]
//   ohne Dateien: alle games/*/index.html außer der Bibliothek
//   --write: trägt die Werte in PERF in games/bibliothek/index.html ein (je Spiel eine Zeile)
// Misst je Spiel auf iPad mini (1024x768) und iPad Pro 12,9" (1366x1024) quer, offline, mit Touch:
//   load  = ms bis zum ersten gezeichneten Frame
//   fps   = Bilder/s bei 4x gedrosselter CPU (grobe Näherung an ein älteres iPad), schlechtester Viewport
//   p95   = 95. Perzentil der Frame-Zeit in ms bei 4x Drosselung
//   long  = lange Aufgaben (>50 ms) während der Messung
//   small = Knöpfe unter 44 px, overlap = überlappende Knöpfe, clip = abgeschnittene Knopftexte (Maximum der Viewports)
//   err   = JS-Fehler, kb = Dateigröße, src = Stand der gemessenen Quelle (letzter Commit der Datei)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '../../../..');
const LIB = path.join(ROOT, 'games/bibliothek/index.html');
// Wie ein Spiel aus dem Menü ins eigentliche Spiel kommt (Selektoren nacheinander antippen).
const START = { neonfaust: ['#go'], neonnatter: ['#play'] };

const args = process.argv.slice(2);
let seconds = 5, write = false; const files = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--write') write = true;
  else if (args[i] === '--seconds') seconds = +args[++i];
  else files.push(path.resolve(args[i]));
}
if (!files.length) for (const d of fs.readdirSync(path.join(ROOT, 'games'))) {
  const f = path.join(ROOT, 'games', d, 'index.html');
  if (d !== 'bibliothek' && fs.existsSync(f)) files.push(f);
}

// Katalog-ID des Spiels: über den Artifact-Link im Projekt-Doc, sonst der Ordnername.
const libSrc = fs.readFileSync(LIB, 'utf8');
function libId(dir) {
  const doc = path.join(ROOT, 'claude', dir + '.md');
  const m = fs.existsSync(doc) && fs.readFileSync(doc, 'utf8').match(/claude\.ai\/artifact\/([A-Za-z0-9]{10,})/);
  if (m) { const g = libSrc.match(new RegExp(`\\{id:['"]([\\w-]+)['"][^\\n]*u:['"]${m[1]}['"]`)); if (g) return g[1]; }
  return dir;
}

// Stand der gemessenen Quelle: letzter Commit der Datei (ungespeicherte Änderungen = jetzt)
function srcTime(file) {
  try {
    const dirty = execFileSync('git', ['status', '--porcelain', '--', file], { cwd: ROOT }).toString().trim();
    const t = dirty ? '' : execFileSync('git', ['log', '-1', '--format=%cI', '--', file], { cwd: ROOT }).toString().trim();
    return (t ? new Date(t) : new Date()).toISOString().replace(/\.\d+Z$/, 'Z');
  } catch (e) { return new Date().toISOString().replace(/\.\d+Z$/, 'Z'); }
}

async function measure(browser, file, dir, vp) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: true, isMobile: true,
    userAgent: 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
  await ctx.route(/^https?:/, r => r.abort());
  await ctx.addInitScript(() => {
    window.__first = 0; requestAnimationFrame(() => { window.__first = performance.now(); });
    window.__long = 0;
    try { new PerformanceObserver(l => { window.__long += l.getEntries().length; }).observe({ type: 'longtask', buffered: true }); } catch (e) {}
  });
  const page = await ctx.newPage();
  let err = 0;
  page.on('pageerror', () => err++);
  page.on('console', m => { if (m.type() === 'error' && !/net::ERR_FAILED|Failed to load resource/.test(m.text())) err++; });
  await page.goto('file://' + file);
  await page.waitForTimeout(800);
  const load = await page.evaluate(() => Math.round(window.__first || performance.now()));
  let started = 'Menü';
  for (const sel of START[dir] || []) {
    try { await page.locator(sel).first().tap({ timeout: 2000 }); started = 'Spiel'; } catch (e) { started = 'Menü'; }
    await page.waitForTimeout(300);
  }
  if (!START[dir]) { // kein Rezept: Bildschirmmitte antippen (Canvas-Menüs starten meist so)
    await page.touchscreen.tap(vp.width / 2, vp.height / 2); await page.waitForTimeout(300);
    await page.touchscreen.tap(vp.width / 2, vp.height / 2); started = 'Mitte angetippt';
  }
  await page.waitForTimeout(500);
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const fr = await page.evaluate(sec => new Promise(res => {
    const d = []; let last = performance.now(); const t0 = last; const l0 = window.__long;
    (function f(t) {
      if (t) { d.push(t - last); last = t; }
      if (performance.now() - t0 < sec * 1000) requestAnimationFrame(f);
      else { d.sort((a, b) => a - b); res({ fps: d.length / ((performance.now() - t0) / 1000), p95: d[Math.floor(d.length * .95)] || 0, long: window.__long - l0 }); }
    })();
  }), seconds);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  const lay = await page.evaluate(() => {
    const vis = [...document.querySelectorAll('button,[role=button]')].filter(b => {
      const r = b.getBoundingClientRect(), cs = getComputedStyle(b);
      return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05;
    }).map(b => b.getBoundingClientRect());
    let overlap = 0;
    for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) {
      const a = vis[i], b = vis[j];
      if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 4 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4) overlap++;
    }
    const clip = [...document.querySelectorAll('button,[role=button]')].filter(e => e.offsetWidth > 0 && e.scrollWidth > e.clientWidth + 2 && e.textContent.trim()).length;
    return { small: vis.filter(r => Math.min(r.width, r.height) < 44).length, overlap, clip };
  });
  await ctx.close();
  return { load, fps: fr.fps, p95: fr.p95, long: fr.long, err, started, ...lay };
}

(async () => {
  const browser = await chromium.launch();
  const out = {};
  for (const file of files) {
    const dir = path.basename(path.dirname(file)), id = libId(dir);
    const R = [];
    for (const vp of [{ width: 1024, height: 768 }, { width: 1366, height: 1024 }]) R.push(await measure(browser, file, dir, vp));
    const worst = R[0].fps <= R[1].fps ? R[0] : R[1];
    out[id] = { at: new Date().toISOString().replace(/\.\d+Z$/, 'Z'), fps: Math.round(worst.fps), p95: Math.round(Math.max(...R.map(r => r.p95))),
      load: Math.max(...R.map(r => r.load)), long: Math.max(...R.map(r => r.long)), err: Math.max(...R.map(r => r.err)),
      small: Math.max(...R.map(r => r.small)), overlap: Math.max(...R.map(r => r.overlap)), clip: Math.max(...R.map(r => r.clip)),
      kb: Math.round(fs.statSync(file).size / 1024), via: R[0].started, src: srcTime(file) };
    console.log(` ${JSON.stringify(id)}:${JSON.stringify(out[id])},`);
  }
  await browser.close();
  if (write) {
    let s = fs.readFileSync(LIB, 'utf8');
    const m = s.match(/const PERF=\{\n([\s\S]*?)\n\};/);
    if (!m) { console.error('PERF-Block in der Bibliothek nicht gefunden'); process.exit(1); }
    const lines = m[1].split('\n').filter(Boolean);
    for (const [id, v] of Object.entries(out)) {
      const ln = ` ${JSON.stringify(id)}:${JSON.stringify(v)},`, i = lines.findIndex(l => l.startsWith(` ${JSON.stringify(id)}:`));
      if (i >= 0) lines[i] = ln; else lines.push(ln);
    }
    s = s.replace(m[0], `const PERF={\n${lines.join('\n')}\n};`);
    fs.writeFileSync(LIB, s);
    console.log('PERF in games/bibliothek/index.html aktualisiert: ' + Object.keys(out).join(', '));
  }
})();
