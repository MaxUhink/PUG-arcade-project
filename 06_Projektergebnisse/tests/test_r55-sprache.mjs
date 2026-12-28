// KI-101 · Unabhängige Prüfung der Sprache im Zwischenhinweis und des Erhalts des Erstversuchs.
// Optional CHROMIUM_PFAD für ein lokal vorhandenes Chromium setzen.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PFAD});
try{
 for(const name of ['Atomwerft','Elementrennen','Kernradar','Modellstudio','Periodensystem','Schalendreher','Schatzkammer','Sternenschmiede']){
  for(const [width,height] of [[810,1080],[1080,810]]){
   const p=await b.newPage({viewport:{width,height},hasTouch:true,reducedMotion:'reduce'}),fehler=[];
   p.on('pageerror',e=>fehler.push(e.message));
   await p.goto(new URL('../../07_Design/Mockups/'+name+'.html',import.meta.url).href);
   const frage=await p.evaluate(()=>{
    if(typeof currentQuiz!=='undefined')currentQuiz=POOL[0];
    leicht=false;sprache();Nachweis.start();
    frage(POOL[0],'Übung',ok=>ok?'Mit Bonus':'Weiter',()=>{});
    return POOL[0][1]
   });
   const ans=p.locator('.ans button');
   const [f,r]=await p.evaluate(()=>{const a=[...document.querySelectorAll('.ans button')],c=POOL[0][2][POOL[0][3]],r=a.findIndex(b=>b.querySelector('span').textContent===c);return [(r+1)%4,r]});
   await ans.nth(f).tap();
   assert.match(await p.locator('#fb').innerText(),/Du hast noch einen Versuch/);
   assert.equal(await p.locator('.ans button:enabled').count(),3);
   assert.equal(await p.locator('.ans .ok').count(),0);
   // Der normale Sprachschalter bleibt während der Rückmeldung erreichbar.
   const schalter=p.locator('#dlg .schalter:visible').first();
   await schalter.tap();
   assert.equal(await schalter.getAttribute('aria-pressed'),'true');
   assert.match(await p.locator('#fb').innerText(),/Wähle noch einmal\. Die Hilfe gibt einen Tipp\./);
   assert.equal(await p.locator('.quiz h2').last().textContent(),frage);
   assert.equal(await p.locator('.ans button:enabled').count(),3);
   assert.equal(await p.locator('.ans .ok').count(),0);
   assert.equal(await p.locator('#nx').count(),0);
   const hinweis=await p.locator('#fb .rueck').boundingBox();
   assert(hinweis&&hinweis.width<=width);
   await ans.nth(r).tap();
   assert.match(await p.locator('#fb').innerText(),/Jetzt stimmt es/);
   assert.equal(await p.locator('#nx').innerText(),'Weiter');
   const log=await p.evaluate(()=>JSON.parse(new DOMParser().parseFromString(Nachweis.knopf({zeilen:[]}), 'text/html').querySelector('[data-nachweis]').dataset.nachweis).quiz);
   assert.equal(log.length,1);assert.equal(log[0].ok,false);
   assert.deepEqual(fehler,[]);
   if(name==='Atomwerft'&&width===810&&process.env.PUG_BILDER)await p.screenshot({path:process.env.PUG_BILDER+'/quiz-sprache.png',fullPage:false});
   await p.close();
  }
  console.log(name+': Sprachwechsel hoch/quer, drei Antworten und Erstversuch erhalten');
 }
}finally{await b.close()}
