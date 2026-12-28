// R-54 · Claude · 28.12.2026 · node 06_Projektergebnisse/tests/test_r54.mjs
// Zweiter Quizversuch: keine Auflösung nach dem ersten Fehler, gezählt wird nur die erste Antwort.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const url=n=>new URL('../../07_Design/Mockups/'+n+'.html',import.meta.url).href;
const b=await chromium.launch(),SPIELE=['Atomwerft','Elementrennen','Kernradar','Modellstudio','Periodensystem','Schalendreher','Schatzkammer','Sternenschmiede'];
const pruefe=async(name,w,h)=>{
 const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true}),p=await c.newPage(),fehler=[];p.on('pageerror',e=>fehler.push(e.message));
 await p.goto(url(name));
 // Reihenfolge der Tipps: r = richtig, f = falsch. Erwartet: [Rückruf, Zahl der ersten Antworten]
 for(const [tipps,erst] of [['r',true],['fr',false],['ff',false]]){
  await p.evaluate(()=>{globalThis.r54={melden:[],fertig:[]};Nachweis.start();r54.alt=Nachweis.antwort;Nachweis.antwort=(...x)=>{r54.melden.push(x[1]);r54.alt(...x)};
   if(typeof currentQuiz!=='undefined')currentQuiz=POOL[0]; // die Atomwerft zeichnet nur mit gesetzter Frage
   frage(POOL[0],'Test',ok=>ok?'Mit Bonus':'Weiter',ok=>r54.fertig.push(ok))});
  for(const [i,t] of [...tipps].entries()){
   const k=await p.evaluate(t=>[...document.querySelectorAll('.ans button')].findIndex(x=>!x.disabled&&(x.querySelector('span').textContent===POOL[0][2][POOL[0][3]])===(t==='r')),t);
   await p.locator('.ans button').nth(k).tap();
   if(t==='f'&&i===0){
    assert.equal(await p.locator('#nx').count(),0,name+' Weiter zu früh');assert.equal(await p.locator('.ans .ok').count(),0,name+' Lösung verraten');
    assert.equal(await p.locator('.ans button:enabled').count(),3);assert(!(await p.locator('#fb').textContent()).includes('Richtig ist'));
    assert(!(await p.locator('#fb').textContent()).includes(await p.evaluate(()=>POOL[0][4])),name+' Erklärung zu früh');
    assert(await p.evaluate(()=>document.activeElement.matches('.ans')),name+' Fokus verloren');
    await p.keyboard.press('Tab');assert(await p.evaluate(()=>document.activeElement.matches('.ans button:enabled')),name+' Tastatur');
    const r=await p.locator('#fb .rueck').boundingBox();assert(r&&r.y<h,name+' Rückmeldung unter dem Rand');
   }}
  assert.equal(await p.locator('.ans button:enabled').count(),0);assert.equal(await p.locator('.ans .ok').count(),1);
  assert.equal(await p.locator('#nx').textContent(),erst?'Mit Bonus':'Weiter');
  assert.match(await p.locator('#fb').textContent(),{r:/✓ Richtig\./,fr:/✓ Jetzt stimmt es\./,ff:/Richtig ist [A-D]\./}[tipps]);
  assert.deepEqual(await p.evaluate(()=>r54.melden),[erst],name+' erste Antwort nicht genau einmal gemeldet');
  await p.evaluate(()=>{Nachweis.antwort=r54.alt;document.querySelector('#nx').click()});assert.deepEqual(await p.evaluate(()=>r54.fertig),[erst]);
 }
 // Edelstein-Übung: gleiche Regel, Merksatz öffnet sich beim ersten Fehler, Zählung nach erster Antwort
 await p.evaluate(()=>steinFrage(2,[POOL.find(q=>q[0]==='P-02a')]));
 const tipp=ok=>p.evaluate(ok=>{const q=POOL.find(q=>q[0]==='P-02a');[...document.querySelectorAll('.popup .ans button')].find(x=>!x.disabled&&(x.querySelector('span').textContent===q[2][q[3]])===ok).click()},ok);
 await tipp(false);assert.equal(await p.locator('.popup .ans .ok').count(),0);assert.equal(await p.locator('.popup .abruf').getAttribute('open'),'');assert.equal(await p.locator('.popup .fb button').count(),0);
 await tipp(true);await p.locator('.popup .fb button').tap();assert.match(await p.locator('.popup h2').last().textContent(),/^0 von 1 richtig/);
 assert.deepEqual(fehler,[],name);await c.close();
};
// Vier Seiten zugleich, hoch und quer
const auftraege=SPIELE.flatMap(n=>[[n,810,1080],[n,1080,810]]);
await Promise.all([0,1,2,3].map(async()=>{while(auftraege.length)await pruefe(...auftraege.shift())}));
await b.close();console.log('OK zweiter Versuch in',SPIELE.length,'Seiten, hoch und quer');
