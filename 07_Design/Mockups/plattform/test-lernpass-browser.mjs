import assert from 'node:assert/strict';
import {once} from 'node:events';
import {randomBytes} from 'node:crypto';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {chromium} from 'playwright';
import {dateiLesen,SCHLUESSEL,ZIELE} from './public/lernpass-kern.js';
process.env.LEHRKRAFT_PASSWORT=randomBytes(24).toString('hex');process.env.PORT='0';
const {server,wss}=await import('./server.mjs');if(!server.listening)await once(server,'listening');
const root='http://localhost:'+server.address().port,b=await chromium.launch(process.env.CHROMIUM_PFAD?{executablePath:process.env.CHROMIUM_PFAD,args:['--no-sandbox','--disable-dev-shm-usage']}:{}),tmp=await mkdtemp(join(tmpdir(),'pug-lernpass-'));
const errors=[],requests=[],sockets=[];
const context=()=>b.newContext({hasTouch:true,viewport:{width:1024,height:768},reducedMotion:'reduce',acceptDownloads:true});
async function page(c){const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>requests.push([r.method(),r.url()]));p.on('websocket',ws=>sockets.push(ws.url()));p.setDefaultTimeout(16000);return p}
const get=async p=>p.evaluate(k=>localStorage.getItem(k),SCHLUESSEL);
const z=(d,id)=>d.zustaende[ZIELE.indexOf(id)];
async function passt(p){
 const r=await p.evaluate(()=>({breit:document.documentElement.scrollWidth-innerWidth,klein:[...document.querySelectorAll('button,a.button,summary,input')].filter(e=>e.offsetParent&&(e.offsetWidth<44||e.offsetHeight<44)).map(e=>e.textContent||e.id)}));
 assert(r.breit<=0,JSON.stringify(r));assert.deepEqual(r.klein,[]);
}
async function antwort(p,richtig=true,hilfe=0){
 const q=await p.evaluate(()=>{const h=document.querySelector('#dc h2').textContent,q=POOL.find(q=>q[1]===h);return {id:q[0],option:q[2][q[3]]}});
 if(hilfe){await p.locator('#dc .hi summary').tap();await p.locator('#dc .stufe[data-i="'+(hilfe-1)+'"]').tap()}
 const btns=p.locator('#dc .ans button');const i=await btns.evaluateAll((bs,option)=>bs.findIndex(x=>x.querySelector('span').textContent.trim()===option),q.option);assert(i>=0);
 await btns.nth(richtig?i:(i+1)%4).tap();if(!richtig)await btns.nth(i).tap();await p.locator('#nx').tap();return q.id;
}
async function uebung(p,hilfe=0,richtig2=true){await p.locator('#lpstart').tap();const a=await antwort(p,true,hilfe),d=await antwort(p,richtig2);await p.locator('#lp-export').waitFor();return [a,d]}
try{
 const c=await context(),p=await page(c);await p.goto(root+'/lernpass');await p.locator('#ziele .ziel').first().waitFor();
 assert.equal(await get(p),null);await passt(p);if(process.env.PUG_BILDER)await p.screenshot({path:join(process.env.PUG_BILDER,'lernpass-quer.png'),fullPage:true});
 await p.setViewportSize({width:768,height:1024});await passt(p);if(process.env.PUG_BILDER)await p.screenshot({path:join(process.env.PUG_BILDER,'lernpass-hoch.png'),fullPage:true});
 await p.setViewportSize({width:390,height:800});await passt(p);await p.locator('#sprache').tap();assert(await p.locator('body').evaluate(e=>e.classList.contains('leicht')));await p.locator('#sprache').tap();await p.setViewportSize({width:1024,height:768});
 // Ohne Aktivierung echte Fragen spielen – kein dauerhafter Lernpass, Datei trotzdem nutzbar.
 await p.getByRole('button',{name:'Kernradar-Lernpassübung starten'}).tap();await p.locator('#lpstart').waitFor();
 async function sichern(p,button,name){const result=p.waitForEvent('download');await p.locator(button).tap();const d=await result;assert.equal(d.suggestedFilename(),'pug-lernpass.json');const file=join(tmp,name);await d.saveAs(file);return {file,d:dateiLesen(await readFile(file,'utf8'))}}
 const a=await uebung(p),{file:f1,d:d1}=await sichern(p,'#lp-export','erste.json');assert.deepEqual([z(d1,'09'),z(d1,'10')],[2,2]);assert.equal(await get(p),null);
 // Ohne Speicher, nach neuem Öffnen per Datei fortsetzen: andere Varianten und Hilfe beachten.
 await p.goto(root+'/lernpass');await p.goto(root+'/spiele/Kernradar.html#lernpass');await p.locator('#lpstart').waitFor();
 await p.getByText('Mit einer Lernpass-Datei weiterüben',{exact:true}).tap();await p.locator('#lp-datei').setInputFiles(f1);await p.locator('#lp-nehmen').tap();
 const b2=await uebung(p,2),{file:f2,d:d2}=await sichern(p,'#lp-export','zweite.json');assert.notEqual(a[0],b2[0]);assert.notEqual(a[1],b2[1]);assert.deepEqual([z(d2,'09'),z(d2,'10')],[2,3]);assert.equal(await get(p),null);
 // Lernpass-Seite: ungültige Datei, Importvorschau, Auswahl, Opt-in, neuer Tab.
 await p.goto(root+'/lernpass');await p.locator('#datei').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{}')});await p.getByText('Das Dateiformat ist nicht gültig.',{exact:true}).waitFor();assert(await p.locator('#vorschau').isHidden());assert.equal(await get(p),null);
 await p.locator('#datei').setInputFiles(f2);await p.locator('#vorschau').waitFor();assert.equal(await get(p),null);
 await p.locator('#ersetzen').tap();assert.equal(await get(p),null);await p.locator('#aktivieren').tap();assert.deepEqual(dateiLesen(await get(p)),d2);
 const neu=await page(c);await neu.goto(root+'/lernpass');await neu.locator('#ziele .ziel').first().waitFor();assert.equal(await neu.locator('#ringtext').textContent(),'1 / 2');
 // Datei herunterladen, validieren, löschen, wiederherstellen.
 const promise=p.waitForEvent('download');await p.locator('#export').tap();const download=await promise;assert.equal(download.suggestedFilename(),'pug-lernpass.json');const file=join(tmp,'pug-lernpass.json');await download.saveAs(file);assert.deepEqual(dateiLesen(await readFile(file,'utf8')),d2);
 await p.locator('#loeschbox summary').tap();await p.locator('#loeschen').tap();assert.equal(await get(p),null);
 await neu.getByText('Der Lernpass wurde in einem anderen Tab geändert.',{exact:false}).first().waitFor();
 await p.locator('#datei').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{"version":1,"name":"Test"}')});await p.getByText('Das Dateiformat ist nicht gültig.',{exact:true}).waitFor();assert(await p.locator('#vorschau').isHidden());
 await p.locator('#datei').setInputFiles(file);await p.locator('#vorschau').waitFor();await p.locator('#zusammen').tap();assert.equal(await get(p),null);await p.locator('#aktivieren').tap();assert.deepEqual(dateiLesen(await get(p)),d2);
 await p.getByRole('button',{name:'Kernradar-Lernpassübung starten'}).tap();await p.locator('#lpstart').waitFor();await uebung(p,0,false);const d3=dateiLesen(await get(p));assert.deepEqual([z(d3,'09'),z(d3,'10')],[3,2]);
 assert.equal(sockets.length,0);assert(requests.every(([m,url])=>m==='GET'&&(url.startsWith(root)||url.startsWith('data:')||url.startsWith('blob:'))));
 // Simulierter blockierter localStorage (keine echten MDM-Einstellungen).
 const block=await context();await block.addInitScript(()=>{Object.defineProperty(window,'localStorage',{configurable:true,get(){throw new Error('gesperrt')}})});const p2=await page(block);await p2.goto(root+'/lernpass');await p2.getByText('Der Browserspeicher ist nicht verfügbar.',{exact:false}).first().waitFor();assert(await p2.locator('#aktivieren').isDisabled());
 await p2.locator('#datei').setInputFiles(f2);await p2.locator('#ersetzen').tap();assert.equal(await p2.locator('#ringtext').textContent(),'1 / 2');
 // Echtes Klassenspiel mit demselben Browser: gespeicherter persönlicher Lernpass bleibt gleich.
 const lk=await page(await context());await lk.goto(root+'/lehrkraft');await lk.fill('#nn','TestLeitung');await lk.fill('#pw',process.env.LEHRKRAFT_PASSWORT);await lk.click('#los');
 await lk.getByRole('button',{name:/Kernradar/}).click();await lk.waitForFunction(()=>document.querySelector('#adresse').textContent.startsWith(location.origin));const link=await lk.locator('#adresse').textContent();
 await p.goto(link);await p.fill('#name','TestKind');await p.locator('#form .big').tap();await p.locator('#warten').waitFor();
 await lk.getByRole('button',{name:'Spiel starten',exact:true}).click();await p.locator('iframe').waitFor();const frame=p.frames().at(-1);await frame.waitForFunction(()=>typeof lpSolo!=='undefined');assert.equal(await frame.evaluate(()=>lpSolo),false);assert.equal(await frame.locator('#lpmenu').count(),0);
 assert.deepEqual(dateiLesen(await get(p)),d3);
 lk.on('dialog',d=>d.accept());await lk.locator('#aus').click();await p.locator('#eintritt').waitFor();assert.equal(await p.locator('iframe').count(),0);assert.deepEqual(dateiLesen(await get(p)),d3);
 assert.equal(await p.evaluate(()=>sessionStorage.getItem('pug-kennung')),null);assert(! (await p.locator('body').textContent()).includes('TestKind'));
 assert.deepEqual(errors,[]);console.log('Lernpass-Browsertest bestanden: 2 echte Kernradar-Ziele, Datei ohne Speicher, spätere Varianten, Hilfe, Opt-in, Wiederherstellung, JSON, Tab-Konflikt, blockierter Speicher, Raumschluss und Netzgrenze.');
}finally{await b.close();for(const ws of wss.clients)ws.terminate();await new Promise(r=>wss.close(r));await new Promise(r=>server.close(r));await rm(tmp,{recursive:true,force:true})}
