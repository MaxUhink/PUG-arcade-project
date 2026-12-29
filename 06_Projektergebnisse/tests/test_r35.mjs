// R-35 · ChatGPT · 27.12.2026 · node 06_Projektergebnisse/tests/test_r35.mjs
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createRequire} from 'node:module';
const L=createRequire(import.meta.url)('../../07_Design/Mockups/LaborExpedition/labor-regeln.js');
const url=n=>new URL('../../07_Design/Mockups/'+n+'.html',import.meta.url).href;
for(const size of [2,3]){
 const faelle=new Set();
 for(let code=100;code<1000;code++){
  const team=Array.from({length:size},(_,i)=>L.teamfall(code,size,i));
  assert.equal(new Set(team.map(t=>t.unknown)).size,1);faelle.add(team[0].unknown);
  for(const k of L.RUNS)assert.equal(team.filter(t=>L.eigenerVersuch(t,k)).length,['x','leer'].includes(k)?size:1);
 }
 assert.equal(faelle.size,3)
}
assert.throws(()=>L.teamfall('9',3,2));assert.throws(()=>L.teamfall('100',2,2));
const browser=await chromium.launch(),errors=[];
const load=async(name,width=1024)=>{
 const p=await browser.newPage({viewport:{width,height:width===768?1024:768},hasTouch:true,reducedMotion:'reduce'});p.setDefaultTimeout(5000);
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
 await p.goto(url(name)+(name==='Labor-Expedition'?'#probe-x':''));return p
};
try{
 for(const width of [390,768,1024]){
  const dock=await load('Atomwerft',width);
  await dock.tap('.mehr summary');await dock.tap('#freies-dock');await dock.tap('#anders');
  assert.match(await dock.innerText('.frei'),/Vorhersage passt/);
  if(width===1024)assert(await dock.evaluate(()=>document.querySelector('#gleich').getBoundingClientRect().bottom<=innerHeight));
  await dock.tap('#anders');assert.match(await dock.innerText('.frei'),/Schau noch einmal/);
  for(let z=1;z<=18;z++){
   await dock.selectOption('#bauzahl',String(z));const atom=dock.locator('.vergleich:last-child');
   assert.equal(await atom.locator('svg circle[fill="#00809A"]').count(),z<=2?z:z<=10?z-2:z-10);
   assert.match(await atom.innerText(),new RegExp(z+' p⁺ .* '+z+' e⁻'));
   if(z===2)assert.match(await atom.innerText(),/Hauptgruppe VIII/);
   assert(await dock.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  }
  await dock.close()
 }
 const p=await load('Schatzkammer');
 await p.evaluate(()=>steinFrage(19));
 assert.equal(await p.locator('.abruf').getAttribute('open'),null);
 await p.evaluate(()=>{const q=POOL.find(q=>q[1]===document.querySelector('.quiz h2').textContent);[...document.querySelectorAll('.quiz .ans button')].find(x=>x.querySelector('span').textContent!==q[2][q[3]]).click()});
 assert.equal(await p.locator('.abruf').getAttribute('open'),'');
 assert.equal(await p.locator('.ans .ok').count(),0);await p.locator('.ans button:enabled').first().click();
 assert.match(await p.locator('.ans .ok').textContent(),/✓/);assert.match(await p.locator('.ans .no').first().textContent(),/✗/);
 await p.close();
 const pages=await Promise.all([1024,768,1024].map(w=>load('Labor-Expedition',w)));
 const befunde={};const tap=(p,s)=>p.locator(s).first().tap();
 const go=(p,k)=>tap(p,'[data-go="'+k+'"]');
 const run=(p,k)=>tap(p,'[data-run="'+k+'"]');
 async function record(p,t){await p.fill('#observation',t);await tap(p,'#record')}
 for(const [role,p] of pages.entries()){
  await tap(p,'.crew summary');await p.fill('#fallnr','427');await p.selectOption('#teamwahl','3'+role);await tap(p,'#teamlos');
  assert.match(await p.innerText('#mission'),new RegExp('427.*'+'ABC'[role]));
  await p.fill('#frage','Welche Referenz passt zu X?');await tap(p,'[data-chip=metall]');await p.selectOption('#variable','probe');await tap(p,'#plan-save');
  assert(await p.locator('#hypothese').count(),'Unvollständige Hypothese blockieren');
  await p.fill('#hypothese','Wenn X Lithiumchlorid ist, müsste die Farbe zur Lithiumprobe passen.');
  assert.equal(await p.evaluate(()=>Ton.musikmodus),'still');
  await tap(p,'#plan-save');await go(p,'sicherheit');await tap(p,'[data-take=brille]');await tap(p,'#equip');
  await go(p,'material');for(const k of ['brenner','halter','unterlage'])await tap(p,'[data-take='+k+']');
  await go(p,'proben');const ref=['li','na','k'][role];assert.equal(await p.locator('[data-take]').count(),3);
  for(const k of [ref,'leer','x'])await tap(p,'[data-take='+k+']');
  await go(p,'bank');
  for(const [k,s] of Object.entries({brenner:'waerme',halter:'probe',unterlage:'platz',x:'referenzen'})){
   await tap(p,'[data-select='+k+']');await tap(p,'[data-slot='+s+']')
  }
  await tap(p,'#ready');
  for(const k of ['leer',ref,'x']){
   await run(p,k);await tap(p,'#perception');const t=await p.innerText('#perception-text');if(befunde[k])assert.equal(t,befunde[k]);befunde[k]=t;await record(p,t)
  }
  assert.equal(await p.evaluate(()=>Ton.musikmodus),'normal')
 }
 const refs=['li','na','k'],ok=refs.find(k=>befunde[k]===befunde.x);
 assert(ok);for(const [role,p] of pages.entries()){
  for(const k of refs.filter((_,i)=>role!==i)){
   await run(p,k);assert.equal(await p.locator('.flame').count(),0);
   assert.equal(await p.locator('#perception').count(),0);await tap(p,'#later');await run(p,k);await record(p,befunde[k])
  }
  await go(p,'protokoll');await p.fill('#grund','Die Farben sind vergleichbar.');await p.selectOption('#hypstatus','offen');
  await p.evaluate(()=>{const orig=Ton.eff;window.calls=[];Ton.eff=(n,...x)=>{calls.push(n);orig(n,...x)}});
  for(let i=0;i<(role===2?2:1);i++){await p.selectOption('#result',role===2?refs.find(k=>k!==ok):ok);await tap(p,'#conclude')}
  assert((await p.evaluate(()=>calls)).includes(role===2?'falsch':'richtig'));
  if(role===2)assert(!(await p.evaluate(()=>calls)).includes('richtig'));
  await p.waitForFunction(()=>Ton.musikmodus==='leise');
  for(const [i,q] of L.QUESTIONS.entries()){
    if(i===0){
      await tap(p,'[data-ans="'+((q.correct+1)%4)+'"]');
      assert.equal(await p.locator('#quiz-retry').count(),1);
      assert.equal(await p.locator('.quiz-button:enabled').count(),3);
    }
    await tap(p,'[data-ans="'+q.correct+'"]');
    await tap(p,'#quiz-next');
  }
  await tap(p,'#show-protocol');const report=await p.innerText('.lab-protocol');
  assert.equal((report.match(/Teamangabe/g)||[]).length,2);
  assert.equal((report.match(/Flammenfärbung simuliert/g)||[]).length,3);
  assert.match(report,/Fall 427/);assert.equal(await p.evaluate(()=>localStorage.length),0);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 }
 assert.deepEqual(errors,[]);console.log('OK · 900 Nummern für je 2 und 3 Rollen · Dreierfall komplett · Quelle, Fehlsignal, Musikpause, Schatzhilfe, Speicher und Netz');
}finally{await browser.close()}
