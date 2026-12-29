// R-28 · Claude · 26.12.2026 · node test-modellstudio.mjs im Plattformordner. PUG_BILDER=<Ordner> speichert Bilder.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const PW = 'test-' + Math.random().toString(36).slice(2), PORT = 8795, URL_ = `http://localhost:${PORT}`, bild = process.env.PUG_BILDER;
const server = spawn('node', ['server.mjs'], { env: { ...process.env, PORT, LEHRKRAFT_PASSWORT: PW }, stdio: 'inherit' });
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined }), fehler = [];
const seite = async (w, h) => { const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, reducedMotion: 'reduce' }), p = await c.newPage(); p.setDefaultTimeout(15000); p.on('pageerror', e => fehler.push(e.message)); return p; };
const shot = (p, n) => bild && p.screenshot({ path: `${bild}/${n}.png` });
const F = p => p.frames().find(f => f.url().includes('/spiele/'));
const st = p => F(p).evaluate(() => S && { nr: S.nr, schritt: S.schritt, saal: S.saal, rollen: S.rollen, crew: S.crew, besuche: S.besuche, karten: S.karten, stand: S.stand, angebot: S.angebot });
// Nichts ragt heraus, alle sichtbaren Knöpfe sind groß genug
const passt = async (p, wo) => { const r = await F(p).evaluate(() => ({ breit: document.documentElement.scrollWidth - innerWidth, panel: document.getElementById('panel').scrollWidth - document.getElementById('panel').clientWidth, klein: [...document.querySelectorAll('button,summary')].filter(x => x.offsetParent && (x.offsetHeight < 44 || x.offsetWidth < 44)).map(x => x.innerText) }));
  assert(r.breit <= 0 && r.panel <= 0, `Überlauf ${wo} ${JSON.stringify(r)}`); assert.deepEqual(r.klein, [], 'zu klein ' + wo); };
