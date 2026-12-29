// Atomwerft im neuen Aussehen. Claude, 26.12.2026. Aufruf: node 06_Projektergebnisse/tests/test_atomwerft.mjs
// Kurzfassung von test_atomwerft.py (ChatGPT) für Node. Simulierte Entscheidungen, kein Safari-Test.
import {createRequire} from 'node:module';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const app=new URL('../../07_Design/Mockups/Atomwerft.html',import.meta.url).href,b=await chromium.launch();
await Promise.all([[768,1024],[1180,820],[390,844]].map(async([width,height])=>{
 const p=await b.newPage({viewport:{width,height},hasTouch:true,reducedMotion:'reduce'}),e=(f,x)=>p.evaluate(f,x),fehler=[];p.setDefaultTimeout(8000);
 p.on('pageerror',x=>fehler.push(x.message));p.on('request',r=>/^http/.test(r.url())&&fehler.push(r.url()));
 await p.goto(app);assert.equal(await e(()=>POOL.length),136);
 const quiz=async()=>{if(await e(()=>mode)!=='quizPlay')return;await e(()=>{const q=currentQuiz;[...document.querySelectorAll('.ans button')].find(b=>b.querySelector('span').textContent===q[2][q[3]]).click()});await p.locator('#nx').click()};
 await p.locator('#a0').tap();assert.equal(await e(()=>mode),'messMenu');await p.locator('#messSolo').tap();
 for(let i=0;i<9;i++){assert.equal(await e(()=>state.i),i);
  await e(()=>{const a=state.liste[state.i];if(!reicht([...state.an],a.ziel))messAnzeige([...GROESSEN].find(x=>x!==a.ziel&&reicht([...state.an,x],a.ziel)));messWahl(a.atom[a.ziel])});await p.locator('#messWeiter').tap();await quiz()}
 assert(await e(()=>mode==='end'&&state.strom===27));assert.equal(await p.locator('.truhe').count(),1);
 for(const f of['home()','messMenu()','messStart(427)','freiesDock()','uebRunde(0,true)']){await e(f);assert(await e(()=>document.documentElement.scrollWidth<=innerWidth+1),`${width} ${f}`)}
 assert.equal(await e(()=>{for(const q of POOL){ask(q,'Test','',()=>{});if(document.querySelectorAll('.ans button').length!==4||document.querySelectorAll('.hi .stufe').length!==3)return q[0]}return 'ok'}),'ok');
 assert.deepEqual(fehler,[]);console.log(width,height,'Messgerät, Truhe, 136 Fragen, keine Überbreite: OK')}));
await b.close();
