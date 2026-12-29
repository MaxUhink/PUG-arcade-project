// R-37: Speicherlogik ohne Browser, mit gemeinsamem Speicher mehrerer Fenster.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { webcrypto } from 'node:crypto';
const code = readFileSync(new URL('./public/spiel-speicher.js', import.meta.url), 'utf8');
const ui = readFileSync(new URL('./public/lernweg.js', import.meta.url), 'utf8') + readFileSync(new URL('./public/uebersicht.js', import.meta.url), 'utf8');
// Die Kacheln liegen seit R-59 in Stationen
const kacheln = o => o.children.flatMap(x => x.href ? [x] : kacheln(x));
const daten = Object.create(null);
const V = 'pug-solo.', K = 'elementrennen.ziele';
let blockiert = false;
const localStorage = new Proxy(daten, {
  get(o, k) {
    if (k === 'getItem') return n => { if(blockiert) throw Error('blockiert'); return o[n] ?? null; };
    if (k === 'setItem') return (n,v) => { if(blockiert) throw Error('blockiert'); o[n]=String(v); };
    if (k === 'removeItem') return n => { if(blockiert) throw Error('blockiert'); delete o[n]; };
    return o[k];
  },
  ownKeys(o) { if(blockiert) throw Error('blockiert'); return Reflect.ownKeys(o); }
});
function spiel(search, frame = false) {
  const window = {}; window.self = window; window.top = frame ? {} : window;
  return runInNewContext(code + '\npugSpielspeicher', {window, location: {search}, localStorage, URLSearchParams});
}
function seite(pathname) {
  const el = tag => ({ tag, checked: false, children: [], append(...c){ this.children.push(...c); }, replaceChildren(...c){ this.children=c; }});
  const obj = Object.fromEntries(['titel','satz','spiele','stand','merken','fortschritt','loeschen','weiter','speicherhinweis'].map(k=>[k,el(k)]));
  const events = {};
  runInNewContext(ui, {location:{pathname}, document:{getElementById:k=>obj[k],createElement:el}, localStorage, crypto:webcrypto, addEventListener:(k,fn)=>events[k]=fn});
  return {obj, events};
}
const direkt = spiel('?solo=1');
direkt.setItem(K,'9'); assert.equal(direkt.getItem(K),'9'); assert.equal(daten[V+K],undefined);
const {obj,events} = seite('/solo');
assert(!obj.merken.checked); assert.equal(kacheln(obj.spiele).length,9);
assert(!kacheln(obj.spiele)[0].href.includes('?solo'));
obj.merken.checked=true; obj.merken.onchange(); const erst=daten[V+'an'];
assert.match(erst,/^ja:/); assert(kacheln(obj.spiele)[0].href.endsWith('?solo=1'));
const aktiv = spiel('?solo=1'), unbenutzt = spiel('?solo=1'); aktiv.setItem(K,'9,10'); assert.equal(daten[V+K],'9,10');
for(const [query,frame] of [['',false],['?solo=1',true],['?leicht=1',true]]) {
  const p=spiel(query,frame); assert.equal(p.getItem(K),null); p.setItem(K,'1'); assert.equal(daten[V+K],'9,10');
}
const demo=seite('/demo'); assert(kacheln(demo.obj.spiele).every(x=>!x.href.includes('?solo')));
obj.merken.checked=false; obj.merken.onchange();
aktiv.setItem(K,'11'); assert.equal(daten[V+K],'9,10');
obj.merken.checked=true; obj.merken.onchange(); assert.notEqual(daten[V+'an'],erst);
aktiv.setItem(K,'12'); unbenutzt.setItem(K,'13'); assert.equal(daten[V+K],'9,10');
const vorLoeschen=spiel('?solo=1'); vorLoeschen.setItem(K,'9,10,11');
localStorage.setItem('fremd','bleibt'); localStorage.setItem('pug-arcade.lernpass','bleibt');
events.pageshow(); assert.equal(obj.loeschen.hidden,false);
obj.loeschen.onclick(); assert.equal(daten[V+K],'9,10,11');
obj.loeschen.onclick(); assert.equal(daten[V+K],undefined); assert.equal(daten.fremd,'bleibt'); assert.equal(daten['pug-arcade.lernpass'],'bleibt');
vorLoeschen.setItem(K,'13'); assert.equal(daten[V+K],undefined);
assert.equal(spiel('?solo=1').getItem(K),null);
const neue=spiel('?solo=1'); neue.setItem(K,'14'); assert.equal(daten[V+K],'14');
blockiert=true; const privat=spiel('?solo=1'); privat.setItem(K,'15'); assert.equal(privat.getItem(K),'15');
obj.merken.checked=false; obj.merken.onchange(); assert.match(obj.speicherhinweis.textContent,/blockiert/);
blockiert=false; events.storage({key:V+'an'}); assert(obj.merken.checked);
// Bereits vor dem Update ausdrücklich aktivierte Speicherung bleibt nutzbar.
localStorage.setItem(V+'an','1');
const altFormat=spiel('?solo=1'); assert.equal(altFormat.getItem(K),'14');
obj.merken.checked=false; obj.merken.onchange(); obj.merken.checked=true; obj.merken.onchange();
altFormat.setItem(K,'16'); assert.equal(daten[V+K],'14');
console.log('Solo-Regel- und UI-Logiktest bestanden (9 Kacheln, Opt-in, Widerruf, Löschen, alte Tabs, Frame, blockierter Speicher).');
