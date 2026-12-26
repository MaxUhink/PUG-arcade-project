// R-07 · ChatGPT · 26.12.2026 · Node 24, nur Loopback
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {randomUUID} from 'node:crypto';
import {klasse} from '../../07_Design/Mockups/gemeinsam/schalendreher-klasse.mjs';
const belegungen='1 2 21 22 23 24 25 26 27 28 281 282 283 284 285 286 287 288'.split(' ');
function antwort(a) {
  const i=a.art==='bauen'?a.ordnungszahl-1:a.art==='orten'?belegungen.indexOf(a.schalen.join('')):
    [[1,8],[1,1]].some(([p,h])=>a.periode===p&&a.hauptgruppe===h)?(a.hauptgruppe===8?1:0):
      (a.periode===2?1:9)+a.hauptgruppe;
  const schalen=[...belegungen[i]].map(Number);
  return {nr:a.nr,schalen,ordnungszahl:i+1,periode:schalen.length,hauptgruppe:i===1?8:schalen.at(-1)};
}
for(let n=1;n<=40;n++) {
  const ids=Array.from({length:n},()=>randomUUID()), k=klasse(ids);
  assert.equal(new Set(ids.map(id=>k.sicht(id).nr)).size,n);
  for(const id of ids) while(k.sicht(id)) {
    const m=antwort(k.sicht(id));
    assert(!k.zug(id,{nr:m.nr}).ok);
    if(m.ordnungszahl===2 && k.sicht(id).art!=='ableiten') assert(!k.zug(id,{...m,hauptgruppe:2}).ok);
    assert(k.zug(id,m).ok);
    assert(!k.zug(id,m).ok);
  }
  assert.equal(k.tafel().felder.join(' '),'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar');
  assert.equal(k.tafel().fertig,Math.max(18,n));
}
const ids=Array.from({length:30},()=>randomUUID()), k=klasse(ids), zweite=klasse(ids);
const server=createServer(async(req,res)=>{
  const id=req.headers.authorization;
  let body='';
  for await(const part of req) body+=part;
  const result=req.url==='/tafel'?k.tafel():body?k.zug(id,JSON.parse(body)):k.sicht(id);
  res.end(JSON.stringify(result));
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
try {
  const url='http://127.0.0.1:'+server.address().port;
  const sende=async(id,m)=> (await fetch(url+'/',{headers:{authorization:id},
    method:m?'POST':'GET',body:JSON.stringify(m)})).json();
  const tafel=async()=> (await fetch(url+'/tafel')).json();
  const a=await Promise.all(ids.map(id=>sende(id)));
  assert.deepEqual(await sende(ids[0]),a[0]);
  assert(!(await sende(ids[1],antwort(a[0]))).ok);
  k.pausieren(true);
  assert(!(await sende(ids[0],antwort(a[0]))).ok);
  assert.equal((await tafel()).fertig,0);
  k.pausieren(false);
  const baue=async i=>sende(ids[i],antwort(a[i]));
  const result=await Promise.all([...a.slice(0,18).map((_,i)=>baue(i)),baue(0)]);
  assert.equal(result.filter(x=>x.ok).length,18);
  assert.equal((await tafel()).felder.filter(Boolean).length,6);
  await Promise.all(a.slice(18).map((_,i)=>baue(i+18)));
  const ende=await tafel();
  assert.equal(ende.fertig,30);
  assert.equal(ende.felder.filter(Boolean).length,18);
  assert.equal(zweite.tafel().fertig,0);
  console.log('1–40 Sitzungen OK. HTTP: 30 Beiträge, 18 Felder, Pause, Wiederabruf, Doppelzug und Raumtrennung OK.');
} finally {server.close();}

// KI-039: direkte Prüfung der Schnittstelle ohne den alten HTTP-Adapter.
import * as K from '../../07_Design/Mockups/gemeinsam/schalendreher-klasse.mjs';
function loese(g,id) {
  const a=K.sicht(g,id).auftrag;
  assert(K.zug(g,id,antwort(a)));
  assert(K.sicht(g,id).meldung.ok);
  assert(!K.zug(g,id,antwort(a)));
}
for(const rueckkehr of ['vorher','nachher','entfernt']) {
  const g=K.neu(ids,{modus:'klasse'});
  assert.equal(K.tafel(g).phase,'sammeln');
  assert(K.start(g)); assert(!K.start(g));
  const [a,b]=ids, alt=K.sicht(g,a).auftrag;
  assert(K.zug(g,a,{nr:alt.nr}));
  assert.equal(K.sicht(g,a).meldung.ok,false);
  assert(K.zug(g,a,{nr:alt.nr}));
  assert.equal(K.sicht(g,a).meldung.folge,2);
  assert.equal(K.sicht(g,b).meldung,null);
  assert(!JSON.stringify(K.tafel(g)).includes(a));
  for(const id of ids.slice(1)) loese(g,id);
  assert(K.da(g,a,false));
  assert(!K.zug(g,a,antwort(alt)));
  assert(!K.takt(g,9999));
  assert.equal(K.sicht(g,b).auftrag,null);
  assert(!K.da(g,a,false));
  assert(K.takt(g,1));
  assert.deepEqual(K.sicht(g,b).auftrag,alt);
  if(rueckkehr==='vorher') {
    K.dazu(g,a);
    assert.deepEqual(K.sicht(g,a).auftrag,alt);
    assert(!K.zug(g,b,antwort(alt)));
    loese(g,a);
  } else {
    loese(g,b);
    if(rueckkehr==='nachher') {
      K.da(g,a,true);
      assert.equal(K.sicht(g,a).auftrag,null);
    } else assert(K.weg(g,a));
  }
  assert.equal(K.tafel(g).phase,'ende');
  assert.equal(K.tafel(g).fertig,30);
  assert.equal(K.tafel(g).felder.filter(Boolean).length,18);
}
{
  const g=K.neu(['a','b']);
  K.start(g);
  loese(g,'a');
  const vorher=K.tafel(g);
  assert(K.dazu(g,'c'));
  assert(K.sicht(g,'c').auftrag);
  assert.deepEqual(K.tafel(g).felder,vorher.felder);
  assert(K.weg(g,'a'));
  assert(K.weg(g,'b'));
  K.da(g,'c',false);
  K.takt(g,10000);
  assert(K.dazu(g,'c'));
  while(K.sicht(g,'c').auftrag) loese(g,'c');
  assert.equal(K.tafel(g).fertig,19);
  assert.equal(K.tafel(g).phase,'ende');
}
console.log('KI-039: Übergabe bei 10 s, Rückkehr, Entfernung, später Beitritt und Komplettausfall OK.');

for(const n of [1,18,30,40]) {
  const g=K.neu(Array.from({length:n},(_,i)=>String(i)));
  assert(!K.takt(g,900000));
  K.start(g);
  assert.equal(K.tafel(g).minuten,15);
  loese(g,'0');
  const id=String(n-1), a=K.sicht(g,id).auftrag;
  const vorher=K.tafel(g);
  for(const ms of [NaN,-1,Infinity,0,899999]) K.takt(g,ms);
  assert.equal(K.tafel(g).phase,'spiel');
  assert.equal(K.tafel(g).minuten,1);
  assert(K.takt(g,n===30?150:1));
  assert.equal(K.tafel(g).phase,'ende');
  assert(K.tafel(g).zeitende);
  assert(!K.zug(g,id,antwort(a)));
  K.da(g,id,false); K.da(g,id,true);
  assert.equal(K.sicht(g,id).auftrag,null);
  assert.deepEqual(K.tafel(g).felder,vorher.felder);
  assert.equal(K.tafel(g).fertig,1);
  assert(!K.takt(g,1000));
}
console.log('R-23: Grenze, Überschreitung, Teilstand und Rückkehr OK.');
