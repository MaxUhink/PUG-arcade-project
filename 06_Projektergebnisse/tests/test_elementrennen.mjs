// Elementrennen, Version 7 mit Teilchenwaage und Rätsel-Rennen. Claude, 27.12.2026. Aufruf: node 06_Projektergebnisse/tests/test_elementrennen.mjs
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
 const fahre=(modus,art)=>p.evaluate(([modus,art])=>{document.querySelectorAll('.popup').forEach(x=>x.remove());const profi=modus==='Profi';start(profi,modus==='Rätsel');let blick=null,ziel=1,fragen=0,rest=0,n=0;const etappen=[];
  while(mode!=='end'&&S.t<1500){if(++n>2e5)throw Error('hängt in '+mode);
   if(mode==='pause'){etappen.push([S.i,Math.round(S.t)]);document.querySelector('.popup [data-zu]').click();continue}
   if(mode==='quiz'){fragen++;const q=POOL.find(q=>q[1]===document.querySelector('#dc h2').textContent);[...document.querySelectorAll('.ans button')].find(b=>b.querySelector('span').textContent===q[2][q[3]]).click();$('nx').click();continue}
   const o=ORD[S.i],need={p:o[0]-S.p,n:o[1]-S.n,e:o[0]-S.e},z=Math.min(...S.items.filter(x=>x.z>0).map(x=>x.z)),reihe=S.items.filter(x=>x.z===z);
   // „kind“ entscheidet erst 1,3 Sekunden vorher und irrt sich bei jeder fünften Reihe
   if(reihe.length&&reihe[0]!==blick&&(art==='gut'||z<speed()*1.3)){blick=reihe[0];const gut=reihe.find(x=>x.k[0]==='-'?need[x.k[1]]<0:need[x.k]>0),irrt=art==='blind'||art==='kind'&&Math.random()<.2;ziel=irrt?Math.floor(Math.random()*3):gut?gut.l:[0,1,2].find(l=>!reihe.some(x=>x.l===l))}
   if(S.lane!==ziel&&(rest-=1/60)<=0){S.lane+=Math.sign(ziel-S.lane);rest=.25}
   step(1/60)}
  return{zeit:Math.round(S.t),i:S.i,falsch:S.falsch,fragen,etappen:etappen.map(x=>x[1]).join(' ')}},[modus,art]);
 for(const[modus,art,max]of[['Etappen','gut',300],['Etappen','kind',480],['Rätsel','gut',300],['Rätsel','kind',600],['Profi','gut',300]]){const e=await fahre(modus,art);console.log(width,modus,art,JSON.stringify(e));assert.equal(e.i,9);assert.equal(e.fragen,4);assert(e.zeit<max)}
 if(width===1180)console.log('Etappen blind',JSON.stringify(await fahre('Etappen','blind')));
 assert.equal(await p.locator('.truhe').count(),1);await foto('ende');
 // R-62: Mit Zielanzeige fragt jeder Stopp nur Eingeführtes, auch beim zweiten Versuch. Rätsel und Profi behalten die breite Auswahl.
 if(width===1180){const stopp=await p.evaluate(()=>{const r=[[],[],[],[]],zweit=[],weit=new Set(),alt=frage;let gezogen;frage=q=>{gezogen=q[0]};
   try{for(let k=0;k<4;k++)for(let i=0;i<600;i++){S=fresh();S.i=2*k+2;S.qN=k;if(i%2)localStorage.removeItem('elementrennen.ziele');boxenstopp();r[k].push(gezogen);
     if(k<3){const z=+gezogen.slice(2,4),erst=gezogen;S.offen=[z];S.i+=2;boxenstopp();zweit.push([k+1,erst,gezogen])}
     S=fresh();S.raetsel=true;S.i=2;boxenstopp();weit.add(gezogen)}}finally{frage=alt}
   return{r:r.map(x=>[...new Set(x)]),zweit,weit:[...weit],neu:NEU,ids:POOL.map(q=>q[0])}});
  stopp.r.forEach((x,k)=>{assert(x.every(id=>stopp.neu[k].includes(id)),'Stopp '+(k+1));assert.equal(x.length,stopp.neu[k].length,'jede Frage erreichbar, Stopp '+(k+1))});
  assert(stopp.neu.flat().every(id=>stopp.ids.includes(id)));assert.equal(new Set(stopp.neu.flat()).size,stopp.neu.flat().length);
  assert(!stopp.neu[0].includes('P-19b')&&stopp.neu[2].includes('P-19b')&&stopp.weit.includes('P-19b'));
  for(const[k,erst,noch]of stopp.zweit){assert.notEqual(erst,noch);assert.equal(erst.slice(0,4),noch.slice(0,4));assert(stopp.neu.slice(0,k+1).flat().includes(noch),noch)}
  console.log('Boxenstopps: '+stopp.neu.map(x=>x.length).join(' + ')+' Fragen nach vermitteltem Wissen')}
 // Bilder: spätere Etappe, Zielbogen, Profi
 await p.evaluate(()=>{start();document.querySelector('.popup [data-zu]').click();S.p=6;S.n=6;S.e=6;S.i=3;ui();karte()});await p.waitForTimeout(500);await foto('karte4');await p.getByRole('button',{name:'Los!'}).click();await p.waitForTimeout(700);await foto('fahrt4');
 await p.evaluate(()=>{S.p=7;S.n=7;S.e=6;take('e')});await p.waitForTimeout(900);await foto('bogen');
 await p.evaluate(()=>{start(true);document.querySelector('.popup [data-zu]').click();S.p=10;S.n=10;S.e=10;S.i=6;ui();karte()});await p.waitForTimeout(500);await foto('profikarte');await p.getByRole('button',{name:'Los!'}).click();await p.waitForTimeout(700);await foto('profi');
 // Teilchenwaage vor der zweiten Etappe: nur die richtige Menge bringt sie ins Gleichgewicht
 await p.evaluate(()=>{document.querySelectorAll('.popup').forEach(x=>x.remove());start();document.querySelector('.popup [data-zu]').click();S.p=S.n=S.e=2;S.i=1;ui();karte()});
 await p.getByRole('button',{name:'Neutron auflegen'}).click();await p.waitForTimeout(1000);await foto('waage1');await p.getByRole('button',{name:'200 Elektronen'}).click();assert.match(await p.locator('#wt').innerText(),/zu leicht/);
 await p.getByRole('button',{name:'1800 Elektronen'}).click();await p.waitForTimeout(1200);assert.match(await p.locator('#wt').innerText(),/1836/);await foto('waage2');
 await p.getByRole('button',{name:'Weiter',exact:true}).click();await p.getByText('Baue Lithium!').filter({visible:true}).first().waitFor();
 // Rätsel-Rennen: Die fehlende Zahl steht nirgends, zu viel zählt als Fehlgriff und lässt sich zurückgeben
 await p.evaluate(()=>{document.querySelectorAll('.popup').forEach(x=>x.remove());start(false,true)});await p.waitForTimeout(400);await foto('raetselkarte');
 assert.match(await p.locator('.brauch').innerText(),/2\s+Protonen\s+2\s+Neutronen\s+\?/);await p.getByRole('button',{name:'Los!'}).click();await p.waitForTimeout(600);await foto('raetsel');assert.match(await p.locator('#ziel').innerText(),/du hast 1\s+\?/);
 assert.deepEqual(await p.evaluate(()=>{take('e');take('e');return[S.e,S.falsch]}),[3,1]);
 await p.evaluate(()=>{S.p=7;S.n=7;S.e=7;S.i=4;ui();karte()});await p.waitForTimeout(500);await foto('geheim');assert.doesNotMatch(await p.locator('#ziel').innerText()+await p.locator('#order').innerText()+await p.locator('.popup').innerText(),/Sauerstoff|8 Protonen/);
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.deepEqual(fehler,[])}));
console.log('Elementrennen bestanden');await b.close();
