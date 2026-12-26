// R-04 · ChatGPT · 26.12.2026 · Gegenprobe für Sternenschmiede 0.5
import assert from 'node:assert/strict';
import * as R from '../../07_Design/Mockups/gemeinsam/sternenschmiede-regeln.mjs';

const neu=typeof R.sgFertig==='function';
const A = [0,1,4,7,9,11,12,14,16,19,20,23,24,27,28,31,32,35,40];
const schalen = z => z <= 2 ? [z] : z <= 10 ? [2,z-2] : [2,8,z-10];
assert.deepEqual(R.SG_MASSE,A);
// Unabhängig vom Wortlaut der Ablenkantworten gilt A = 2Z + d.
function rechenweg(z) {
  const d=A[z]-2*z;
  if (!d) return 'Halbiere die Massenzahl.';
  return (d>0 ? 'Ziehe '+d+' ab.' : 'Addiere '+(-d)+'.')+' Halbiere das Ergebnis.';
}
for(let z=1; z<=18; z++){
  const f=R.sgPruefung(z,Math.random,A[z]-2*z);
  assert.equal(f.antworten[f.richtig],rechenweg(z),'Rechenweg Z='+z);
  assert.equal(new Set(f.antworten).size,3);
}
const massen = new Map(), neutronen = new Map();
for (let stufe=1; stufe<=4; stufe++) {
  for (let z=1; z<=18; z++) {
    if (!R.sgErlaubt(stufe,z)) continue;
    assert.deepEqual(R.sgSchalen(z),schalen(z));
    assert.deepEqual(R.sgOrt(z),[schalen(z).length,z===2?8:schalen(z).at(-1)]);
    const k = R.sgKarten(stufe,z,()=>0);
    assert.equal(k[0].text,'Massenzahl '+A[z]);
    massen.set(k[0].text,z);
    if(stufe===4) {
      const t=k[1].text;
      neutronen.set(t,[...(neutronen.get(t)??[]),z]);
    }
  }
}
console.log('Verschiedene Massenzahlen',massen.size,'Eindeutige Neutronenhinweise',
  [...neutronen.values()].filter(a=>a.length===1).flat());

function probe(z,p,n,ringe,platz) {
  const g=R.sgNeu(['a']);
  R.sgStart(g);
  const c=g.crews[0];
  c.auftrag.z=z;
  c.auftrag.geprueft=true; // Fachfehler nach bestandener Begründung isolieren
  c.auftrag.karten.forEach(k=>k.zu=false);
  c.atom={p,n,ringe,platz};
  R.sgZug(g,'a',{art:'halten',an:true});
  return c.meldung.art;
}
for(let z=1;z<=18;z++) {
  const n=A[z]-z, falsch=z%18+1;
  assert.equal(probe(z,z,n,schalen(z),z),'fertig');
  assert.equal(probe(z,z,n+1,schalen(z),z),'masse');
  assert.equal(probe(z,z,n,schalen(z),falsch),neu&&z===2?'helium':'platz');
  assert.equal(probe(z,z,n,schalen(z-1),z),neu&&z===1?'leer':'plus');
  if(z<18) assert.equal(probe(z,z,n,schalen(z+1),z),'minus');
  assert.equal(probe(z,falsch,n,schalen(falsch),z),'auftrag');
}
console.log('Na ohne Elektronen',probe(11,11,12,[0],11),
  'Ca aus der Hilfe im Na-Auftrag',probe(11,20,20,[2,8,8,2],11));

