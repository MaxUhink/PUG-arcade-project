// R-23 · Claude · 26.12.2026 · Übung in zwei Hälften, alle fünf Spiele, Chromium
// Aufruf: NODE_PATH=$(npm root -g) node 06_Projektergebnisse/tests/test_uebungshaelften.mjs
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(process.env.NODE_PATH+'/')('playwright');
const ordner=fileURLToPath(new URL('../../07_Design/Mockups/',import.meta.url));
const browser=await chromium.launch();
for(const spiel of ['Atomwerft','Elementrennen','Schalendreher','Kernradar','Sternenschmiede']) for(const [w,h] of [[390,800],[1024,768]]){
 const p=await browser.newPage({viewport:{width:w,height:h}}),fehler=[];
 p.on('pageerror',e=>fehler.push(e.message));p.on('console',m=>m.type()==='error'&&fehler.push(m.text()));
 await p.goto('file://'+ordner+spiel+'.html');
 const e=f=>p.evaluate(f),atom=spiel==='Atomwerft';
 // Beide Hälften enthalten zusammen jedes der 22 Ziele genau einmal.
 const ziele=await e(()=>UEBUNG.flatMap((_,i)=>uebIds(i)));
 assert.equal(ziele.length,22);assert.deepEqual([...ziele].sort(),await e(()=>[...BASIS].sort()));
 const start=name=>p.evaluate(n=>[...document.querySelectorAll('button')].find(b=>b.offsetParent&&b.textContent.includes(n)).click(),name);
 const gesehen=[];
 const haelfte=async()=>{for(let i=0;i<11;i++){
  const text=await e(()=>document.body.innerText);
  const id=await e(()=>POOL.find(q=>q[1]===document.querySelector('.ans').previousElementSibling.textContent)?.[0]??POOL.find(q=>[...document.querySelectorAll('h2')].some(h=>h.textContent===q[1]))[0]);gesehen.push(id);
  assert.match(text,new RegExp(atom?`Frage ${i+1} / 11`:`(Übung|Frage) ${i+1} von 11`,'i'));
  await p.evaluate(id=>{const q=POOL.find(q=>q[0]===id);[...document.querySelectorAll('.ans button')].find(b=>b.querySelector('span').textContent===q[2][q[3]]).click()},id);
  await e(()=>$('nx').click());
 }};
 if(atom)await e(()=>quizMenu());
 if(w===390)assert.ok(await e(()=>document.documentElement.scrollWidth<=innerWidth),'Überlauf');
 if(process.env.PUG_BILDER)await p.screenshot({path:`${process.env.PUG_BILDER}/halb-${spiel}-${w}.png`});
 await start('Atombau'+(atom?' · 11':' üben'));await haelfte();
 assert.match(await e(()=>document.body.innerText),/11 von 11 richtig/i);
 if(process.env.PUG_BILDER)await p.screenshot({path:`${process.env.PUG_BILDER}/halbende-${spiel}-${w}.png`});
 await start('Weiter: Periodensystem');await haelfte();
 assert.match(await e(()=>document.body.innerText),/11 von 11 richtig/i);
 assert.ok(!await e(()=>/Weiter: (Atombau|Periodensystem)/.test(document.body.innerText)),'nach beiden Teilen kein weiterer Teil');
 assert.equal(new Set(gesehen).size,22);assert.deepEqual(fehler,[]);
 console.log(spiel,w,'2 × 11 Fragen, 22 Ziele, ohne Fehler');await p.close();
}
await browser.close();console.log('Übungstest bestanden');
