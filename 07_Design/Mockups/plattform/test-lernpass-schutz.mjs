// R-25: Übungsstand darf nicht unbemerkt verloren gehen. Ergänzt test-lernpass-browser.mjs. (Claude, 27.12.2026)
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {randomBytes} from 'node:crypto';
import {chromium} from 'playwright';
process.env.LEHRKRAFT_PASSWORT=randomBytes(24).toString('hex');process.env.PORT='0';
const {server}=await import('./server.mjs');if(!server.listening)await once(server,'listening');
const root='http://localhost:'+server.address().port,K='pug-lernpass.v1';
const b=await chromium.launch(process.env.CHROMIUM_PFAD?{executablePath:process.env.CHROMIUM_PFAD,args:['--no-sandbox']}:{}),fehler=[];
const neu=async()=>{const p=await(await b.newContext({viewport:{width:1024,height:768},hasTouch:true,reducedMotion:'reduce'})).newPage();p.on('pageerror',e=>fehler.push(e.message));p.setDefaultTimeout(10000);return p};
const antwort=async p=>{const o=await p.evaluate(()=>{const h=document.querySelector('#dc h2').textContent,q=POOL.find(q=>q[1]===h);return q[2][q[3]]});const bs=p.locator('#dc .ans button');await bs.nth(await bs.evaluateAll((a,o)=>a.findIndex(x=>x.querySelector('span').textContent.trim()===o),o)).tap();await p.locator('#nx').tap()};
const runde=async p=>{await p.locator('#lpstart').tap();await antwort(p);await antwort(p);await p.locator('#lp-export').waitFor()};
const datei=(a,c)=>{const z=Array(22).fill(0);z[8]=a;z[9]=c;return JSON.stringify({version:1,thema:1,zustaende:z})};
const gespeichert=p=>p.evaluate(k=>{const x=localStorage.getItem(k);return x&&[8,9].map(i=>JSON.parse(x).zustaende[i])},K);
try{
 // Ohne Speicherung: erst warnen, dann wechseln
 let p=await neu();await p.goto(root+'/spiele/Kernradar.html#lernpass');await runde(p);
 await p.locator('#lpverwalten').tap();assert.match(await p.locator('#lp-warn').textContent(),/geht beim Wechsel verloren/);assert(p.url().includes('Kernradar'));
 await p.locator('#lpverwalten').tap();await p.waitForURL('**/lernpass');
 // Am Ende speichern, dann ohne Warnung wechseln
 p=await neu();await p.goto(root+'/spiele/Kernradar.html#lernpass');await runde(p);await p.locator('#lp-merken').tap();assert.deepEqual(await gespeichert(p),[2,2]);
 await p.locator('#lpverwalten').tap();await p.waitForURL('**/lernpass');await p.locator('#ziele .ziel').first().waitFor();
 assert.deepEqual(await p.locator('#ziele strong').allTextContents(),['Atommodelle','Streuversuch']);
 assert.match(await p.evaluate(()=>getComputedStyle(document.body).fontFamily),/Atkinson Hyperlegible/);
 assert(await p.evaluate(()=>document.fonts.check('18px "Atkinson Hyperlegible"')&&[...document.fonts].some(f=>f.family.includes('Hyperlegible')&&f.status==='loaded')));
 // Ältere Datei: jetzigen Stand zeigen und vor Verlust warnen
 await p.evaluate(([k,v])=>localStorage.setItem(k,v),[K,datei(3,3)]);await p.goto(root+'/spiele/Kernradar.html#lernpass');await p.reload();await p.goto(root+'/spiele/Kernradar.html');await p.evaluate(()=>location.hash='lernpass');
 await p.locator('summary',{hasText:'Lernpass-Datei'}).tap();await p.locator('#lp-datei').setInputFiles({name:'alt.json',mimeType:'application/json',buffer:Buffer.from(datei(1,0))});
 await p.locator('#lp-nehmen').waitFor();assert.match(await p.locator('#lp-vorschau').textContent(),/Jetzt: .*Achtung/);assert.equal(await p.locator('#lp-nehmen').textContent(),'Trotzdem ersetzen');assert.deepEqual(await gespeichert(p),[3,3]);
 // Höhere Datei: keine Warnung
 await p.locator('#lp-datei').setInputFiles({name:'neu.json',mimeType:'application/json',buffer:Buffer.from(datei(3,3))});await p.waitForFunction(()=>document.querySelector('#lp-nehmen').textContent==='Stand übernehmen');
 assert.deepEqual(fehler,[]);console.log('Lernpass-Schutz bestanden: Warnung beim Wechsel, Speichern am Ende, Warnung beim Ersetzen, Reihenfolge, Schrift.');
}finally{await b.close();server.close()}
process.exit(0);
