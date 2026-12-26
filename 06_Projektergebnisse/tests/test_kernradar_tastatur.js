// Kernradar ohne Finger und Maus, Claude, 26.12.2026. Aufruf: node 06_Projektergebnisse/tests/test_kernradar_tastatur.js
// Benötigt Node mit Playwright und Chromium. Spielt alle acht Aufgaben nur mit Tasten. Kein Test mit Screenreader oder Safari.
const {chromium}=require('playwright'),path=require('path'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1180,height:820},reducedMotion:'reduce'}),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../../07_Design/Mockups/Kernradar.html'));
const k=async(t,n=1)=>{for(let i=0;i<n;i++)await p.keyboard.press(t)};
// Mit Tab zum gewünschten Knopf, wie ohne Maus
const zu=async sel=>{for(let i=0;i<60;i++){if(await p.evaluate(s=>document.activeElement.matches(s),sel))return k('Enter');await k('Tab')}throw Error('Mit Tab nicht erreichbar: '+sel)};
const imFeld=()=>p.evaluate(()=>document.activeElement.id==='cv');
await zu('#b1');
for(let i=0;i<250;i++){await p.waitForTimeout(80);const m=await p.evaluate(()=>({mode,art:A?.art,offen:A?.offen,rest:A?.rest,n:A?.n}));if(m.mode==='ende')break;
 if(m.mode==='quiz'){const n=await p.evaluate(()=>{const q=POOL.find(q=>q[1]===document.querySelector('#dc h2').textContent);return[...document.querySelectorAll('.ans button')].findIndex(x=>x.querySelector('span').textContent===q[2][q[3]])});await zu(`.ans button:nth-child(${n+1})`);await zu('#nx');continue}
 if(m.mode==='pause'){if(await p.isVisible('#go')){await zu('#go');continue}if(await p.isVisible('#nx')){await zu('#nx');continue}
  if(await p.isVisible('.zu')){const o=await p.evaluate(()=>A.ord);for(let l=0;l<3;l++)await zu(`.zu button[data-p="${l}"][data-i="${o[l]}"]`);await zu('#pr');continue}
  if(m.art==='finale'){await zu('.karten button:nth-child(1)');await zu('.karten button:nth-child(2)');await zu('#pr');continue}
  await zu(`.karten button[data-m="${await p.evaluate(()=>A.m)}"]`);continue}
 if(m.mode==='finale'){await p.waitForFunction(()=>!ok.disabled,null,{timeout:20000});await zu('#ok');continue}
 if(m.mode!=='run')continue;
 if(m.offen){await zu('#ok');continue}
 if(m.art==='ladung')for(const x of[0,1,2]){await zu(`#proben button[data-i="${x}"]`);await zu('#cv');await k('ArrowUp',2);await k(' ');await p.waitForFunction(()=>!A.flug);}
 if(!await imFeld())await p.evaluate(()=>0),await (async()=>{for(let i=0;i<30&&!await imFeld();i++)await k('Tab')})();
 assert(await imFeld(),'Feld nicht erreichbar');
 if(m.art==='modell'){if(!await p.evaluate(()=>A.shots.length)){await k('ArrowUp',3);await k(' ');await p.waitForFunction(()=>!A.flug)}assert(await p.evaluate(()=>A.shots.length>0),JSON.stringify(await p.evaluate(()=>[mode,S.i,A.rest,A.offen,document.activeElement.id,ziel,$('msg').textContent])));await zu('#ok');continue}
 if(m.art==='ladung'){assert(await p.evaluate(()=>[0,1,2].every(x=>A.shots.some(s=>s.probe===x))));await zu('#ok');continue}
 // Kern: zielen von beiden Seiten, dann Markierungen auf den Ort schieben
 const ruht=()=>p.waitForFunction(()=>!A.flug);await k('ArrowDown',4);await k(' ');await ruht();await k('Shift+ArrowRight');await k('ArrowLeft',2);await k(' ');await ruht();const w=await p.locator('#liste li').allTextContents();assert(w.length===2&&/Start links bei A\d+/.test(w[0])&&/Start unten bei [A-J]10/.test(w[1])&&w.every(t=>/Ende/.test(t)),w.join());
 for(let x=0;x<m.n;x++){await k('m');assert(await p.evaluate(()=>!!setzt));const z=await p.evaluate(x=>A.kerne[x],x);await k(z.x>.5?'ArrowRight':'ArrowLeft',Math.round(Math.abs(z.x-.5)/.02));await k(z.y>.5?'ArrowDown':'ArrowUp',Math.round(Math.abs(z.y-.5)/.02));await k(' ')}
 await zu('#ok')}
assert.deepEqual(err,[]);const e=await p.evaluate(()=>[mode,S.erst,S.punkte]);assert.equal(e[0],'ende');assert.equal(e[1],8,JSON.stringify(e));console.log('Tastaturtest bestanden, 8 von 8 Aufgaben,',e[2],'Punkte');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
