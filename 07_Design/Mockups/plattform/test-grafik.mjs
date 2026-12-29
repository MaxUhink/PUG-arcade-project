// Grafikstufen der Sternenschmiede: node test-grafik.mjs (Playwright mit Chromium)
// Spielt den Übungsmodus drei Runden durch und prüft, dass immer die Zeichnung übernimmt, wenn 3D ausfällt.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const DATEI = new URL('../Sternenschmiede.html', import.meta.url).href, fehler = [];
const b = await chromium.launch();
const seite = async vorher => { const p = await b.newPage({ viewport: { width: 1024, height: 768 } }); p.setDefaultTimeout(30000); p.on('pageerror', e => fehler.push(e.message)); if (vorher) await p.addInitScript(vorher); await p.goto(DATEI); return p; };
const stand = p => p.evaluate(() => ({ grafik, szene: !!szene, flaechen: document.querySelectorAll('.drei').length, zeichnung: $('atom').style.display !== 'none' }));
const ZEICHNUNG = { grafik: '2d', szene: false, flaechen: 0, zeichnung: true }, DREID = { grafik: 'auto', szene: true, flaechen: 1, zeichnung: false };

async function partie(stufe, runden) {
  const p = await seite(); await p.evaluate(g => { grafik = g; uebung(); }, stufe);
  for (let r = 1; r <= runden; r++) {
    for (let i = 0; i < 3; i++) {
      const z = await p.evaluate(() => lokal.crews[0].auftrag.z);
      await p.evaluate(z => { for (let i = 0; i < z; i++) zug({ art: 'kern', d: 1 }); sgSchalen(z).forEach((e, i) => { if (i) zug({ art: 'schale', neu: true }); for (; e; e--) zug({ art: 'schale', d: 1 }); }); }, z);
      await p.locator(`[data-z="${z}"]`).click();
      if (await p.locator('.pruef').count()) await p.evaluate(() => document.querySelectorAll('.pruef button')[lokal.crews[0].auftrag.pruefung.richtig].click());
      assert.equal(await p.locator('.zettel.zu').count(), 0, 'Massenzahl bleibt verdeckt');
      await p.evaluate(z => { for (let n = SG_MASSE[z] - z; n; n--) zug({ art: 'masse', d: 1 }); }, z);
      const k = await p.locator('#zuend').boundingBox(); await p.mouse.move(k.x + 9, k.y + 9); await p.mouse.down(); await p.getByText('ist fertig').waitFor(); await p.mouse.up();
      if (i === 1) { await p.locator('.ans button').first().click(); if (!await p.locator('#nx').count()) await p.locator('.ans button:enabled').first().click(); await p.locator('#nx').click(); }
      if (i < 2) await p.waitForFunction(() => s.atom.p === 0 && !s.gesperrt);
    }
    await p.getByText('Station geschafft!').waitFor();
    assert.equal(await p.locator('#nochmal').textContent(), r === 3 ? 'Neue Station beginnen' : 'Noch eine Runde');
    if (r < runden) await p.locator('#nochmal').click();
  }
}
async function ausfall() {
  const p = await seite(); await p.evaluate(() => uebung()); assert.deepEqual(await stand(p), DREID);
  await p.evaluate(() => document.querySelector('.drei').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()); await p.waitForFunction(() => !szene); assert.deepEqual(await stand(p), ZEICHNUNG);
}
async function langsam() {
  // Unabhängig von der GPU des Testrechners exakt 60 ms je Bild vorgeben.
  // Pausen von mehr als 400 ms würden die Messreihe im Spiel absichtlich zurücksetzen.
  const p = await seite();
  await p.setViewportSize({width:390,height:780});
  const stufen = await p.evaluate(() => {
    const original = window.requestAnimationFrame;
    const schritte = [];
    let zeit = 0, naechstes;
    window.requestAnimationFrame = f => {
      if (f.name !== 'bild') return original.call(window, f);
      naechstes = f;
      return -1;
    };
    try {
      uebung();
      for (let i=0; i<=210; i++) {
        if (i%70 === 0) schritte.push(szene?.stand().stufe ?? 'Zeichnung');
        if (i===210) break;
        const bild = naechstes;
        naechstes = null;
        if (!bild) throw Error('Kein Bild für die nächste Grafikstufe');
        bild(zeit+=60);
      }
    } finally { window.requestAnimationFrame = original; }
    return schritte;
  });
  assert.deepEqual(stufen,[0,1,2,'Zeichnung']);
  assert.deepEqual(await stand(p), ZEICHNUNG);
  await p.close();
}
async function ohneWebgl() { const p = await seite(() => { HTMLCanvasElement.prototype.getContext = () => null; }); await p.evaluate(() => uebung()); const x = await stand(p); assert(!x.szene && x.zeichnung && !x.flaechen); }
async function wahl() {
  const p = await seite(); await p.evaluate(() => uebung());
  await p.click('#hilfe'); await p.click('[data-g="2d"]'); await p.click('#z'); assert.deepEqual(await stand(p), ZEICHNUNG);
  await p.click('#hilfe'); await p.click('[data-g=auto]'); await p.click('#z'); assert.deepEqual(await stand(p), DREID);
}
// Die Grafikfälle benötigen jeweils nur eine Seite. Andere aktive 3D-Szenen
// würden die Bildmessung und die Reaktionszeit der Schaltflächen beeinflussen.
try {
  for (const fall of [langsam, () => partie('2d', 3), () => partie('ruhig', 1), ausfall, ohneWebgl, wahl]) {
    await fall();
    await Promise.all(b.contexts().map(c=>c.close()));
  }
  assert.deepEqual(fehler, []);
  console.log('Grafiktest bestanden');
} finally { await b.close(); }
