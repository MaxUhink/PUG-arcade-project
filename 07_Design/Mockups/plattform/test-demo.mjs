// Demo mit drei simulierten Helfern: node test-demo.mjs (Playwright mit Chromium)
// Eine Person liest vor, bedient nur das eigene Pult und zündet. Zwei Durchgänge, einer davon mit Nebel.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(), fehler = [];
async function spiele(modus, breite, hoehe, nebel) {
  const p = await b.newPage({ viewport: { width: breite, height: hoehe }, hasTouch: true, reducedMotion: 'reduce' }); p.setDefaultTimeout(15000); p.on('pageerror', e => fehler.push(e.message));
  await p.goto('file://' + fileURLToPath(new URL('../Sternenschmiede.html', import.meta.url)));
  await p.evaluate(() => { grafik = '2d'; }); await p.locator('details.mehr summary').first().tap(); await p.locator('[data-f="2"]').tap();
  modus ? await p.evaluate(m => demo(m), modus) : await p.locator('#b0').tap();
  assert.equal(await p.evaluate(() => s.leute.length), 4); assert.equal(await p.evaluate(() => s.leute.find(l => l.du).figur), 2); assert.equal(await p.evaluate(() => new Set(s.leute.map(l => l.figur)).size), 4);
  const rollen = new Set(); let fragen = 0, vorgelesen = 0, neblig = 0;
  for (let i = 0; i < 900 && !(await p.evaluate(() => s.phase === 'ende')); i++) {
    // Nur Bedienung über sichtbare Knöpfe. Das gesuchte Element kommt aus dem Spielstand, weil hier der Ablauf geprüft wird, nicht das Rätsel.
    const t = await p.evaluate(nebel => { const a = lokal.crews[0].auftrag; if (s.quiz?.offen) { const q = POOL.find(q => q[1] === document.querySelector('#dc h2')?.textContent), nx = document.querySelector('#nx'); return nx ? '#nx' : q ? `.ans button:nth-child(${[...document.querySelectorAll('.ans button')].findIndex(x => x.querySelector('span').textContent === q[2][q[3]]) + 1})` : null; }
      if (s.gesperrt || !$('dlg').hidden) return null;
      if (nebel && lokal.crews[0].nummer && !a.nebel) { a.nebel = 'ich'; zeigLokal(); }
      if ($('zettel').querySelector('[data-lies]')) return '[data-lies]';
      const x = lokal.crews[0].atom, r = sgSchalen(a.z), k = x.ringe.length - 1, z = q => `[data-p=${s.pulte[0]}] ${q}`, hin = (ist, soll) => ist === soll ? null : z(`[data-d="${soll - ist >= 5 ? 5 : 1}"]`);
      const e = { kern: () => hin(x.p, a.z), lotse: () => x.platz === a.z ? null : z(`[data-z="${a.z}"]`), schale: () => x.ringe[k] < r[k] ? z('[data-d="1"]') : x.ringe.length < r.length ? z('.neu') : null, masse: () => !a.geprueft ? a.pruefung ? `.pruef [data-i="${a.pruefung.richtig}"]` : 'warten' : hin(x.n, SG_MASSE[a.z] - a.z) }[s.pulte[0]]();
      return e === 'warten' ? null : e || 'zuenden'; }, nebel);
    rollen.add(await p.evaluate(() => s.pulte[0])); if (await p.evaluate(() => s.nebel)) { neblig++; assert(await p.getByText('Störfall Nebel').isVisible()); assert.equal(await p.locator('#atom .ring').count(), 0); }
    if (t === 'zuenden') { const k = await p.locator('#zuend').boundingBox(); await p.mouse.move(k.x + 20, k.y + 20); await p.mouse.down(); await p.waitForFunction(() => s.meldung?.art === 'fertig' || s.phase === 'ende' || !!document.querySelector('[data-lies]'), null, { timeout: 25000 }).catch(async e => { console.log(await p.evaluate(() => JSON.stringify({ atom: s.atom, m: s.meldung, h: s.leute, g: s.gesperrt, dlg: $('dlg').hidden, haelt, sagt: bots.sagt }))); throw e; }); await p.mouse.up(); await p.waitForFunction(() => !s.meldung || s.meldung.art !== 'fertig' || !!s.quiz || s.phase === 'ende', null, { timeout: 15000 }); }
    else if (t) { if (t === '[data-lies]') vorgelesen++; if (t.startsWith('.ans')) fragen++; await p.locator(t).first().click(); } else await p.waitForTimeout(250);
  }
  await p.getByText('Station geschafft!').waitFor(); assert.equal(rollen.size, 3); assert.equal(fragen, 1); if (nebel) assert(neblig > 0);
  assert.equal(await p.evaluate(() => s.sauber), 3); console.log(`Demo ${modus || 'steigend'}: 3 Atome, Rollen ${[...rollen]}, ${vorgelesen}-mal vorgelesen${nebel ? ', mit Nebel' : ''}`);
  await p.locator('#menue').tap(); await p.locator('#b1').tap(); assert.equal(await p.evaluate(() => s.leute.length), 1); await p.close();
}
try { await Promise.all([spiele('', 1180, 820), spiele('rueck', 820, 1180, true), spiele('familie', 390, 780)]); assert.deepEqual(fehler, []); console.log('Demotest bestanden'); } finally { await b.close(); }
