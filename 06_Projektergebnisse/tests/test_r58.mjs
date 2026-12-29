// R-58 · Claude · 29.12.2026 · node 06_Projektergebnisse/tests/test_r58.mjs
// Meldung auf zu alten Geräten und Bildnachweise im Periodensystem.
import assert from 'node:assert/strict';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),b=await chromium.launch(),M=new URL('../../07_Design/Mockups/',import.meta.url);
const SPIELE=['Atomwerft','Elementrennen','Kernradar','Labor-Expedition','Modellstudio','Periodensystem','Schalendreher','Schatzkammer','Sternenschmiede'];
try{for(const alt of [false,true]){
 // Ein altes Safari kennt structuredClone nicht. Mehr lässt sich in Chromium nicht nachstellen.
 const c=await b.newContext({viewport:{width:810,height:1080},hasTouch:true});if(alt)await c.addInitScript(()=>{delete window.structuredClone});
 for(const n of SPIELE){const p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));await p.goto(new URL(n+'.html',M).href);
  assert.equal(await p.locator('#altgeraet').count(),alt?1:0,n);
  if(alt){assert.match(await p.locator('#altgeraet').innerText(),/iPadOS 15\.4/);const k=await p.locator('#altgeraet button').boundingBox();assert(k.height>=44);
   if(n==='Kernradar'&&process.env.PUG_BILDER)await p.screenshot({path:process.env.PUG_BILDER+'/altgeraet.png'});
   await p.locator('#altgeraet button').tap();assert.equal(await p.locator('#altgeraet').count(),0)}
  else{assert.deepEqual(err,[],n);
   if(n==='Periodensystem'){const z=await p.evaluate(()=>[...document.querySelectorAll('#bn2 tr')].slice(1).map(r=>[...r.cells].map(c=>[c.textContent,c.querySelector('a')?.href])));
    assert.equal(z.length,36);
    for(const [,u,l,d] of z){assert(u[0]);assert(l[0]==='gemeinfrei'?!l[1]:/^https:\/\/creativecommons\.org\/licenses\/by(-sa)?\/[234]\.0\/deed\.de$/.test(l[1]),l.join());assert.equal(decodeURIComponent(d[1].split('File:')[1]),d[0])}}}
  await p.close()}
 await c.close()}
 console.log('R-58 bestanden: Gerätemeldung in neun Spielen, 36 Bildnachweise mit Quelle und Lizenz.');
}finally{await b.close()}
