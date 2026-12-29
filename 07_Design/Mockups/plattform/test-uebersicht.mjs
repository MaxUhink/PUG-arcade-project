// Demo- und Solo-Seite: alle Spiele erreichbar, Fortschritt nur nach Zustimmung.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const PORT = 8771, U = `http://localhost:${PORT}`;
const server = spawn('node', ['server.mjs'], { env: { ...process.env, PORT, LEHRKRAFT_PASSWORT: 'test-' + Math.random() }, stdio: 'ignore' });
let b; const fehler = [];
try {
  b = await chromium.launch(process.env.CHROMIUM_PFAD ? {executablePath:process.env.CHROMIUM_PFAD} : {});
  for (let i=0;i<80;i++) {
    try { if ((await fetch(U+'/healthz')).ok) break; } catch {}
    if(i===79) throw Error('Testserver nicht erreichbar');
    await new Promise(r=>setTimeout(r,100));
  }
  const p = await (await b.newContext({ viewport: { width: 820, height: 1180 }, hasTouch: true })).newPage();
  p.on('pageerror', e => fehler.push(p.url() + ' ' + e.message));
  await p.goto(U + '/demo'); const ziele = await p.locator('#spiele a').evaluateAll(a => a.map(x => x.getAttribute('href')));
  assert.equal(ziele.length, 9); assert(await p.locator('#stand').isHidden());
  if (process.env.PUG_BILDER) await p.screenshot({ path: process.env.PUG_BILDER + '/demo.png' });
  for (const z of ziele) { const r = await p.goto(U + z); assert.equal(r.status(), 200, z); await p.waitForTimeout(300); }
  // R-59: vier Stationen in empfohlener Reihenfolge, jedes Spiel genau einmal
  await p.goto(U + '/solo'); assert.deepEqual(await p.locator('#spiele h2').allTextContents(), ['1 · Teilchen kennenlernen', '2 · Ins Atom schauen', '3 · Ordnung verstehen', '4 · Wissen anwenden']);
  assert.equal(new Set(ziele).size, 9); assert.equal(await p.locator('#altgeraet').count(), 0);
  assert.equal(await p.locator('#spiele a').first().getAttribute('href'), '/spiele/Elementrennen.html');
  await p.goto(U+'/spiele/Elementrennen.html?solo=1');
  await p.evaluate(()=>pugSpielspeicher.setItem('elementrennen.ziele','1'));
  assert.equal(await p.evaluate(()=>localStorage.getItem('pug-solo.elementrennen.ziele')),null);
  await p.goto(U+'/solo');
  await p.locator('#merken').check(); assert.equal(await p.locator('#spiele a').first().getAttribute('href'), '/spiele/Elementrennen.html?solo=1');
  await p.goto(U + '/spiele/Elementrennen.html?solo=1'); await p.evaluate(() => pugSpielspeicher.setItem('elementrennen.ziele', '9,10'));
  await p.goto(U + '/spiele/Elementrennen.html'); assert.equal(await p.evaluate(() => pugSpielspeicher.getItem('elementrennen.ziele')), null);
  await p.goto(U + '/'); // Aufräumen der Beitrittsseite darf den Solo-Stand nicht löschen
  await p.goto(U + '/solo'); await p.getByText('2 Lernziele geschafft').waitFor();
  if (process.env.PUG_BILDER) await p.screenshot({ path: process.env.PUG_BILDER + '/solo.png' });
  const alt=await p.context().newPage();
  await alt.goto(U+'/spiele/Elementrennen.html?solo=1');
  await p.locator('#merken').uncheck();
  await alt.evaluate(()=>pugSpielspeicher.setItem('elementrennen.ziele','1'));
  assert.equal(await alt.evaluate(()=>localStorage.getItem('pug-solo.elementrennen.ziele')),'9,10');
  await p.locator('#merken').check();
  const vorLoeschen=await p.context().newPage(); await vorLoeschen.goto(U+'/spiele/Elementrennen.html?solo=1');
  await p.locator('#loeschen').click(); await p.locator('#loeschen').click();
  await vorLoeschen.evaluate(()=>pugSpielspeicher.setItem('elementrennen.ziele','2'));
  assert.equal(await vorLoeschen.evaluate(()=>localStorage.getItem('pug-solo.elementrennen.ziele')),null);
  await alt.close(); await vorLoeschen.close(); await p.getByText('Noch nichts gespeichert.').waitFor();
  assert.deepEqual(fehler, []); console.log('Übersichtstest bestanden');
} finally { await b?.close(); server.kill(); }
