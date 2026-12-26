// Ablauftest: node test.mjs (benötigt Playwright mit Chromium). Simulierte Personen, kein iPad-Test.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const PW = 'test-' + Math.random().toString(36).slice(2), PORT = 8765, URL_ = `http://localhost:${PORT}`;
const server = spawn('node', ['server.mjs'], { env: { ...process.env, PORT, LEHRKRAFT_PASSWORT: PW }, stdio: 'ignore' });
const b = await chromium.launch(), fehler = [], fremd = [];
const seite = async (w = 1280, h = 800) => { const c = await b.newContext({ viewport: { width: w, height: h } }), p = await c.newPage();
  p.on('pageerror', e => fehler.push(e.message)); p.on('console', m => m.type() === 'error' && !/Failed to load resource|^Connecting to 'data:image.*connect-src/s.test(m.text()) && fehler.push(m.text()));
  p.on('request', r => { if (!/^(data:|ws:\/\/localhost|http:\/\/localhost)/.test(r.url())) fremd.push(r.url()); }); return p; };
const bild = process.env.PUG_BILDER;
const shot = (p, n) => bild && p.screenshot({ path: `${bild}/${n}.png` });
try {
  await new Promise(r => setTimeout(r, 700));
  const lk = await seite(); await lk.goto(URL_ + '/lehrkraft');
  await lk.fill('#nn', 'Beispiel'); await lk.fill('#pw', 'falsch'); await lk.click('#form button');
  await lk.getByText('stimmt nicht').waitFor();
  await lk.fill('#pw', PW); await lk.click('#form button'); await lk.locator('.kacheln button').first().waitFor(); await shot(lk, '1-uebersicht');
  assert.equal(await lk.locator('.kacheln button').count(), 6);
  await lk.getByRole('button', { name: /^Schalendreher/ }).click(); await lk.locator('#qr').waitFor();
  const link = await lk.textContent('#adresse'), code = link.split('=')[1];
  assert.equal((await lk.request.get(`${URL_}/qr.svg?r=${code}`)).status(), 200);
  const s1 = await seite(390, 800), s2 = await seite(1024, 768);
  for (const [p, n] of [[s1, 'Mia'], [s2, 'Mia']]) { await p.goto(link); await p.fill('#name', n); await p.click('#form .big'); await p.locator('#warten').waitFor(); }
  await lk.getByText('2 dabei').waitFor();
  assert.match(await s2.textContent('#ich'), /Mia 2/);
  await lk.getByRole('button', { name: 'Fünf Aufträge' }).click(); await lk.getByRole('button', { name: /Einfacher Sprache/ }).click();
  await lk.getByText('Einfacher Sprache starten: an').waitFor(); await shot(lk, '2-lobby'); await shot(s1, '3-warten');
  await lk.getByRole('button', { name: 'Spiel starten' }).click();
  for (const p of [s1, s2]) { await p.waitForFunction(() => document.querySelector('iframe')?.contentWindow?.eval !== undefined);
    const f = p.frameLocator('iframe'); await f.locator('#order').getByText('Auftrag 1 von 5').waitFor(); await f.locator('body.leicht').waitFor(); }
  await shot(s1, '4-spiel');
  await s2.reload(); await s2.fill('#name', 'Mia'); await s2.click('#form .big'); await s2.locator('iframe').waitFor(); await lk.getByText('2 dabei').waitFor();
  await lk.getByRole('button', { name: 'Zurück zur Lobby' }).click(); await s1.locator('#warten').waitFor(); assert.equal(await s1.locator('iframe').count(), 0);
  // Alle weiteren Modi laden ohne Fehler
  for (const [spiel, modus, probe] of [['Atomwerft', 'Frachtflug', 'Fülle die letzte Lücke'], ['Atomwerft', 'Dock 18', null], ['Atomwerft', 'Funkschatten', 'derselben Frequenz'], ['Schalendreher', 'Reise von H bis Ar', null], ['Kernradar', 'Direkt starten', 'Level 1 von 5'], ['Elementrennen', null, null], ['Periodensystem', null, null]]) {
    await lk.click('#zurueck'); await lk.getByRole('button', { name: new RegExp('^' + spiel) }).click();
    if (modus) await lk.getByRole('button', { name: modus, exact: true }).click();
    await lk.getByRole('button', { name: 'Spiel starten' }).click(); await s1.locator('iframe').waitFor();
    await s1.waitForTimeout(400);
    if (probe) assert.match(await s1.frameLocator('iframe').locator('body').innerText(), new RegExp(probe), `${spiel} ${modus}`);
    await shot(s1, `5-${spiel}-${modus}`);
    await lk.getByRole('button', { name: 'Zurück zur Lobby' }).click(); await s1.locator('#warten').waitFor();
  }
  // Zweite Lehrkraft erhält einen eigenen Raum
  const lk2 = await seite(); await lk2.goto(URL_ + '/lehrkraft'); await lk2.fill('#nn', 'Muster'); await lk2.fill('#pw', PW); await lk2.click('#form button');
  await lk2.getByRole('button', { name: /^Kernradar/ }).click(); assert.notEqual((await lk2.textContent('#adresse')).split('=')[1], code);
  await lk2.getByText('0 dabei').waitFor();
  await lk.getByRole('button', { name: 'Mia entfernen', exact: true }).click(); await s1.getByText('entfernt').waitFor(); await lk.getByText('1 dabei').waitFor();
  lk.on('dialog', d => d.accept()); await lk.click('#aus'); await s2.getByText('Die Runde ist beendet').waitFor();
  assert.equal((await lk.request.get(`${URL_}/qr.svg?r=${code}`)).status(), 404);
  assert.equal((await lk.request.get(`${URL_}/server.mjs`)).status(), 404);
  assert.deepEqual(fehler, []); assert.deepEqual(fremd, []);
  console.log('Ablauftest bestanden');
} finally { await b.close(); server.kill(); }
