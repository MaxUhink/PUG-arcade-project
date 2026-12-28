// Element-Detektiv: alle zehn Fälle samt Mehrfachfunden, Steckbriefen und Sonderhinweis. Claude, 27.12.2026.
// Aufruf: node 06_Projektergebnisse/tests/test_periodensystem.mjs, Bilder mit PUG_BILDER. Kein Safari- und kein Unterrichtstest.
import {createRequire} from 'node:module';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const app=new URL('../../07_Design/Mockups/Periodensystem.html',import.meta.url).href,b=await chromium.launch(),bilder=process.env.PUG_BILDER;
await Promise.all([[1180,820,false],[820,1106,false],[390,800,true]].map(async([width,height,leicht])=>{
 const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'}),fehler=[];p.setDefaultTimeout(6000);p.on('pageerror',e=>fehler.push(e.message));p.on('request',r=>/^http/.test(r.url())&&fehler.push(r.url()));
 const foto=n=>bilder&&p.screenshot({path:`${bilder}/ps-${width}-${n}.png`});
 await p.goto(app);if(leicht)await p.locator('.schalter').filter({visible:true}).first().click();await p.click('#b0');
 const feld=z=>p.locator(`#t [data-z="${z}"]`).click();
 for(let i=0;i<10;i++){
  const f=await p.evaluate(()=>({i:fall.i,n:fallZahl(FALL[fall.i]),serie:fall.serie||null,ok:FALL[fall.i].ok?EL.filter(FALL[fall.i].ok).map(e=>e.z):[],anders:Object.keys(FALL[fall.i].anders||{}).map(Number)}));
  assert.equal(f.i,i);if(f.serie)assert(new Set(f.serie).size===3&&!f.serie.includes(2));
  // Astat ist verwandt, zählt aber weder als Treffer noch als Fehler
  for(const z of f.anders){await feld(z);assert.deepEqual(await p.evaluate(()=>[fall.k,fall.patzer]),[0,false])}
  if(i===2){await feld(8);assert(await p.evaluate(()=>fall.patzer));await feld(8);assert(await p.locator('.glueh').count()>3)}
  for(let k=0;k<f.n;k++){await feld(f.serie?f.serie[k]:f.ok[k]);
   if(!f.serie&&k<f.n-1){await feld(f.ok[k]);assert.equal(await p.evaluate(()=>fall.k),k+1,'doppelter Tipp zählt nicht')}
   if(k===0&&f.n>1){assert.match(await p.locator('#fallfb').innerText(),f.serie?/Nächster Steckbrief/:/Noch 2/);await foto('fall'+(i+1))}}
  await p.locator('#fw').click();
  if(i===0){
   const q=await p.evaluate(()=>POOL.find(q=>q[1]===document.querySelector('#dc h2').textContent));
   assert(['P-01d','P-01e'].includes(q[0]));assert.equal(await p.locator('.ans button').count(),4);
  }
  if(await p.locator('.ans button').first().isVisible()){await p.locator('.ans button').first().click();if(!await p.locator('#nx').count())await p.locator('.ans button:enabled').first().click();await p.locator('#nx').click()}
 }
 assert.match(await p.locator('#dc').innerText(),/9 von 10 Fällen ohne Fehltipp/);assert.equal(await p.locator('.truhe').count(),1);await foto('ende');
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(fehler,[])}));
console.log('Element-Detektiv bestanden: zehn Fälle, drei Bildgrößen, beide Sprachfassungen');await b.close();
