import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const b=await chromium.launch(),err=[];
const url=new URL('../../07_Design/Mockups/Labor-Expedition.html',import.meta.url).href+'#probe-x';
try{
 for(const [width,height] of [[1024,690],[768,1024],[390,750]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,reducedMotion:'reduce'});p.setDefaultTimeout(5000);
 p.on('pageerror',e=>err.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))err.push(r.url())});
 await p.goto(url);await p.tap('#start');await p.fill('#frage','Welche Farbe zeigt X?');await p.fill('#hypothese','X leuchtet wie die Lithiumprobe.');await p.selectOption('#variable','probe');await p.tap('#plan-save');
 async function go(k){await p.tap('[data-go='+k+']');await p.locator('[data-go='+k+'][aria-current=true]').waitFor()}
 async function take(k){await p.tap('[data-take='+k+']')}
 await go('sicherheit');await take('brille');await p.tap('#equip');assert(await p.locator('#schutzstatus').innerText().then(x=>x.includes('angelegt')));
 await go('material');for(const k of ['brenner','unterlage','halter','mikroskop'])await take(k);
 await go('proben');for(const k of ['li','na','k','leer','x'])await take(k);
 await go('bank');assert.equal(await p.locator('.bench').count(),1);
 assert.equal(await p.locator('.world .bench').count(),width>=851?1:0);
 // R-48: Hochkant auf dem iPad ist die ganze Werkbank ohne Scrollen und ohne Auswahl zu sehen.
 if(width===768){const r=await p.locator('.bench').boundingBox();assert(r.y>=0&&r.y+r.height<=height)}
 await p.setViewportSize({width:width>=851?768:1024,height:1024});await p.waitForTimeout(100);
 assert.equal(await p.locator('.world .bench').count(),width>=851?0:1);
 await p.setViewportSize({width,height});await p.waitForTimeout(100);
 const size=()=>p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,...[...document.querySelectorAll('.bench button')].map(e=>Math.min(e.offsetWidth,e.offsetHeight)-44)]);
 assert((await size()).every((x,i)=>i?x>=0:x<=1));
 async function place(k,s){await p.tap('[data-select='+k+']');await p.tap('[data-slot='+s+']')}
 await place('mikroskop','probe');assert.equal(await p.locator('.bench .filled').count(),0);
 await place('unterlage','platz');await place('brenner','waerme');await place('halter','probe');await place('x','referenzen');
 assert.equal(await p.locator('.bench .filled').count(),4);assert.equal(await p.locator('[data-slot=referenzen] .object').count(),5);
 assert.equal(await p.locator('progress').getAttribute('value'),'9');
 if(process.env.PUG_BILDER)await p.screenshot({path:process.env.PUG_BILDER+'/bank'+width+'.png',fullPage:true});
 await p.tap('#ready');assert.equal(await p.locator('.bench').count(),0);await p.tap('[data-run=leer]');
 const note='Ich sehe eine kleine blaue Flamme.';await p.fill('#observation',note);await p.locator('[data-chip=farbe]').first().tap();assert.equal(await p.inputValue('#observation'),note);
 // R-48: Ein unveränderter Satzbaustein bleibt auch nach dem Sprachwechsel austauschbar.
 await p.fill('#observation','');await p.locator('[data-chip=farbe]').nth(1).tap();await p.tap('#lang');await p.locator('[data-chip=farbe]').nth(2).tap();assert.match(await p.inputValue('#observation'),/gelbe/);
 await p.tap('#record');await p.close();console.log(width+' × '+height+' bestanden')
 }
 assert.deepEqual(err,[]);
}finally{await b.close()}
