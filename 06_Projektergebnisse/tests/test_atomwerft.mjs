// Atomwerft im neuen Aussehen. Claude, 26.12.2026. Aufruf: node 06_Projektergebnisse/tests/test_atomwerft.mjs
// Kurzfassung von test_atomwerft.py (ChatGPT) für Node. Simulierte Entscheidungen, kein Safari-Test.
import {createRequire} from 'node:module';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const app=new URL('../../07_Design/Mockups/Atomwerft.html',import.meta.url).href,b=await chromium.launch();
await Promise.all([[768,1024],[1180,820],[390,844]].map(async([width,height])=>{
 const p=await b.newPage({viewport:{width,height},hasTouch:true,reducedMotion:'reduce'}),e=(f,x)=>p.evaluate(f,x),fehler=[];p.setDefaultTimeout(8000);
 p.on('pageerror',x=>fehler.push(x.message));p.on('request',r=>/^http/.test(r.url())&&fehler.push(r.url()));
 await p.goto(app);assert.equal(await e(()=>POOL.length),136);
 const knopf=t=>p.getByRole('button',{name:t}).filter({visible:true}).first().click();
 const quiz=async()=>{if(await e(()=>mode)!=='quizPlay')return;await e(()=>{const q=currentQuiz;[...document.querySelectorAll('.ans button')].find(b=>b.querySelector('span').textContent===q[2][q[3]]).click()});await p.locator('#nx').click()};
 await p.locator('#a0').tap();await knopf('Ohne Zeitdruck');
 await e(()=>steer(state.options.findIndex(x=>x[0]!==state.missing||x[1]!==state.qty)));assert(await e(()=>state.wrong&&!state.done));
 for(let i=0;i<6;i++){assert.equal(await e(()=>state.i),i);await e(()=>steer(state.options.findIndex(x=>x[0]===state.missing&&x[1]===state.qty)));await knopf(i<5?/Nächster Flug/:/Auswertung/);await quiz()}
 assert(await e(()=>mode==='end'&&state.stars===5));assert.equal(await p.locator('.truhe').count(),1);
 await e(()=>dockStart(false));
 for(let i=0;i<8;i++){assert.equal(await e(()=>state.i),i);await e(()=>dockShell(shells(state.z).length));
  if(await e(()=>state.phase===3))await e(()=>{const z=state.predecessor?state.z-1:state.z-8;[...root.querySelectorAll('button[data-act]')].find(b=>b.textContent===sy[z]+' · Z = '+z).click()});
  assert(await e(()=>[...document.querySelectorAll('.pse button:not(:disabled)')].every(b=>b.getBoundingClientRect().width>=(innerWidth<600?30:44))));
  await e(()=>dockLand(shells(state.z).length,group(state.z)));await knopf(i<7?/^Weiter/:/Auswertung/);await quiz()}
 assert(await e(()=>mode==='end'&&state.stars===8));
 // Schalen direkt im Atom antippen: erst eine falsche, dann die richtige
 await e(()=>dockStart(false));
 for(const[ring,phase]of[[2,0],[0,1]]){await p.locator('.ringziel').nth(ring).scrollIntoViewIfNeeded();const k=await p.locator('.ringziel').nth(ring).evaluate(x=>{const m=x.getScreenCTM(),r=+x.getAttribute('r'),pt=new DOMPoint(95-r*.8,95+r*.6).matrixTransform(m);return[pt.x,pt.y]});await p.touchscreen.tap(...k);assert.equal(await e(()=>state.phase),phase,'Ring '+ring)}
 await e(()=>pairStart(true));
 for(let i=0;i<6;i++){await e(()=>{const a=range(12).find(i=>!state.paired.includes(i)),g=group(state.cards[a]),b=range(12).find(i=>i!==a&&group(state.cards[i])===g);flip(a);flip(b);tune(g)});await knopf(i<5?/Wechseln/:/Auswertung/);await quiz()}
 assert(await e(()=>mode==='end'&&state.paired.length===12));
 for(const f of['home()','flyStart(false)','dockStart(false)','pairStart(false)','uebRunde(0,true)']){await e(f);assert(await e(()=>document.documentElement.scrollWidth<=innerWidth+1),`${width} ${f}`)}
 assert.equal(await e(()=>{for(const q of POOL){ask(q,'Test','',()=>{});if(document.querySelectorAll('.ans button').length!==4||document.querySelectorAll('.hi .stufe').length!==3)return q[0]}return 'ok'}),'ok');
 assert.deepEqual(fehler,[]);console.log(width,height,'Flug, Dock, Paare, Truhe, 136 Fragen, keine Überbreite: OK')}));
await b.close();
