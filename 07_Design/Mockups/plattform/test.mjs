// Ablauftest: node test.mjs (benötigt Playwright mit Chromium). Simulierte Personen, kein iPad-Test.
import { mitschneiden, beantworten } from '../../../06_Projektergebnisse/tests/schluessel.mjs';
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
  assert.equal(await lk.locator('.kacheln button').count(), 10);
  // R-62: normaler Schalendreher vor dem Klassenlabor, Hinweis auf den Zugang zum Labor
  assert.deepEqual((await lk.locator('.kacheln button b').allTextContents()).filter(t => /Schalendreher/.test(t)), ['Schalendreher', 'Schalendreher · Klassenlabor']);
  await lk.locator('.station', { hasText: 'Labor-Expedition' }).getByText('/solo').waitFor();
  await lk.getByRole('button', { name: /^Schalendreher(?! ·)/ }).click(); await lk.locator('#qr').waitFor();
  const link = await lk.textContent('#adresse'), code = link.split('=')[1];
  assert.equal((await lk.request.get(`${URL_}/qr.svg?r=${code}`)).status(), 404);
  await lk.waitForFunction(()=>document.querySelector('#qr').src.startsWith('data:image/png;base64,') && document.querySelector('#qr').naturalWidth > 0);
  const s1 = await seite(390, 800), s2 = await seite(1024, 768);
  for (const [p, n] of [[s1, 'Mia'], [s2, 'Mia']]) { await p.goto(link); await p.fill('#name', n); await p.click('#form .big'); await p.locator('#warten').waitFor(); }
  await lk.getByText('2 dabei').waitFor();
  assert.match(await s2.textContent('#ich'), /Mia 2/);
  await lk.getByRole('button', { name: 'Fünf Aufträge' }).click(); await lk.getByRole('button', { name: /Einfacher Sprache/ }).click();
  await lk.getByText('Einfacher Sprache starten: an').waitFor(); await shot(lk, '2-lobby'); await shot(s1, '3-warten');
  // Warteraum: ausprobieren, ohne dass etwas zählt
  await s1.getByRole('button', { name: 'Schon mal ausprobieren' }).click(); await s1.frameLocator('iframe').locator('#order').getByText('Reise').waitFor(); await shot(s1, '6-probe');
  await s1.getByRole('button', { name: 'Zum Warteraum' }).click(); assert.equal(await s1.locator('iframe').count(), 0);
  // Demo der Lehrkraft mit gewähltem Modus
  await lk.getByRole('button', { name: 'Demo auf diesem Gerät' }).click(); await lk.frameLocator('iframe').locator('#order').getByText('Auftrag 1 von 5').waitFor();
  await lk.getByRole('button', { name: 'Demo beenden' }).click(); await lk.getByText('2 dabei').waitFor();
  await lk.getByRole('button', { name: 'Tafel verbinden' }).click(); const tcode = await lk.textContent('#hinweis .code'); await shot(lk, '10-tafelcode');
  const tafel = await seite(); await tafel.goto(URL_ + '/tafel'); await tafel.fill('#tc', tcode.toLowerCase()); await tafel.click('#tform button'); await tafel.getByText('2 dabei').waitFor();
  await tafel.reload(); await tafel.getByText('2 dabei').waitFor();
  await lk.getByRole('button', { name: 'Spiel starten' }).click();
  for (const p of [s1, s2]) { await p.waitForFunction(() => document.querySelector('iframe')?.contentWindow?.eval !== undefined);
    const f = p.frameLocator('iframe'); await f.locator('#order').getByText('Auftrag 1 von 5').waitFor(); await f.locator('body.leicht').waitFor(); }
  await shot(s1, '4-spiel');
  // Fortschritt und Antworten aus dem Spiel erscheinen auf iPad und Tafel
  const spiel1 = await (await s1.locator('iframe').elementHandle()).contentFrame();
  await spiel1.evaluate(() => steine(3, 'Test'));
  for (const p of [lk, tafel]) await p.getByText('3 von 16 PUG-Steinen').waitFor();
  await spiel1.evaluate(() => { frage(POOL[0], 'Test', () => 'Weiter', () => {}); const q = POOL[0]; [...document.querySelectorAll('.ans button')].find(x => x.querySelector('span').textContent === q[2][q[3]]).click(); });
  for (const p of [lk, tafel]) await p.getByText('Fragen: 1 von 1 richtig').waitFor();
  // Die Tafel hat keine Bedienknöpfe, nur den eigenen Ton (R-34)
  assert.equal(await tafel.locator('button:visible:not(.tonknopf,#tonstart)').count(), 0);
  await shot(lk, '7-ipad'); await shot(tafel, '8-tafel');
  await spiel1.evaluate(() => { document.querySelector('#dlg').hidden = true; mode = 'run'; });
  await lk.getByRole('button', { name: 'Alle zur Tafel' }).click();
  for (const p of [s1, s2]) await p.getByText('Schau nach vorne').waitFor();
  assert.equal(await spiel1.evaluate(() => mode), 'pause'); await shot(s1, '9-halt');
  await lk.getByRole('button', { name: 'Weiterspielen lassen' }).click(); await s1.locator('.decke').waitFor({ state: 'detached' });
  await lk.getByRole('button', { name: 'Konfetti' }).click(); await s1.getByText('Stark gemacht!').waitFor();
  await lk.getByRole('button', { name: 'Nutzt die Hilfe!' }).click(); await s2.getByText('Nutzt die Hilfe!').waitFor();
  await s2.reload(); await s2.fill('#name', 'Mia'); await s2.click('#form .big'); await s2.locator('iframe').waitFor(); await lk.getByText('2 dabei').waitFor();
  await tafel.close();
  await lk.getByRole('button', { name: 'Zurück zur Lobby' }).click(); await s1.locator('#warten').waitFor(); assert.equal(await s1.locator('iframe').count(), 0);
  // Schatzsystem: Truhe im Warteraum-Spiel öffnen, Code bleibt nur im Tab und wandert in die Schatzkammer
  await s2.getByRole('button', { name: 'Schon mal ausprobieren' }).click(); await s2.locator('iframe').waitFor(); let sf = s2.frames().at(-1); await sf.waitForFunction(() => typeof schatzKiste === 'function' && schatz.name);
  const codes = await sf.evaluate(() => { const alle = [0, 1, 5, 2 ** 22 - 1], namen = ['Mia', 'Jörg', 'Zoë', 'Anna-Lena', 'Ali'];
    for (const n of namen) for (const x of alle) { if (schatzLesen(n, schatzCode(n, x)) !== x) return 'Rückweg ' + n; if (schatzLesen(n + 'x', schatzCode(n, x)) !== null) return 'fremder Name ' + n; }
    if (schatzLesen(' MIA 2', schatzCode('Mia', 5)) !== 5) return 'Schreibweise'; return new Set(namen.map(n => schatzCode(n, 5))).size; });
  assert.equal(codes, 5);
  await sf.evaluate(() => { zeigeDialog(schatzKiste()); }); await mitschneiden(sf); await s2.frameLocator('iframe').locator('.truhe').click(); await beantworten(sf); await s2.frameLocator('iframe').locator('#sgo').click();
  await s2.frameLocator('iframe').getByText('3 neue Edelsteine!').waitFor(); await shot(s2, '12-truhe'); const sc = await sf.evaluate(() => schatz.code); assert.equal(sc.length, 8);
  await s2.getByRole('button', { name: 'Zum Warteraum' }).click(); await s2.getByRole('button', { name: 'Schatzkammer' }).click(); await s2.frameLocator('iframe').locator('#b0').click();
  assert.equal(await s2.frameLocator('iframe').locator('#scode').inputValue(), sc.slice(0, 4) + '-' + sc.slice(4));
  await s2.frameLocator('iframe').locator('#sgo').click(); await s2.frameLocator('iframe').locator('[data-stein]:not(.zu)').first().waitFor(); assert.equal(await s2.frameLocator('iframe').locator('[data-stein]:not(.zu)').count(), 3); await shot(s2, '13-kammer');
  assert.equal(await s2.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage })).then(x => x.includes(sc)), false);
  await s2.getByRole('button', { name: 'Zum Warteraum' }).click();
  // Alle weiteren Modi laden ohne Fehler
  for (const [spiel, modus, probe] of [['Atomwerft', 'Messgerät weg!', 'Reichen dir die Zahlen'], ['Schalendreher', 'Reise von H bis Ar', null], ['Kernradar', 'Direkt starten', 'Level 1 von 5'], ['Elementrennen', null, null], ['Elementrennen', 'Rätsel-Rennen', null], ['Elementrennen', 'Profi-Rennen', null], ['Elementrennen', 'Mit Zielanzeige', null], ['Periodensystem', 'Element-Detektiv', 'Das verschwundene Kästchen'], ['Schatzkammer', null, 'Schatz']]) {
    await lk.click('#zurueck'); await lk.getByRole('button', { name: new RegExp('^' + spiel + '(?! ·)') }).click();
    if (modus) await lk.getByRole('button', { name: modus, exact: true }).click();
    const rennen = spiel === 'Elementrennen' && modus;
    const pruefeModus = async p => {
      await p.locator('iframe').waitFor();
      const f = p.frames().at(-1);
      await f.waitForFunction(() => typeof S !== 'undefined' && S && typeof mode !== 'undefined' && mode !== 'menu');
      assert.deepEqual(await f.evaluate(() => [S.profi, S.raetsel]), [modus === 'Profi-Rennen', modus === 'Rätsel-Rennen']);
    };
    if (rennen) {
      await lk.waitForFunction(m => raum.modus === m, {'Rätsel-Rennen':'raetsel','Profi-Rennen':'profi','Mit Zielanzeige':'etappen'}[modus]);
      await lk.getByRole('button',{name:'Demo auf diesem Gerät'}).click();
      await pruefeModus(lk);
      await lk.getByRole('button',{name:'Demo beenden'}).click();
    }
    if (spiel === 'Schatzkammer') {
      await s1.waitForFunction(()=>document.querySelector('#info').textContent.includes('Schatzkammer'));
      assert(await s1.locator('#ueben').isHidden());
      assert(await s1.locator('#schatz').isVisible());
    }
    await lk.getByRole('button', { name: 'Spiel starten' }).click(); await s1.locator('iframe').waitFor();
    await s1.waitForTimeout(400);
    if (rennen) await pruefeModus(s1);
    if (probe) assert.match(await s1.frameLocator('iframe').locator('body').innerText(), new RegExp(probe), `${spiel} ${modus}`);
    await shot(s1, `5-${spiel}-${modus}`);
    await lk.getByRole('button', { name: 'Zurück zur Lobby' }).click(); await s1.locator('#warten').waitFor();
  }
  // Dieselbe Lehrkraft auf einem anderen Gerät: mit PIN zurück, ohne PIN nur ein neuer Raum
  await lk.getByRole('button', { name: 'Raum-PIN' }).click(); const pin = await lk.textContent('#hinweis .code'); await lk.getByRole('button', { name: 'Ausblenden' }).click();
  const lk3 = await seite(1180, 820); await lk3.goto(URL_ + '/lehrkraft'); await lk3.fill('#nn', 'beispiel'); await lk3.fill('#pw', PW); await lk3.click('#los'); await lk3.getByText('schon ein Raum offen').waitFor(); await shot(lk3, '11-raumwahl');
  await lk3.fill('#pin', pin); await lk3.click('#los'); await lk3.getByText('2 dabei').waitFor(); await lk3.close();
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
