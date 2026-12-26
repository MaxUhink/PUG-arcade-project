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
