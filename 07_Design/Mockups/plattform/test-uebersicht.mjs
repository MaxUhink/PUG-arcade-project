// Demo- und Solo-Seite: alle Spiele erreichbar, Fortschritt nur nach Zustimmung.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const PORT = 8771, U = `http://localhost:${PORT}`;
const server = spawn('node', ['server.mjs'], { env: { ...process.env, PORT, LEHRKRAFT_PASSWORT: 'test-' + Math.random() }, stdio: 'ignore' });
const b = await chromium.launch(), fehler = [];
try {
  await new Promise(r => setTimeout(r, 700));
  const p = await (await b.newContext({ viewport: { width: 820, height: 1180 }, hasTouch: true })).newPage();
  p.on('pageerror', e => fehler.push(p.url() + ' ' + e.message));
  await p.goto(U + '/demo'); const ziele = await p.locator('#spiele a').evaluateAll(a => a.map(x => x.getAttribute('href')));
  assert.equal(ziele.length, 9); assert(await p.locator('#stand').isHidden());
  if (process.env.PUG_BILDER) await p.screenshot({ path: process.env.PUG_BILDER + '/demo.png' });
  for (const z of ziele) { const r = await p.goto(U + z); assert.equal(r.status(), 200, z); await p.waitForTimeout(300); }
  await p.goto(U + '/solo'); assert.equal(await p.locator('#spiele a').first().getAttribute('href'), '/spiele/Elementrennen.html');
  await p.locator('#merken').check(); assert.equal(await p.locator('#spiele a').first().getAttribute('href'), '/spiele/Elementrennen.html?solo=1');
  await p.goto(U + '/spiele/Elementrennen.html?solo=1'); await p.evaluate(() => pugSpielspeicher.setItem('elementrennen.ziele', '9,10'));
  await p.goto(U + '/spiele/Elementrennen.html'); assert.equal(await p.evaluate(() => pugSpielspeicher.getItem('elementrennen.ziele')), null);
  await p.goto(U + '/'); // Aufräumen der Beitrittsseite darf den Solo-Stand nicht löschen
  await p.goto(U + '/solo'); await p.getByText('2 Lernziele geschafft').waitFor();
  if (process.env.PUG_BILDER) await p.screenshot({ path: process.env.PUG_BILDER + '/solo.png' });
  await p.locator('#loeschen').click(); await p.locator('#loeschen').click(); await p.getByText('Noch nichts gespeichert.').waitFor();
  assert.deepEqual(fehler, []); console.log('Übersichtstest bestanden');
} finally { await b.close(); server.kill(); }
