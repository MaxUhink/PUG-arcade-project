import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const B=createRequire(import.meta.url)('./blindprobe.js');
for(const n of [2,3])for(let i=100;i<=999;i++){
 const teams=Array.from({length:n},(_,j)=>B.tisch(String(i),n,j));
 assert.equal(new Set(teams.map(s=>s.x.join())).size,1);
 for(let fall=0;fall<3;fall++){
 for(const s of teams)s.fall=fall;
 assert.equal(new Set(teams.map(B.aufgabe)).size,n);
 // R-41: verschiedene Zahlen, gleiche Summe; doppelte Rolle fällt auf
 const z=teams.map(s=>B.zahl(s));assert.equal(new Set(z).size,n);assert(z.every(x=>x>0&&x<10));
 const su=z.reduce((x,y)=>x+y);assert(teams.every(s=>B.summe(s)===su));assert.notEqual(z[0]*2+(z[2]||0),su);
 }
}
const b=await chromium.launch();
try{
for(const size of [2,3]){
 const pages=await Promise.all(Array.from({length:size},async(_,role)=>{
 const p=await b.newPage({viewport:{width:role===1?390:1024,height:820},hasTouch:true});
 p.setDefaultTimeout(5000);
 await p.goto(new URL('../Labor-Expedition.html',import.meta.url).href);
 await p.locator('.crew summary').tap();await p.fill('#fallnr','427');await p.selectOption('#teamwahl',''+size+role);
 await p.tap('#blindteam');return p;
 }));
 for(const [step,[w,g]] of [['k','sauber'],['neu','schmutz'],['k','sauber'],['offen','spur']].entries()){
 const counts=await Promise.all(pages.map(p=>p.locator('.mini').count()));
 assert.equal(counts.reduce((x,y)=>x+y),step===3?6:5);
 await Promise.all(pages.map(async(p,i)=>{
 const note='Test '+i+' Schritt '+step;
 await p.fill('#b-notiz',note);await p.tap('#b-text');await p.tap('[data-w="'+w+'"]');await p.tap('[data-g="'+g+'"]');
 assert.equal(await p.inputValue('#b-notiz'),note);await p.tap('#b-pruefen');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 }));
 // R-41: Weiter geht es erst mit den Zahlen aller Personen
 const zahlen=await Promise.all(pages.map(p=>p.locator('.zahl').innerText().then(Number)));
 await Promise.all(pages.map(async(p,i)=>{
 if(step===0){await p.fill('#b-summe',''+zahlen[i]);await p.tap('#b-weiter');assert(await p.locator('#b-summe').isVisible());assert(await p.locator('#b-allein').isHidden())}
 await p.fill('#b-summe',''+zahlen.reduce((x,y)=>x+y));await p.tap('#b-weiter');
 if(step===2)assert.equal((await p.locator('.blind-box').innerText()).includes('aufgebraucht'),(await p.locator('.teamnote b').innerText()).includes('Kontrolle'));
 }));
 }
 for(const [role,p] of pages.entries()){
 await p.getByText('4 von 4').waitFor();
 const d=p.waitForEvent('download');await p.tap('#b-save');const file=await d;
 const txt=await readFile(await file.path(),'utf8');
 for(let i=0;i<4;i++)assert(txt.includes('Test '+role+' Schritt '+i));
 assert(!txt.includes('Test '+((role+1)%size)+' Schritt'));assert(txt.includes('Wiederholung'));assert.equal(await p.evaluate(()=>localStorage.length),0);await p.close();
 }
}
console.log('900 Nummern je Teamgröße, zwei und drei Browser, alle Fälle, Wechsel, Einzelberichte bestanden.');
}finally{await b.close()}