// 30 logische Teilnehmer, keine Netzwerkverbindungen. Nur Karten lesen.
const ids=Array.from({length:30},(_,i)=>'p'+i);
for(const modus of ['zahlen','platz','familie','rueck']) {
  const g=R.sgNeu(ids,{modus,zufall:()=>0.42});
  R.sgStart(g);
  let blockiert=0;
  for(let r=0;r<3;r++) {
    for(const c of g.crews) {
      const s=c.ids.map(id=>R.sgSicht(g,id));
      const lies=()=>c.ids.flatMap(id=>R.sgSicht(g,id).karten).map(k=>k.text??k);
      const ziel=()=>massen.get(lies().find(t=>t.startsWith('Massenzahl ')));
      const zug=(art,daten)=>assert(R.sgZug(g,c.ids[s.findIndex(x=>x.pulte.includes(art))],{art,...daten}));
      const setze=(art,n)=>{for(let i=0;i<n;i++) zug(art,{d:1})};
      if(neu && modus!=='rueck') {
        assert.equal(ziel(),undefined);
        // Diagnose für 0.2: absichtlich widersprüchliche Eingabe, ohne Zündung.
        setze('kern',1); setze('schale',1); zug('lotse',{z:2});
        if(!ziel()) { blockiert++; continue; }
        zug('kern',{d:-1}); zug('schale',{d:-1});
      }
      const z=ziel();
      assert(z);
      setze('kern',z);
      setze('masse',A[z]-z);
      schalen(z).forEach((e,i)=>{if(i) zug('schale',{neu:true}); setze('schale',e)});
      if(c.atom.platz!==z) zug('lotse',{z});
      if(modus==='rueck'){
        const f=R.sgSicht(g,c.auftrag.pult.masse).pruefung;
        // Für A = 2Z + d erst d ausgleichen, dann halbieren.
        const i=f.antworten.indexOf(rechenweg(z));
        assert(i>=0);
        assert(R.sgZug(g,c.auftrag.pult.masse,{art:'pruefen',i}));
      }
      c.ids.forEach(id=>R.sgZug(g,id,{art:'halten',an:true}));
      assert.equal(c.meldung.art,'fertig');
    }
    if(blockiert) break;
    R.sgTakt(g,5000);
    // Ab 0.3: Quiz abschließen, ohne einen Bonus zu beanspruchen.
    if(r===1 && typeof R.sgPruefung==='function') {
      const rest=g.rest;
      R.sgTakt(g,1000);
      assert.equal(g.rest,rest);
      for(const id of ids) {
        assert(R.sgSicht(g,id).quiz.offen);
        assert(R.sgZug(g,id,{art:'quiz',ok:false}));
        assert(R.sgZug(g,id,{art:'quizfertig'}));
      }
      R.sgTakt(g,100);
      assert(ids.every(id=>!R.sgSicht(g,id).quiz));
    }
  }
  if(blockiert) { console.log(modus,'Gesperrte Proben',blockiert); continue; }
  assert.equal(g.ergebnis,'geschafft');
  console.log(modus,'mit Rechenweg',g.gebaut,R.sgTafel(g).crews.map(c=>c.sauber));
}

// Muss die Begründung tatsächlich beantwortet werden, wenn die Masse bekannt ist?
if(typeof R.sgPruefung==='function') {
  let ohneGrund=0;
  for(let z=1;z<=18;z++) {
    let index=0;
    const g=R.sgNeu(['a'],{modus:'platz',zufall:()=>++index===z?0:0.9});
    R.sgStart(g);
    const c=g.crews[0];
    assert.equal(c.auftrag.z,z);
    const setze=(art,n)=>{for(let i=0;i<n;i++) assert(R.sgZug(g,'a',{art,d:1}))};
    setze('kern',z);
    setze('masse',A[z]-z);
    schalen(z).forEach((e,i)=>{
      if(i) R.sgZug(g,'a',{art:'schale',neu:true});
      setze('schale',e);
    });
    R.sgZug(g,'a',{art:'lotse',z});
    assert(R.sgSicht(g,'a').pruefung);
    assert(R.sgSicht(g,'a').karten.some(k=>k.zu));
    R.sgZug(g,'a',{art:'halten',an:true});
    if(c.atome) ohneGrund++;
  }
  assert.equal(ohneGrund,0);
  console.log('Zündungen ohne Begründung bei bekannter Masse',ohneGrund,'von 18');
}
