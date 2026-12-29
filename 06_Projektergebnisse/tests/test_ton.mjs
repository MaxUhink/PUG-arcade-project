// R-34 · Claude · 27.12.2026 · node 06_Projektergebnisse/tests/test_ton.mjs
// Misst Stücke und Geräusche und prüft Tonknopf, Ereignisse und Zurücktreten der Musik in allen neun Spielen.
// Gemessen wird nur, ob es technisch stimmt. Ob es schön klingt, muss ein Mensch hören.
import {createRequire} from 'node:module';import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {pathToFileURL} from 'node:url';
const {chromium}=createRequire(import.meta.url)('playwright'),M=path.resolve('07_Design/Mockups');
const b=await chromium.launch();
async function klang(teil){const p=await b.newPage();await p.setContent('<!doctype html><body></body>');await p.addScriptTag({content:fs.readFileSync(M+'/gemeinsam/ton.js','utf8')+';globalThis.Ton=Ton'});
 return p.evaluate(async teil=>{
  // Spitze und mittlerer Pegel oberhalb von 280 Hz, denn tiefer spielt ein iPad-Lautsprecher kaum
  const mess=async(...x)=>{const a=await Ton.rechnen(...x);let spitze=0,kaputt=0,summe=0,n=0;for(const k of[0,1]){const d=a.getChannelData(k),al=1/(1+2*Math.PI*280/44100);let y=0,v=0;for(const w of d){if(w!==w)kaputt++;const q=Math.abs(w);if(q>spitze)spitze=q;y=al*(y+w-v);v=w;summe+=y*y;n++}}const db=x=>20*Math.log10(x+1e-9);return{spitze:db(spitze),pegel:db(Math.sqrt(summe/n)),kaputt}};
  const aus={};if(teil)for(const n of teil){const S=Ton.STUECK[n],L=S.akk.length;for(const lauf of S.teile.keys())aus[n+' '+S.teile[lauf]]=await mess(n,S.beat*60/S.bpm*4,undefined,undefined,lauf*L)}
  else for(const g of 'tipp wisch auf start richtig gut falsch halt treffer proton neutron elektron minus ziel jubel truhe stein schuss strahl ablenkung marke schale zeitlupe turbo flug karte paar legen klick hebel bereit zuend alarm gong da blubb flamme schritte stempel strom ende'.split(' '))aus[g]=await mess('Lobby',2,g,3);return aus},teil)}
const teile=[['Elementrennen','Schalendreher','Kernradar','Labor'],['Atomwerft','Modellstudio','Sternenschmiede'],['Periodensystem','Schatzkammer','Lobby']];
const [a,c,d,e]=await Promise.all([...teile.map(klang),klang(null)]),musik={...a,...c,...d};
for(const [n,x] of [...Object.entries(musik),...Object.entries(e)]){assert.equal(x.kaputt,0,n);assert(x.spitze<-3,`${n} übersteuert fast: ${x.spitze}`);assert(x.spitze>-45,`${n} ist stumm`)}
const jeStueck={};for(const n in musik)(jeStueck[n.split(' ')[0]]||=[]).push(musik[n].pegel);
const laut=Object.entries(jeStueck).map(([n,l])=>[n,Math.max(...l)]);assert.equal(laut.length,10);
const spanne=Math.max(...laut.map(x=>x[1]))-Math.min(...laut.map(x=>x[1]));assert(spanne<6,'Stücke sind unterschiedlich laut: '+laut);
console.log(laut.map(([n,x])=>n+' '+x.toFixed(1)).join(' · '));console.log('Klang: 10 Stücke, '+Object.keys(e).length+' Geräusche, Unterschied der Stücke '+spanne.toFixed(1)+' dB');

