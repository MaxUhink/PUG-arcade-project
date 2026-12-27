// R-40 · Hilfen im echten Quizdialog und Einstieg aller Lernspiele
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const url=n=>new URL('../../07_Design/Mockups/'+n+'.html',import.meta.url).href;
const b=await chromium.launch(),errors=[];
try{
 for(const [width,height] of [[390,844],[768,1024],[1024,768]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,reducedMotion:'reduce'});
 p.on('pageerror',e=>errors.push(e.message));
 for(const n of ['Elementrennen','Schalendreher','Modellstudio','Sternenschmiede','Periodensystem','Kernradar','Schatzkammer','Labor-Expedition','Atomwerft']){
 await p.goto(url(n));await p.evaluate(()=>document.fonts.ready);
 if(process.env.PUG_BILDER&&width===1024)await p.screenshot({path:process.env.PUG_BILDER+'/'+n+'.png'});
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),n+' '+width);
 }
 for(const einfach of [false,true]){
 const result=await p.evaluate(easy=>{
 document.body.classList.toggle('leicht',easy);
 const failed=[],ids=Object.keys(HILFE).map(Number);
 for(const id of ids){
 ask(POOL.find(q=>nr(q)===id),'Training','',()=>{});
 const box=document.querySelector('.quiz .hi');box.open=true;
 for(let i=0;i<3;i++){
 box.querySelectorAll('.stufe')[i].click();
 const pane=box.querySelector('.teil:not([hidden])');
 if(!pane||!pane.textContent.trim()||pane.scrollWidth>pane.clientWidth+2||box.scrollWidth>box.clientWidth+2)failed.push([id,i,pane?.scrollWidth,pane?.clientWidth]);
 }
 }
 return [ids.length,failed];
 },einfach);assert.equal(result[0],22);assert.deepEqual(result[1],[],width+' '+einfach+JSON.stringify(result[1]));
 }
 if(process.env.PUG_BILDER)for(const id of [9,10,17,21]){
 await p.evaluate(id=>{ask(POOL.find(q=>nr(q)===id),'Training','',()=>{});const el=document.querySelector('.quiz .hi');el.open=true;el.querySelectorAll('.stufe')[1].click();},id);
 await p.locator('.quiz .hi .lernkarte').screenshot({path:process.env.PUG_BILDER+'/hilfe'+id+'-'+width+'.png'});
 }
 await p.close();
 }
 assert.deepEqual(errors,[]);console.log('R-40 bestanden: neun Starts, 22 Hilfen mit drei Stufen, zwei Sprachansichten und drei Größen.');
}finally{await b.close()}