const team = async (leute, k) => { const alle = []; for (const p of leute) { const s = await st(p); if (s?.crew === k) alle.push(p); } return alle; };
const mit = async (t, r) => { for (const p of t) if ((await st(p)).rollen.includes(r)) return p; };
const tipp = (p, q) => F(p).locator(q).first().tap();
const bisSchritt = (t, s) => Promise.all(t.map(p => F(p).waitForFunction(x => S?.schritt === x, s)));
const weiter = async (t, quiz, nachher) => { for (const p of t) { await tipp(p, '#weiter'); if (quiz) { await tipp(p, '.ans button'); if (!await F(p).locator('#nx').count()) await tipp(p, '.ans button:enabled'); await tipp(p, '#nx'); } } await Promise.all(t.map(p => F(p).waitForFunction(n => S.nr > n, nachher))); };
try {
  await new Promise(r => setTimeout(r, 700));
  const lk = await seite(1180, 820); await lk.goto(URL_ + '/lehrkraft'); await lk.fill('#nn', 'Beispiel'); await lk.fill('#pw', PW); await lk.click('#form button');
  await lk.getByRole('button', { name: /^Modellstudio/ }).click(); await lk.locator('#adresse').waitFor(); const link = await lk.textContent('#adresse');
  const zeittext=()=>lk.locator('#einstellungen').innerText();
  assert.match(await zeittext(),/höchstens 15 Minuten Spielzeit/);
  assert.doesNotMatch(await zeittext(),/ohne Zeitdruck/i);
  await lk.getByRole('button',{name:'Nur Besuchertag (Übung)'}).click();
  await lk.waitForFunction(()=>raum.modus==='besuch');
  assert.match(await zeittext(),/5 bis 8 Minuten, höchstens 15 Minuten Spielzeit/);
  await lk.getByRole('button',{name:'Ausstellung bauen'}).click();
  await lk.waitForFunction(()=>raum.modus==='ausstellung');
  const leute = await Promise.all([[1180, 820], [820, 1180], [1080, 810], [810, 1080], [1024, 768]].map(async ([w, h], i) => { const p = await seite(w, h); await p.goto(link); await p.fill('#name', 'Komet ' + i); await p.click('#form .big'); await p.locator('#warten').waitFor(); return p; }));
  // Aufwärmen im Warteraum
  await leute[0].click('#ueben'); await leute[0].frameLocator('iframe').getByText('Welcher Versuch hilft?').filter({ visible: true }).first().waitFor(); await tipp(leute[0], '[data-i="0"]'); await F(leute[0]).getByText('Das hilft nicht.').filter({ visible: true }).first().waitFor(); await tipp(leute[0], '[data-i="1"]'); await F(leute[0]).getByText('Genau.').filter({ visible: true }).first().waitFor(); await shot(leute[0], 'm0-probe'); await leute[0].getByText('Zum Warteraum').click();
  const tafel = await seite(1280, 720); await lk.getByText('Tafel verbinden', { exact: true }).click(); await tafel.goto(URL_ + '/tafel#' + await lk.textContent('#hinweis .code'));
  await lk.getByText('Spiel starten', { exact: true }).click(); await lk.getByText('Ausstellung starten').waitFor(); await F(leute[0]) ; await leute[0].frameLocator('iframe').getByText('Gleich geht es los').filter({ visible: true }).first().waitFor(); await shot(tafel, 'm1-tafel-teams'); await shot(leute[1], 'm1-sammeln');
  await lk.getByText('Ausstellung starten').click(); await bisSchritt(leute, 'test');
  const teams = [await team(leute, 1), await team(leute, 2)]; assert.deepEqual(teams.map(t => t.length).sort(), [2, 3]); const t = teams.find(x => x.length === 3), zwei = teams.find(x => x.length === 2);
  // Pause durch die Lehrkraft und Geschenk
  await lk.getByText('Alle zur Tafel', { exact: true }).click(); await leute[0].getByText('Schau nach vorne zur Tafel.').waitFor(); await lk.getByText('Weiterspielen lassen').click(); await leute[0].locator('.decke').waitFor({ state: 'detached' });
  await lk.getByText('Neue Beobachtung: ein Tipp für alle').click(); await F(t[0]).waitForFunction(() => S.tipps === 2);
  const richtig = ['roehre', 'folie', 'trennen'], bau = [[1, 1], [2, 2], [2, 3]];
  const falschBei = new Map([[t, []], [zwei, []]]), entlarvt = ['laden', 'roehre', 'folie'];
  for (const c of [t, zwei]) for (let i = 0; i < 3; i++) {
    await F(c[0]).waitForFunction(i => S.saal === i && S.schritt === 'test', i); await bisSchritt(c, 'test');
    const n = c.length === 3 ? 'a' : 'b', labor = await mit(c, 0), bauer = await mit(c, 1), red = await mit(c, 2);
    if (c === t) { for (const p of c) await passt(p, 'Test ' + i); if (!i) for (const [k, p] of [labor, bauer, red].entries()) await shot(p, 'm2-test-rolle' + k); }
    if (c === t && !i) { // unnützer Versuch zuerst
      await tipp(labor, '[data-v="wiegen"]'); await shot(labor, 'm2-gewaehlt'); await tipp(labor, '#los'); await bisSchritt(c, 'pruefen'); await tipp(red, '[data-u="alt"]'); await F(red).getByText('Noch nicht.').filter({ visible: true }).first().waitFor(); await tipp(red, '[data-u="keins"]'); await bisSchritt(c, 'test'); await F(labor).getByText('nicht mehr als vorher').filter({ visible: true }).first().waitFor(); }
    if (!(await st(labor)).angebot.includes(richtig[i])) { // erfundene falsche Idee: alte Vorstellung bleibt, danach andere Idee
      falschBei.get(c).push(i); await tipp(labor, `[data-v="${entlarvt[i]}"]`); await tipp(labor, '#los'); await bisSchritt(c, 'pruefen'); await tipp(red, '[data-u="neu"]'); await bisSchritt(c, 'test');
      for (const p of c) { await F(p).getByText('Wir hatten sie erfunden').filter({ visible: true }).first().waitFor(); await passt(p, 'Falsche Idee ' + i); } await shot(red, 'm3-falsch-' + n); }
    await tipp(labor, `[data-v="${richtig[i]}"]`); await tipp(labor, '#los'); await bisSchritt(c, 'pruefen');
    if (c === t) { await passt(labor, 'Ergebnis ' + i); await passt(red, 'Urteil ' + i); await shot(labor, `m3-ergebnis${i}`); if (!i) await shot(red, 'm3-urteil'); }
    await tipp(red, '[data-u="alt"]'); await bisSchritt(c, 'bauen');
    if (c === t && i === 1) { await tipp(bauer, '[data-p="1"]'); await tipp(bauer, '[data-e="1"]'); await tipp(bauer, '#stell'); await F(bauer).getByText('Verteilte positive Ladung erklärt keine starke Rückstreuung').filter({ visible: true }).first().waitFor(); }
    await tipp(bauer, `[data-p="${bau[i][0]}"]`); await tipp(bauer, `[data-e="${bau[i][1]}"]`); if (c === t) { await passt(bauer, 'Bauen ' + i); await shot(bauer, `m4-bauen${i}`); } await tipp(bauer, '#stell'); await bisSchritt(c, 'schau');
    if (c === t) { for (const p of c) await passt(p, 'Schau ' + i); await shot(c[i], `m5-schau${i}`); if (i === 1) await shot(tafel, 'm5-tafel'); }
    await weiter(c, true, (await st(c[0])).nr);
  }
  for (const [, f] of falschBei) assert.equal(f.length, 1, 'je Team genau eine falsche Idee');
  // Kurz weg und wieder da: gleicher Stand
  await t[1].reload(); await t[1].fill('#name', 'Komet zurück'); await t[1].click('#form .big'); await F(t[0]).waitForFunction(() => S.leute.every(l => l.da)); await t[1].frameLocator('iframe').locator('.vier').waitFor();
  for (const c of [t, zwei]) for (let i = 1; i <= 5; i++) {
    await bisSchritt(c, 'besuch'); const karten = []; for (const p of c) karten.push(...(await st(p)).karten.filter(Boolean)); assert.equal(karten.length, 3); const ziel = Math.max(...karten.map(k => +k[0]));
    if (c === t && i === 1) { for (const p of c) await passt(p, 'Besuch'); const f = (ziel + 1) % 4; await tipp(c[0], `[data-m="${f}"]`); await tipp(c[1], `[data-m="${ziel}"]`); await F(c[2]).getByText('Ihr seid euch noch nicht einig.').filter({ visible: true }).first().waitFor(); await shot(c[2], 'm6-uneinig'); await tipp(c[1], `[data-m="${f}"]`); await tipp(c[2], `[data-m="${f}"]`); await F(c[0]).getByText('Noch nicht.').filter({ visible: true }).first().waitFor(); await shot(c[1], 'm6-falsch'); }
    for (const p of c) await tipp(p, `[data-m="${ziel}"]`); await bisSchritt(c, 'antwort'); if (c === t && i === 1) { await passt(c[0], 'Antwort'); await shot(c[0], 'm7-antwort'); }
    await weiter(c, i === 3, (await st(c[0])).nr);
    if (c === t && i === 5) { await bisSchritt(c, 'fertig'); await passt(c[0], 'Fertig, andere spielen'); await shot(c[0], 'm8-weiterueben'); await tipp(c[0], '#extra'); await bisSchritt(c, 'besuch'); await F(c[1]).getByText('Zusatzbesuch', { exact: false }).first().waitFor(); await shot(c[1], 'm8-zusatz'); }
  }
  await bisSchritt(leute, 'fertig'); await passt(leute[1], 'Ende'); await shot(leute[1], 'm8-ende'); await tafel.getByText('Die Ausstellung ist eröffnet!').waitFor(); await shot(tafel, 'm8-tafel'); await shot(lk, 'm8-lehrkraft');
  assert.equal((await st(leute[0])).stand, 8); await lk.getByText('Fragen: ').waitFor({ timeout: 500 }).catch(() => {});
  await lk.getByText('Neue Ausstellung beginnen').click(); await bisSchritt(leute, 'test'); await lk.getByText('Zurück zur Lobby').click();
  // Demo auf dem Gerät der Lehrkraft, Nur Besuchertag
  await lk.getByRole('button', { name: 'Nur Besuchertag' }).click(); await lk.getByRole('button', { name: 'Demo auf diesem Gerät' }).click(); await F2(lk);
  // Schmal, Einfache Sprache
  const s = await seite(390, 800); await s.goto(URL_ + '/spiele/Modellstudio.html'); await s.locator('#dkopf .schalter').tap(); await s.locator('#b0').tap(); await shot(s, 'm9-schmal'); assert.equal(await s.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
  // R-28/ChatGPT: Solospiel, Zusatzrunde und angezeigter Zeit-Zwischenstand.
  const sol = await seite(1024, 768); await sol.goto(URL_ + '/spiele/Modellstudio.html'); await sol.locator('#b1').tap();
  for(let i=0;i<5;i++){const ziel=await sol.evaluate(()=>lokal.crews[0].besuch.ziel);await sol.locator(`[data-m="${ziel}"]`).tap();await sol.locator('#weiter').tap();if(i===2){await sol.locator('.ans button').first().tap();if(!await sol.locator('#nx').count())await sol.locator('.ans button:enabled').first().tap();await sol.locator('#nx').tap();}}
  await sol.getByText('Besuchertag geschafft!').waitFor();await sol.locator('#mehr').tap();await sol.waitForFunction(()=>S.schritt==='besuch'&&S.besuche===1);
  await sol.evaluate(()=>{msTakt(lokal,800000);zeige(msSicht(lokal,'ich',{ich:'Du'},{ich:'#D64317'}))});await sol.getByText('Die letzten zwei Minuten laufen.').waitFor();
  await sol.evaluate(()=>{msTakt(lokal,900000);zeige(msSicht(lokal,'ich',{ich:'Du'},{ich:'#D64317'}))});
  await sol.getByText('Runde beendet',{exact:true}).waitFor();await sol.getByText('0 von 5 Besuchen geschafft.').waitFor();await sol.locator('#menue').tap();await sol.locator('#b0').waitFor();
  // R-28/ChatGPT: vollständige Sprachabdeckung der Besucherkarten im echten Einzelspieler-UI.
  const sp = await seite(1024, 768); await sp.goto(URL_ + '/spiele/Modellstudio.html'); await sp.locator('#b1').tap();
  const ids = await sp.evaluate(() => Object.keys(KARTE)); assert.equal(ids.length, 20);
  const sprachcheck = async (karten, antwort, einfach) => {
    const aus = await sp.evaluate(({antwort, einfach}) => [...document.querySelectorAll('#amt .info')].map(info => {
      const paar = el => ({n:el.querySelector(':scope > .n')?.textContent,e:el.querySelector(':scope > .e')?.textContent,
        nv:getComputedStyle(el.querySelector(':scope > .n')).display!=='none',ev:getComputedStyle(el.querySelector(':scope > .e')).display!=='none'});
      return antwort ? [paar(info.querySelector('b')),paar(info)] : [paar(info)];
    }), {antwort, einfach});
    assert.equal(aus.length,karten.length);
    for(const gruppe of aus) for(const {n,e,nv,ev} of gruppe){assert(n?.trim()&&e?.trim()&&n!==e); assert.equal(nv,!einfach); assert.equal(ev,einfach);}
    assert.equal(await sp.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0);
    assert.deepEqual(await sp.evaluate(()=>[...document.querySelectorAll('button,summary')].filter(x=>x.offsetParent&&(x.offsetWidth<44||x.offsetHeight<44)).map(x=>x.innerText)),[]);
  };
  const wechseln = () => sp.locator('button.schalter:visible').first().tap();
  for(let i=0;i<ids.length;i+=3){
    const karten=ids.slice(i,i+3); if(karten.length<3) karten.push(...ids.slice(0,3-karten.length));
    const ziel=Math.max(...karten.map(k=>+k[0]));
    await sp.evaluate(({karten,ziel})=>{const c=lokal.crews[0];c.besuch.karten=karten;c.besuch.ziel=ziel;c.besuch.wahl.clear();c.phase='besuch';c.schritt++;zeige(msSicht(lokal,'ich',{ich:'Du'},{ich:'#D64317'}));},{karten,ziel});
    await sprachcheck(karten,false,false); await wechseln(); await sprachcheck(karten,false,true);
    await sp.locator(`[data-m="${ziel}"]`).tap(); await sp.waitForFunction(()=>S.schritt==='antwort'); await sprachcheck(karten,true,true);
    await wechseln(); await sprachcheck(karten,true,false);
  }
  console.log('20 Besucherkarten und 20 Erklärungen in beiden Sprachfassungen geprüft');
  // R-28/ChatGPT: jede der drei möglichen falschen Ideen bewusst durchspielen,
  // beide Sprachfassungen der Rückmeldung im echten UI prüfen (nicht nur zufällige Säle).
  const versuche=['laden','roehre','folie'], normal=['Atom ist neutral','Elektronen','positiv geladenen Kern'], einfach=['Atom ist neutral','Atome enthalten also Elektronen','Kern mit Plus-Ladung'];
  for(const [i,v] of versuche.entries()){
    const p=await seite(1024,768); await p.goto(URL_+'/spiele/Modellstudio.html'); await p.locator('#b0').tap();
    await p.evaluate(i=>{const c=lokal.crews[0];c.falschSaal=i;msSaal(lokal,c,i);zeige(msSicht(lokal,'ich',{ich:'Du'},{ich:'#D64317'}));},i);
    // Auf dem Versuchs-Knopf steht die Fragestellung, nicht schon die beobachtete Antwort.
    if(i===0){assert(!/neutral|null|ausgleichen/i.test(await p.locator('[data-v="laden"]').innerText()));}
    await p.locator(`[data-v="${v}"]`).tap();await p.locator('#los').tap();await p.waitForFunction(()=>S.schritt==='pruefen');
    await p.locator('[data-u="alt"]').tap();await p.getByText('Noch nicht.', {exact:false}).filter({visible:true}).first().waitFor();
    await p.locator('[data-u="neu"]').tap();await p.waitForFunction(()=>S.schritt==='test');
    let t=await p.locator('#meld').innerText();assert(t.includes('Wir hatten sie erfunden')&&t.includes(normal[i])&&t.includes('bleibt stehen'));
    assert.equal(await p.evaluate(()=>lokal.crews[0].fehler),1); // die falsche Antwort kostet, das Widerlegen nicht.
    assert.equal(await p.evaluate(()=>S.sterne.filter(Boolean).length),0);
    await p.locator('button.schalter:visible').first().tap();t=await p.locator('#meld').innerText();
    assert(t.includes('Wir haben sie erfunden')&&t.includes(einfach[i])&&t.includes('bleibt.'));
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0);
    assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('button,summary')].filter(x=>x.offsetParent&&(x.offsetWidth<44||x.offsetHeight<44)).map(x=>x.innerText)),[]);
    const richtig=['roehre','folie','trennen'][i];await p.locator(`[data-v="${richtig}"]`).tap();await p.locator('#los').tap();await p.locator('[data-u="alt"]').tap();await p.waitForFunction(()=>S.schritt==='bauen');
    await p.context().close();
  }
  console.log('3 erfundene Ideen, korrekte Widerlegung, beide Sprachfassungen und Fortsetzung geprüft');
  // Simulierter Visibility-Zustand, nicht echter Sperrbildschirm: Solo-Takt pausiert.
  const zeit=await seite(1024,768);await zeit.goto(URL_+'/spiele/Modellstudio.html');await zeit.locator('#b0').tap();
  const vorher=await zeit.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));return lokal.ms;});
  await zeit.waitForTimeout(2100);assert.equal(await zeit.evaluate(()=>lokal.ms),vorher);
  await zeit.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'));});
  await zeit.waitForFunction(v=>lokal.ms>v,vorher);assert(await zeit.evaluate(v=>lokal.ms-v<=2000,vorher));
  await zeit.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));});
  await zeit.context().close();console.log('Solo-Takt bei simuliert verborgenem Dokument pausiert');

  assert.deepEqual(fehler, []); console.log('Browsertest Modellstudio bestanden');
} finally { await b.close(); server.kill(); }
async function F2(p) { await p.frameLocator('iframe').getByText('Deine drei Karten:').filter({ visible: true }).first().waitFor(); }
