// Sternenschmiede im Browser: node test-crew.mjs (Playwright mit Chromium)
// Sieben simulierte Personen in zwei Crews, dazu Lehrkraft und Tafel. Die Bots lesen nur, was auf ihren Bildschirmen steht.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const PW = 'test-' + Math.random().toString(36).slice(2), PORT = 8766, URL_ = `http://localhost:${PORT}`;
const server = spawn('node', ['server.mjs'], { env: { ...process.env, PORT, LEHRKRAFT_PASSWORT: PW }, stdio: 'inherit' });
const b = await chromium.launch(), fehler = [], bild = process.env.PUG_BILDER;
const seite = async (w, h, reducedMotion) => { const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, reducedMotion }), p = await c.newPage(); p.setDefaultTimeout(20000); p.on('pageerror', e => fehler.push(e.message)); return p; };
const shot = (p, n) => bild && p.screenshot({ path: `${bild}/${n}.png` });
const MASSEN = [0, 1, 4, 7, 9, 11, 12, 14, 16, 19, 20, 23, 24, 27, 28, 31, 32, 35, 40], ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
const schalen = z => [Math.min(z, 2), Math.min(8, z - 2), z - 10].filter(x => x > 0), ort = z => { const s = schalen(z); return [s.length, z === 2 ? 8 : s.at(-1)]; };
try {
  await new Promise(r => setTimeout(r, 700));
  const lk = await seite(1180, 820); await lk.goto(URL_ + '/lehrkraft'); await lk.fill('#nn', 'Beispiel'); await lk.fill('#pw', PW); await lk.click('#form button');
  await lk.getByRole('button', { name: /^Sternenschmiede/ }).click(); await lk.getByRole('button', { name: 'Periode und Hauptgruppe' }).click(); await lk.getByText('Sonnensturm, 4:30').waitFor(); await shot(lk, 'c1-lobby');
  const link = await lk.textContent('#adresse');
  const GR = [[1180, 820], [820, 1180], [390, 780], [1024, 768], [1180, 820], [768, 1024], [900, 700]];
  const leute = await Promise.all(GR.map(async ([w, h], i) => { const p = await seite(w, h, i > 1 ? 'reduce' : 'no-preference'); await p.goto(link); await p.fill('#name', `Komet ${i + 1}`); await p.click('#form .big'); await p.locator('#warten').waitFor(); return p; }));
  // Warteraum: allein kennenlernen
  await leute[2].getByRole('button', { name: 'Schon mal ausprobieren' }).click(); await leute[2].frameLocator('iframe').getByText('Lotsen-Pult').waitFor(); await shot(leute[2], 'c2-ueben');
  await lk.getByText('7 dabei').waitFor(); await lk.getByRole('button', { name: 'Spiel starten' }).click();
  await lk.getByText('Setzt euch als Crew zusammen').waitFor(); await shot(lk, 'c3-sammeln');
  const F = p => p.frameLocator('iframe'), S = p => p.frames().at(-1).evaluate(() => s);
  for (const p of leute) await F(p).getByText('Setzt euch zusammen.').first().waitFor();
  // Figur wählen: alle in der Crew sehen Figur und Lobbyfarbe
  await F(leute[1]).locator('[data-f="3"]').tap(); await leute[1].waitForTimeout(400); { const l = (await S(leute[1])).leute, ich = l.find(x => x.du); assert.equal(ich.figur, 3); assert(l.every(x => /^#[0-9A-F]{6}$/.test(x.farbe))); assert.equal(await F(leute[1]).locator('[data-f="3"]').getAttribute('aria-pressed'), 'true'); } await shot(leute[1], 'c4-sammeln');
  const tafel = await lk.context().newPage(); await lk.getByRole('button', { name: 'Tafel verbinden' }).click(); await tafel.goto(URL_ + '/tafel#' + await lk.textContent('#hinweis .code')); await tafel.setViewportSize({ width: 1600, height: 900 });
  // Standardlauf mit gemischten Ansichten. Ein Gerät nutzt automatisch 3D,
  // ein zweites die ruhige Ansicht und fünf die Zeichnung. Das vollständige
  // 3D-Profil bleibt über PUG_CREW_3D=1 und für Bildschirmaufnahmen verfügbar.
  const zeichnung = (bild || process.env.PUG_CREW_3D==='1') ? [] : leute.filter((_,i)=>i!==0 && i!==2);
  await Promise.all(zeichnung.map(p=>p.frames().at(-1).evaluate(()=>{grafik='2d';szeneNoetig=true})));
  await lk.getByRole('button', { name: 'Runde 1 starten' }).click({timeout:60000});
  await Promise.all(leute.map(p=>F(p).locator('#zuend').waitFor({timeout:60000})));
  for(const p of zeichnung) {
    await F(p).locator('#atom').waitFor();
    assert.equal(await F(p).locator('.drei').count(),0);
  }
  // Nur echte Nachrichten des eigenen Elternfensters dürfen die Crew-Ansicht ändern.
  await leute[0].frames().at(-1).evaluate(()=>{
    const vorher=s;
    const simulieren=(origin,source,sicht)=>dispatchEvent(new MessageEvent('message',{origin,source,data:{pug:'crew',sicht}}));
    simulieren('https://fremd.example',parent,structuredClone(vorher));
    simulieren(location.origin,window,structuredClone(vorher));
    simulieren(location.origin,parent,{...vorher,pulte:['unbekannt']});
    if(s!==vorher)throw Error('Unpassende Nachricht übernommen');
    const text='A < B & C';
    simulieren(location.origin,parent,{...vorher,karten:[{text}]});
    if(document.querySelector('#zettel b')?.textContent!==text)throw Error('Kartentext verändert');
    simulieren(location.origin,parent,vorher);
  });
  const crews = Object.values(Object.groupBy(await Promise.all(leute.map(async p => ({ p, c: (await S(p)).crew }))), x => x.c)).map(x => x.map(y => y.p));
  assert.deepEqual(crews.map(c => c.length).sort(), [3, 4]);
  const wer = async (crew, pult) => { for (const p of crew) if ((await S(p)).pulte.includes(pult)) return p; };
  const bereit = async p => { for (let i = 0; i < 60; i++) { const x = await S(p); if (!x.gesperrt && !x.atom.p) return; await p.waitForTimeout(200); } const x = await S(p); throw Error('Kein neuer Auftrag: ' + JSON.stringify({ gesperrt: x.gesperrt, atom: x.atom, meldung: x.meldung, leute: x.leute.length })); };
  async function baue(crew, foto) {
    for (const p of crew) await bereit(p); // alle Geräte der Crew kennen den neuen Auftrag
    const lies = async () => (await Promise.all(crew.map(p => F(p).locator('.zettel:not(.leer):not(.zu) b').allTextContents()))).flat(), karten = await lies(); assert.equal(karten.length, 2, karten.join());
    const per = +karten.find(k => /Periode/.test(k))[0], hg = ROM.indexOf(karten.find(k => /Hauptgruppe/.test(k)).split(' ')[1]);
    const z = Array.from({ length: 18 }, (_, i) => i + 1).find(z => ort(z)[0] === per && ort(z)[1] === hg);
    const stelle = async (pult, n) => { const p = await wer(crew, pult), k = F(p).locator(`[data-p=${pult}]`); for (; n >= 5; n -= 5) await k.locator('[data-d="5"]').click(); for (; n; n--) await k.locator('[data-d="1"]').click(); };
    await stelle('kern', z);
    const sp = await wer(crew, 'schale'), sk = F(sp).locator('[data-p=schale]'), r = schalen(z);
    for (let i = 0; i < r.length; i++) { if (i) await sk.locator('.neu').click(); for (let j = 0; j < r[i]; j++) await sk.locator('[data-d="1"]').click(); }
    await F(await wer(crew, 'lotse')).locator(`[data-z="${z}"]`).click(); await crew[0].waitForTimeout(200);
    const mp = await wer(crew, 'masse'), grund = await F(mp).locator('.pruef b').textContent(); if (foto) await shot(mp, foto + '-pruefung');
    await F(mp).locator('.pruef button', { hasText: /Periode/.test(grund) ? /Schalen? (ist|sind) besetzt/ : /Hauptgruppe/.test(grund) ? /Ganz außen/ : /Protonen und Elektronen/ }).click();
    let masse; for (let i = 0; i < 50 && !(masse = (await lies()).find(k => /Massenzahl \d/.test(k))); i++) await crew[0].waitForTimeout(100);
    const A = +masse.match(/\d+/)[0]; assert.equal(MASSEN[z], A); await stelle('masse', A - z); await crew[0].waitForTimeout(150);
    if (foto) for (const [i, p] of crew.entries()) await shot(p, `${foto}-${i}`);
    const zuend = async an => { for (const p of crew) { const k = await F(p).locator('#zuend').boundingBox(); await p.mouse.move(k.x + 20, k.y + 20); an ? await p.mouse.down() : await p.mouse.up(); } };
    await zuend(true); for (const p of crew) await F(p).getByText('ist fertig').waitFor().catch(async e => { console.log(karten, z, JSON.stringify(await Promise.all(crew.map(async q => { const { atom, meldung, leute } = await S(q); return { atom, meldung, h: leute.map(l => l.haelt) }; })))); throw e; }); if (foto) await shot(crew[0], foto + '-fertig'); await zuend(false);
    return z;
  }
  const z1 = await Promise.all(crews.map((c, i) => baue(c, 'c5-crew' + i)));
  await tafel.getByText('2 von 6 Atomen').waitFor(); await tafel.getByRole('img', { name: `Raumstation: ${new Set(z1).size} von 18` }).waitFor(); await tafel.waitForTimeout(2500);
  // Lehrkraft-iPad: zwischen 3D und Zeichnung wechseln
  if (await lk.locator('.drei-station').count()) { await lk.getByRole('button', { name: 'Station als Zeichnung' }).click(); } assert.equal(await lk.locator('.modul.voll').count(), new Set(z1).size); assert.equal(await lk.locator('.drei-station').count(), 0); await shot(tafel, 'c6-tafel');
  for (const c of crews) await bereit(c[0]);
  // Eine Person fällt aus und kommt zurück, ihr Pult wandert und kehrt zurück
  const c0 = crews.find(c => c.length === 4), k = await wer(c0, 'kern'), rest = c0.filter(p => p !== k); await F(k).locator('[data-p=kern] [data-d="5"]').click();
  await k.waitForTimeout(300); const los = Date.now(); await k.context().setOffline(true); await k.evaluate(() => ws.close());
  // Übergabe nach 10 s Spielzeit, Takt 250 ms: auf das Ereignis warten, nicht auf eine feste Zeit
  let neu; while (!(neu = await wer(rest, 'kern')) && Date.now() - los < 25000) await rest[0].waitForTimeout(200);
  const dauer = Date.now() - los; console.log(`Pult nach ${dauer} ms übernommen`); assert(neu, 'Pult nicht übernommen'); assert(dauer > 9000, 'Pult zu früh übernommen'); assert.equal((await S(neu)).atom.p, 5);
  await k.context().setOffline(false); await k.waitForTimeout(3500); assert.equal(await wer(c0, 'kern'), k); assert.equal((await S(k)).atom.p, 5);
  await F(k).locator('[data-p=kern] [data-d="-5"]').click();
  // Erst wenn die Rücknahme angekommen ist, anhalten. Sonst verwirft der Server sie in der Pause und das Atom bleibt halb gebaut.
  for (let i = 0; i < 50 && (await S(k)).atom.p; i++) await k.waitForTimeout(100); assert.equal((await S(k)).atom.p, 0);
  // Alle zur Tafel: Zeit und Spielstand stehen still
  await lk.getByRole('button', { name: 'Alle zur Tafel' }).click(); await k.getByText('Schau nach vorne').waitFor(); const vor = await S(k); await k.evaluate(() => ws.send(JSON.stringify({ t: 'zug', art: 'kern', d: 1 }))); await k.waitForTimeout(400); assert.equal((await S(k)).atom.p, vor.atom.p);
  await lk.getByRole('button', { name: 'Weiterspielen lassen' }).click(); await k.locator('.decke').waitFor({ state: 'detached' });
  for (let i = 0; i < 2; i++) { await Promise.all(crews.map(c => baue(c))); if (i) continue;
    // Abkühlen: jede Person der Crew bekommt eine andere Frage, der Sturm wartet
    for (const c of crews) { const fragen = await Promise.all(c.map(p => F(p).locator('#dc h2').first().textContent())); for (const p of c) await F(p).locator('.ans button').first().waitFor(); assert.equal(new Set(await Promise.all(c.map(p => F(p).locator('#dc h2').first().textContent()))).size, c.length, fragen.join()); }
    await tafel.getByText('Der Sturm wartet').waitFor(); await shot(tafel, 'c9-tafel-quiz'); await shot(crews[0][0], 'c9-quiz');
    for (const c of crews) { const wahl = await Promise.all(c.map(async p => { const t = await F(p).locator('#dc h2').first().textContent(); return p.frames().at(-1).evaluate(t => { const q = POOL.find(q => q[1] === t), k = [...document.querySelectorAll('.ans button')]; k.find(x => x.querySelector('span').textContent === q[2][q[3]]).click(); return q[0]; }, t); })); assert.equal(new Set(wahl).size, c.length); for (const p of c) await F(p).locator('#nx').click(); await F(c[0]).getByText('Freiversuch').first().waitFor(); assert((await S(c[0])).frei); } }
  for (const p of leute) await F(p).getByText('Station geschafft!').waitFor(); await shot(leute[0], 'c7-ende'); await lk.getByRole('button', { name: 'Runde 2 starten' }).waitFor(); await shot(lk, 'c8-ende');
  await lk.getByRole('button', { name: 'Runde 2 starten' }).click(); await tafel.getByText('Runde 2: 0 von 6').waitFor(); await F(leute[0]).locator('#zuend').waitFor();
  await lk.getByRole('button', { name: 'Zurück zur Lobby' }).click(); await leute[0].locator('#warten').waitFor();
  assert.deepEqual(fehler, []); console.log('Crewtest bestanden');
} finally { await b.close(); server.kill(); }
