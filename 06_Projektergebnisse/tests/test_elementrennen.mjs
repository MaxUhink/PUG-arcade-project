// Elementrennen, Version 6. Claude, 26.12.2026. Aufruf: node 06_Projektergebnisse/tests/test_elementrennen.mjs
// Simulierte Fahrweisen in beschleunigter Zeit, Bilder und Überlauf im Browser. Keine Unterrichtsergebnisse, kein Safari-Test.
import {createRequire} from 'node:module';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const app=new URL('../../07_Design/Mockups/Elementrennen.html',import.meta.url).href,b=await chromium.launch(),bilder=process.env.PUG_BILDER;
await Promise.all([[1180,820],[820,1106],[390,800]].map(async([width,height])=>{
 const p=await b.newPage({viewport:{width,height}}),fehler=[];p.setDefaultTimeout(8000);p.on('pageerror',e=>fehler.push(e.message));p.on('request',r=>/^http/.test(r.url())&&fehler.push(r.url()));
 const foto=n=>bilder&&p.screenshot({path:`${bilder}/er-${width}-${n}.png`});
 await p.goto(app);await p.locator('#go').click();
 // Karte nennt das Ziel, danach zeigt die Straße, was fehlt
 await p.getByText('Baue Helium!').filter({visible:true}).first().waitFor();await p.waitForTimeout(500);await foto('karte');await p.getByRole('button',{name:'Los!'}).click();
 assert.match(await p.locator('#ziel').innerText(),/Helium\s+noch\s+1\s+noch\s+2\s+noch\s+1/);await p.waitForTimeout(900);await foto('fahrt');
 assert(await p.evaluate(()=>{const z=$('ziel').getBoundingClientRect(),r=$('road').getBoundingClientRect();return z.left>=r.left&&z.right<=r.right&&document.documentElement.scrollWidth<=innerWidth}),'Zielanzeige ragt heraus');
 // Zu viel prallt ab, die Zahl bleibt
 assert.deepEqual(await p.evaluate(()=>{S.n=2;take('n');return[S.n,S.falsch]}),[2,1]);
 // Reihen liegen mindestens zwei Sekunden auseinander, ein Teilchen ist mindestens drei Sekunden zu sehen
 const abstand=await p.evaluate(()=>[REIHE/speed(),WEIT/speed()]);assert(abstand[0]>=2&&abstand[1]>=4,abstand.join());
 const fahre=(profi,art)=>p.evaluate(([profi,art])=>{document.querySelectorAll('.popup').forEach(x=>x.remove());start(profi);let blick=null,ziel=1,fragen=0,rest=0,n=0;const etappen=[];
  while(mode!=='end'&&S.t<1500){if(++n>2e5)throw Error('hängt in '+mode);
   if(mode==='pause'){etappen.push([S.i,Math.round(S.t)]);document.querySelector('.popup [data-zu]').click();continue}
   if(mode==='quiz'){fragen++;const q=POOL.find(q=>q[1]===document.querySelector('#dc h2').textContent);[...document.querySelectorAll('.ans button')].find(b=>b.querySelector('span').textContent===q[2][q[3]]).click();$('nx').click();continue}
   const o=ORD[S.i],need={p:o[0]-S.p,n:o[1]-S.n,e:o[0]-S.e},z=Math.min(...S.items.filter(x=>x.z>0).map(x=>x.z)),reihe=S.items.filter(x=>x.z===z);
   // „kind“ entscheidet erst 1,3 Sekunden vorher und irrt sich bei jeder fünften Reihe
   if(reihe.length&&reihe[0]!==blick&&(art==='gut'||z<speed()*1.3)){blick=reihe[0];const gut=reihe.find(x=>x.k[0]==='-'?need[x.k[1]]<0:need[x.k]>0),irrt=art==='blind'||art==='kind'&&Math.random()<.2;ziel=irrt?Math.floor(Math.random()*3):gut?gut.l:[0,1,2].find(l=>!reihe.some(x=>x.l===l))}
   if(S.lane!==ziel&&(rest-=1/60)<=0){S.lane+=Math.sign(ziel-S.lane);rest=.25}
   step(1/60)}
  return{zeit:Math.round(S.t),i:S.i,falsch:S.falsch,fragen,etappen:etappen.map(x=>x[1]).join(' ')}},[profi,art]);
 for(const[profi,art,max]of[[false,'gut',300],[false,'kind',480],[true,'gut',300]]){const e=await fahre(profi,art);console.log(width,profi?'Profi':'Etappen',art,JSON.stringify(e));assert.equal(e.i,9);assert.equal(e.fragen,4);assert(e.zeit<max)}
 if(width===1180)console.log('Etappen blind',JSON.stringify(await fahre(false,'blind')));
 assert.equal(await p.locator('.truhe').count(),1);await foto('ende');
 // Bilder: spätere Etappe, Zielbogen, Profi
 await p.evaluate(()=>{start();document.querySelector('.popup [data-zu]').click();S.p=6;S.n=6;S.e=6;S.i=3;ui();karte()});await p.waitForTimeout(500);await foto('karte4');await p.getByRole('button',{name:'Los!'}).click();await p.waitForTimeout(700);await foto('fahrt4');
 await p.evaluate(()=>{S.p=7;S.n=7;S.e=6;take('e')});await p.waitForTimeout(900);await foto('bogen');
 await p.evaluate(()=>{start(true);document.querySelector('.popup [data-zu]').click();S.p=10;S.n=10;S.e=10;S.i=6;ui();karte()});await p.waitForTimeout(500);await foto('profikarte');await p.getByRole('button',{name:'Los!'}).click();await p.waitForTimeout(700);await foto('profi');
 assert.deepEqual(fehler,[])}));
console.log('Elementrennen bestanden');await b.close();