// Jedes Spiel: start, Handlungen im Spiel und die Geräusche, die dabei klingen müssen
const SPIELE={
 Elementrennen:{start:'#go',weiter:'.popup [data-zu]',tu:async p=>{await p.evaluate(()=>take('p'));await p.evaluate(()=>take('n'));await p.click('#L')},soll:['start','proton','neutron','wisch']},
 Schalendreher:{start:'#b1',tu:async p=>{await p.evaluate(()=>{mode='run';schiessen()});await p.waitForTimeout(1200);await p.evaluate(()=>{mode='run';neueSchale()})},soll:['start','schuss']},
 Kernradar:{start:'#b1',weiter:'#dc .big',tu:async p=>{await p.evaluate(()=>schuss('l',.2));
   // Der Ton erklingt bei der Landung. Die Flugzeit hängt von den tatsächlich gerenderten Bildern ab.
   await p.waitForFunction(()=>A?.flug===null,null,{timeout:20000})},soll:['start','strahl','ablenkung']},
 Atomwerft:{start:'#a0',tu:async p=>{await p.evaluate(()=>messStart(427));await p.evaluate(()=>{const a=state.liste[0];messWahl(a.zahlen.find(x=>x!==a.atom[a.ziel]));messWahl(a.atom[a.ziel])})},soll:['start','falsch','flug']},
 Modellstudio:{start:'#b0',tu:async p=>{await p.click('[data-v] >> nth=0');await p.click('#los')},soll:['karte','strom']},
 Sternenschmiede:{start:'#b1',tu:async p=>{await p.click('[data-p=kern] [data-d="1"]')},soll:['start','hebel']},
 Periodensystem:{start:'#b0',tu:async p=>{await p.click('#t [data-z="9"]');await p.waitForTimeout(200);await p.click('#t [data-z="7"]')},soll:['start','falsch','richtig']},
 Schatzkammer:{start:'[data-regeln]',tu:async p=>{await p.click('[data-zu]')},soll:['auf']},
 'Labor-Expedition':{start:'#start',tu:async()=>{},soll:['start'],stueck:'Labor'}};
await Promise.all(Object.entries(SPIELE).map(async([n,s])=>{const k=await b.newContext({viewport:{width:1024,height:768},hasTouch:true}),p=await k.newPage(),netz=[];p.setDefaultTimeout(9000);p.on('pageerror',x=>assert.fail(n+': '+x.message));p.on('request',r=>/^(file|data|blob):/.test(r.url())||netz.push(r.url()));
 const auf=async()=>{await p.goto(pathToFileURL(M+'/'+n+'.html').href+(n==='Labor-Expedition'?'#probe-x':''));await p.evaluate(()=>{const o=Ton.eff;globalThis.GEHOERT=[];Ton.eff=(x,w)=>{const v=Ton.gespielt;o(x,w);if(Ton.gespielt>v)GEHOERT.push(x)}})};
 try{await auf();// Der Knopf der Startseite liegt über dem Knopf des Spielfelds
  const oben='#dlg:not([hidden]) .tonknopf:visible, .lab-controls .tonknopf',knopf=p.locator(oben).first(),stufe=()=>p.evaluate(()=>Ton.stufe);
  assert.equal(await p.evaluate(()=>Ton.zustand),'noch keiner','Ton darf nicht vor der ersten Berührung beginnen');
  const m=await knopf.boundingBox();assert(m.width>=44&&m.height>=44);assert.equal(await stufe(),2);
  await knopf.tap();assert.equal(await stufe(),1);assert.match(await knopf.getAttribute('aria-label'),/Nur Geräusche/);await knopf.tap();assert.equal(await stufe(),0);
  if(n!=='Labor-Expedition'){await auf();assert.equal(await stufe(),0,'Wahl bleibt gespeichert')}else assert.equal(await p.evaluate(()=>localStorage.length),0);
  await p.locator(oben).first().tap();assert.equal(await stufe(),2);await p.waitForFunction(()=>Ton.zustand==='running');
  await p.click(s.start);if(s.weiter)await p.click(s.weiter);await p.waitForTimeout(150);await s.tu(p);await p.waitForTimeout(400);
  const g=await p.evaluate(()=>GEHOERT);for(const x of s.soll)assert(g.includes(x),`${n}: ${x} fehlt in ${g}`);
  assert.equal(await p.evaluate(()=>Ton.stueck),s.stueck||n);if(n!=='Schatzkammer')assert(await p.locator('.tonknopf:visible').count()>=1,'Tonknopf auch im Spiel');
  await p.evaluate(()=>Ton.begrenzen(0));assert.equal(await stufe(),0);assert.deepEqual(netz,[]);
  console.log(n+': '+[...new Set(g)].join(', '))}catch(x){x.message=n+': '+x.message;throw x}finally{await k.close()}}));
await b.close();console.log('PASS: Ton in allen neun Spielen');
