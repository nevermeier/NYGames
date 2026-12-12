#!/usr/bin/env node
// Smoke-Test der Spielebibliothek: lädt games/bibliothek/index.html offline auf iPad mini und iPad Pro (quer, Touch),
// öffnet beide Reiter und jeden Dialog (Verbessern, Neues Spiel, global) bis zum fertigen Auftrag und meldet JS-Fehler.
// Aufruf: node .claude/skills/global/scripts/libtest.js <outDir>
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../../../..');
const FILE = 'file://' + path.join(ROOT, 'games/bibliothek/index.html');
const out = path.resolve(process.argv[2] || 'libtest');
fs.mkdirSync(out, { recursive: true });

const VIEWPORTS = [
  { name: 'ipad-mini-quer', width: 1024, height: 768 },
  { name: 'ipad-pro-12-quer', width: 1366, height: 1024 },
];

async function dialog(pg, open, label) {
  await pg.evaluate(open);
  await pg.waitForTimeout(150);
  await pg.fill('#wish', 'Testwunsch');
  await pg.tap('#toQ');
  await pg.waitForSelector('#toP', { timeout: 3000 });
  await pg.tap('#toP');
  const txt = await pg.textContent('#out');
  await pg.evaluate(() => closeSheet());
  return `${label}: ${txt.split('\n')[0]}`;
}

(async () => {
  const b = await chromium.launch();
  let fail = 0;
  for (const vp of VIEWPORTS) {
    const pg = await b.newPage({ viewport: vp, hasTouch: true });
    const errs = [];
    pg.on('pageerror', e => errs.push(e.message));
    pg.on('console', m => { if (m.type() === 'error' && !/net::|Failed to load/.test(m.text())) errs.push(m.text()); });
    await pg.route(/^https?:/, r => r.abort()); // offline, wie ohne claude.ai-Fähigkeiten
    await pg.goto(FILE);
    await pg.waitForTimeout(500);
    await pg.screenshot({ path: path.join(out, vp.name + '-spiele.png') });
    await pg.tap('#tCloud');
    await pg.waitForTimeout(300);
    await pg.screenshot({ path: path.join(out, vp.name + '-cloud.png'), fullPage: true });
    const res = [];
    try {
      res.push(await dialog(pg, "document.querySelector('[data-edit]').click()", 'Verbessern'));
      res.push(await dialog(pg, "openSheet('new')", 'Neues Spiel'));
      for (const k of ['app', 'all', 'skills']) res.push(await dialog(pg, `openSheet('global',null,'${k}')`, 'Global ' + k));
    } catch (e) { errs.push('Dialog: ' + e.message); }
    console.log(`\n[${vp.name}]`);
    res.forEach(r => console.log('  ' + r));
    console.log(errs.length ? '  FEHLER:\n    ' + errs.join('\n    ') : '  keine JS-Fehler');
    fail += errs.length;
    await pg.close();
  }
  await b.close();
  console.log(`\nScreenshots: ${out}`);
  process.exit(fail ? 1 : 0);
})();
