import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const url=new URL('../../07_Design/Mockups/Atomwerft.html',import.meta.url).href;
const b=await chromium.launch(),err=[];
try{
 for(const [width,height] of [[1024,690],[768,1024],[390,750],[1280,720]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,reducedMotion:'reduce'});p.setDefaultTimeout(4000);
 p.on('pageerror',e=>err.push(e.message));p.on('request',r=>{if(/^http/.test(r.url()))err.push(r.url())});
 await p.goto(url);await p.tap('#a0');await p.tap('#messTafel');
 const shot=async n=>{if(process.env.PUG_BILDER)await p.screenshot({path:process.env.PUG_BILDER+'/'+n+width+'.png'})};
 await shot('karte');
 assert.equal(await p.inputValue('#tafelNr'),'427');
 assert.deepEqual(await p.locator('.missionskarte .fenster').evaluate(e=>[e.scrollWidth-e.clientWidth,e.scrollHeight-e.clientHeight]),[0,0]);
 await p.fill('#tafelNr','99');assert(await p.locator('#tafelInfo').innerText());
 await p.fill('#tafelNr','815');await p.tap('.missionskarte [data-zu]');await p.tap('.duo summary');
 assert.equal(await p.inputValue('#messNr'),'815');await p.tap('#messPlatzA');assert.equal(await p.evaluate(()=>state.nummer),815);
 await p.evaluate(()=>{messStart(427);state.i=state.liste.findIndex(a=>!reicht(a.bekannt,a.ziel));messNeu()});
 await p.locator('[data-zahl]').first().tap();await shot('vergleich');
 const ende=await p.locator('.zahlen').evaluate(x=>x.getBoundingClientRect().bottom);console.log(width,ende);assert(ende<=height);
 assert(await p.evaluate(()=>[...document.querySelectorAll('.beide tbody tr')].every((tr,i)=>state.zeige.every((s,j)=>Number(tr.cells[j+1].textContent)===s[GROESSEN[i]]))&&document.querySelector('.beide .ziel th').textContent.includes('gesucht')));
 await p.close();
 }
 assert.deepEqual(err,[]);
}finally{await b.close()}
