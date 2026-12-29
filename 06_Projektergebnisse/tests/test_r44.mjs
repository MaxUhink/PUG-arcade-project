// R-44 · erster Auftrag, Sprache, Erhalt eigener Texte und Vorhersagen
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const b=await chromium.launch(),errors=[];
const url=n=>new URL('../../07_Design/Mockups/'+n+'.html',import.meta.url).href;
try{
for(const [width,height] of [[1024,690],[768,1024],[390,844]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,reducedMotion:'reduce'});
 p.setDefaultTimeout(4000);p.on('pageerror',e=>errors.push(e.message));
 const passt=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('.wahlreihe button,.paar>div,#panel textarea')].every(x=>x.scrollWidth<=x.clientWidth+2)),String(width));
 await p.goto(url('Labor-Expedition')+'#probe-x');await p.tap('#start');await passt();
 assert.equal(await p.locator('.spot:enabled').count(),0);
 if(width<851)assert((await p.locator('#frage').boundingBox()).y<(await p.locator('#map').boundingBox()).y);
 await p.locator('[data-chip=frage]').first().tap();assert(await p.evaluate(()=>document.activeElement.id==='frage'));
 const f='Welche Flammenfarbe zeigt X?';await p.fill('#frage',f);
 await p.locator('[data-chip=frage]').last().tap();assert.equal(await p.inputValue('#frage'),f);
 await p.locator('[data-chip=metall]').first().tap();await p.selectOption('#variable','probe');
 await p.tap('#plan-save');assert.equal(await p.locator('.spot:enabled').count(),0);
 await p.fill('#hypothese','Ich erwarte bei X die gleiche Farbe wie beim Lithiumsalz.');
 await p.tap('#lang');assert.equal(await p.inputValue('#frage'),f);assert.equal(await p.inputValue('#variable'),'probe');
 await p.tap('#plan-save');assert(await p.locator('.spot:enabled').count()>0);
 await p.goto(url('Modellstudio'));await p.tap('#b0');
 assert(await p.isDisabled('#los'));
 for(let i=0;i<2;i++){
 for(const btn of await p.locator('[data-v]').all()){
  await btn.tap();await passt();
  assert.equal(await p.locator('.paar>div').count(),2);
  assert(await p.evaluate(()=>[S.vorAlt,S.vorNeu].every((l,i)=>{const a=document.createElement('div');a.innerHTML=VERSUCH[wahlV].v[l.find(([v])=>v===wahlV)[1]];return document.querySelectorAll('.paar>div')[i].textContent.endsWith(a.textContent)})));
 }
 if(!i)await p.locator('.schalter:visible').first().tap();
 }
 await p.tap('#los');await p.waitForSelector('[data-u]');
 assert.equal(await p.locator('.paar>div').count(),2);await passt();await p.close();console.log(width,'OK');
}
assert.deepEqual(errors,[]);
}finally{await b.close()}
