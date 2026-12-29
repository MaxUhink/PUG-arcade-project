// R-64 · Entscheidungen von Max vom 29.12.2026: Schlüsselaufgabe vor der Truhe, drei Atomwerft-Teile entfernt, „Probe X“ ruht, Impressum.
import {chromium} from 'playwright';import assert from 'node:assert/strict';
import {mitschneiden,beantworten} from './schluessel.mjs';
const url=n=>new URL(`../../07_Design/Mockups/${n}.html`,import.meta.url).href,b=await chromium.launch(),fehler=[],bild=process.env.PUG_BILDER;
const neu=async(name,width,height,hash='')=>{const p=await b.newPage({viewport:{width,height},hasTouch:true,reducedMotion:'reduce'});p.setDefaultTimeout(8000);p.on('pageerror',e=>fehler.push(name+' '+e.message));await p.goto(url(name)+hash);return p};
const ADRESSE='max.uhink@peter-ustinov-gesamtschule-monheim.de';
const passt=async(p,wo)=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('.schluessel button,.schluessel input,.schluessel select')].every(x=>{const r=x.getBoundingClientRect();return r.height>=44&&r.left>=0&&r.right<=innerWidth})),wo+' passt nicht');
try{
 const SPIELE=['Atomwerft','Elementrennen','Kernradar','Modellstudio','Periodensystem','Schalendreher','Sternenschmiede'];
 await Promise.all(SPIELE.map(async name=>{
  for(const [w,h] of [[1080,810],[810,1080]]){
   const p=await neu(name,w,h);await mitschneiden(p);
   await p.evaluate(()=>popup('<div>'+schatzKiste()+'</div>').id='probe');
   const truhe=p.locator('#probe .truhe');
   await truhe.click();await p.locator('.schluessel').waitFor();await passt(p,name+' '+w);
   if(bild)await p.screenshot({path:`${bild}/r64-${name}-${w}.png`});
   // Später: keine Edelsteine, die Truhe bleibt zu
   await p.locator('.schluessel').getByRole('button',{name:'Später'}).click();assert.equal(await p.evaluate(()=>schatz.bits),0);assert.equal(await p.locator('#sgo').count(),0);
   await truhe.click();
   // Falsch: Lösung und neue Aufgabe, keine Truhe
   await beantworten(p,false);await p.locator('.schluessel .rueck.noch').waitFor();assert.equal(await p.locator('.schluessel').count(),1);assert.equal(await p.locator('#sgo').count(),0);await passt(p,name+' nach Fehler '+w);
   if(bild)await p.screenshot({path:`${bild}/r64-${name}-${w}-noch.png`});
   await beantworten(p,true);await p.locator('#sname').fill('Mia');await p.locator('#sgo').click();await p.getByText('3 neue Edelsteine!').waitFor();
   assert.equal(await p.evaluate(()=>schatzLesen('Mia',schatz.code)===schatz.bits&&schatz.bits>0),true);
   await p.close()}
  // Viele Aufgaben: eindeutig gestellt, keine Elemente aus der Lernzielkontrolle, viele mögliche Antworten
  const p=await neu(name,1024,768),r=await p.evaluate(()=>{const f=SA_AUFGABE[SA_SPIEL[SPIEL]];for(let i=0;i<400;i++){const a=f();
    if(a.felder&&a.felder.some(([,w])=>!Number.isInteger(w)||w<0||w>99))return 'Zahl';
    if(a.zeilen&&(a.zeilen.length!==4||a.wahl.length**4<81||a.zeilen.some(z=>!a.wahl[z[1]])))return 'Zeilen';
    if(a.plaetze&&(a.plaetze.length!==2||a.plaetze.some(([,[p,g]])=>p<1||p>3||g<1||g>8||p===1&&g!==8)))return 'Platz';
    if(!SCHATZ[a.z]||!a.loesung||/undefined|NaN/.test(JSON.stringify(a)))return JSON.stringify(a)}return 'ok'});
  assert.equal(r,'ok',name);
  await p.locator('.mehr>summary').first().click();assert((await p.locator('.mehr .impressum').innerText()).includes('Falkenstraße 8'));
  // Jeder Edelstein bleibt erreichbar
  assert.equal(await p.evaluate(()=>SZ.every(z=>Object.values(FUNDORT).some(l=>l.includes(z)))),true);await p.close()}));
 // Wahllose Antworten öffnen die Truhe höchstens selten (gerechnet, nicht getippt)
 const p=await neu('Kernradar',1024,768),quote=await p.evaluate(()=>{const z=n=>Math.floor(Math.random()*n);let gut=0;for(let i=0;i<4000;i++)gut+=SA_AUFGABE.streuung().zeilen.every(x=>z(3)===x[1]);return gut/4000});
 assert(quote<.03,'Raten zu leicht: '+quote);await p.close();
 const a=await neu('Atomwerft',1024,768),text=await a.content();
 for(const weg of ['Frachtflug','Dock 18','Funkschatten'])assert(!text.includes(weg),weg);
 assert.equal(await a.locator('.los button').count(),1);await a.locator('.mehr>summary').click();await a.locator('#freies-dock').click();await a.locator('.frei').waitFor();await a.close();
 for(const [w,h] of [[1080,810],[810,1080]]){const l=await neu('Labor-Expedition',w,h);
  assert.equal(await l.locator('#start').isVisible(),false);await l.locator('.crew summary').click();assert.equal(await l.locator('#teamlos').isVisible(),false);assert(await l.locator('#blindteam').isVisible());
  assert((await l.locator('.impressum').innerText()).includes('Falkenstraße 8'));if(bild)await l.screenshot({path:`${bild}/r64-labor-${w}.png`});
  await l.locator('#blindlos').click();await l.locator('#b-notiz').waitFor();await l.close()}
 const x=await neu('Labor-Expedition',1024,768,'#probe-x');assert(await x.locator('#start').isVisible());await x.close();
 assert.deepEqual(fehler,[]);console.log('R-64: Schlüsselaufgabe in 7 Spielen, Atomwerft, Labor und Impressum in Ordnung. Raten in Kernradar öffnet mit',(quote*100).toFixed(1),'%');
}finally{await b.close()}
