// R-41 · Hilfen: Der Tipp nennt nie die Antwort, jede Hilfe passt auf den Bildschirm. Erster Auftrag in der Sternenschmiede.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const url=n=>new URL('../../07_Design/Mockups/'+n+'.html',import.meta.url).href;
const b=await chromium.launch(),fehler=[];
try{
 await Promise.all([[390,844],[768,1024],[1024,768]].map(async([width,height])=>{
  const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'});p.on('pageerror',e=>fehler.push(e.message));
  await p.goto(url('Atomwerft'));await p.evaluate(()=>document.fonts.ready);
  const r=await p.evaluate(()=>{
   const text=h=>{const d=document.createElement('div');d.innerHTML=h;d.querySelectorAll('svg').forEach(x=>x.remove());return d.textContent.toLowerCase().replace(/[^\wäöüß]+/g,' ').trim()};
   const verrat=[],eng=[],gesehen=new Set();let fragen=0;
   for(const q of POOL){const h=hilfeZu(q);if(!h)continue;fragen++;
    if(h.length!==3||h.some(x=>!x||!text(x)))eng.push(q[0]+' leer');
    const worte=text(q[2][q[3]]).split(' ').filter(w=>w.length>3||/\d/.test(w)),tipp=' '+text(h[0])+' ';
    if(worte.length&&worte.every(w=>tipp.includes(w.length>5?w.slice(0,-1):' '+w+' ')))verrat.push(q[0]);
    if(gesehen.has(h.join()))continue;gesehen.add(h.join());
    ask(q,'Training','',()=>{});const box=document.querySelector('div.quiz .hi');box.open=true;
    for(let i=0;i<3;i++){box.querySelectorAll('.stufe')[i].click();const t=box.querySelector('.teil:not([hidden])');
     if([t,...t.querySelectorAll('.lernkarte,.lernband>div,.bild')].some(e=>e.scrollWidth>e.clientWidth+2))eng.push(q[0]+' Stufe '+i)}}
   return {fragen,hilfen:gesehen.size,verrat,eng};
  });
  assert.deepEqual(r.verrat,[],'Tipp nennt die Antwort');assert.deepEqual(r.eng,[],'Überlauf '+width);assert(r.fragen>=130&&r.hilfen>=60,JSON.stringify(r));
  if(width===390)console.log(r.fragen+' Fragen, '+r.hilfen+' verschiedene Hilfen.');
  await p.goto(url('Sternenschmiede'));await p.locator('.los .big').click();
  await p.locator('.pult').first().waitFor();assert((await p.locator('.pult .auftrag, .pult .tipp').count())>0,'erster Auftrag fehlt');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await p.close();
 }));
 assert.deepEqual(fehler,[]);console.log('R-41 bestanden: Tipps ohne Antwort, drei Größen, erster Auftrag.');
}finally{await b.close()}
