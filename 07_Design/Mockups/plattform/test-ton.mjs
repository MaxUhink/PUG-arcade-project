// R-34 · Claude · 27.12.2026 · node test-ton.mjs
// Ton in der Plattform: Grenze der Lehrkraft, eigene Wahl, Tafel, „Alle zur Tafel“ und ungültige Nachrichten.
import {spawn} from 'node:child_process';import {createRequire} from 'node:module';import assert from 'node:assert/strict';import {randomUUID} from 'node:crypto';
const {chromium}=createRequire(import.meta.url)('playwright'),b=await chromium.launch(),PORT=8797,PW=randomUUID(),url='http://localhost:'+PORT;
const server=spawn('node',['server.mjs'],{env:{...process.env,PORT,LEHRKRAFT_PASSWORT:PW}}),fehler=[];
const seite=async o=>{const k=await b.newContext(o),p=await k.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>fehler.push(e.message));return p};
const wird=async(f,soll,was)=>{let ist;for(let i=0;i<50;i++){ist=await f();if(ist===soll)return;await new Promise(r=>setTimeout(r,100))}assert.equal(ist,soll,was)};
try{
 await new Promise(r=>setTimeout(r,700));
 const lk=await seite({viewport:{width:1024,height:768}}),st=p=>()=>p.evaluate(()=>Ton.stufe),stueck=p=>()=>p.evaluate(()=>Ton.stueck||'');
 await lk.goto(url+'/lehrkraft');await lk.fill('#nn','Probe');await lk.fill('#pw',PW);await lk.click('#form button');await wird(stueck(lk),'Lobby','Musik in der Übersicht');
 await lk.getByRole('button',{name:/^Elementrennen/}).click();await lk.waitForFunction(()=>document.getElementById('adresse').textContent.startsWith(location.origin+'/?r='));const link=await lk.textContent('#adresse');
 const p=await seite({viewport:{width:768,height:1024},hasTouch:true});await p.goto(link);await p.fill('#name','Ada');await p.tap('#form .big');await p.locator('#warten').waitFor();
 await wird(st(p),1,'iPads beginnen mit Geräuschen ohne Musik');await lk.screenshot({path:'/tmp/ton-lk.png',fullPage:true});await p.screenshot({path:'/tmp/ton-warten.png'});
 // Tafel übernimmt den Ton
 await lk.click('#tv');const code=await lk.locator('#hinweis .code').textContent(),t=await seite({viewport:{width:1280,height:720}});await t.goto(url+'/tafel#'+code);
 await wird(st(lk),0,'Lehrkraftgerät schweigt neben der Tafel');await t.locator('#tonstart').waitFor();await t.screenshot({path:'/tmp/ton-tafel.png'});await t.click('#tonstart');await wird(()=>t.evaluate(()=>Ton.zustand),'running','Tafel spielt nach einem Tipp');await t.locator('#tonstart').waitFor({state:'hidden'});
 assert.equal(await t.getByText('Ton auf den iPads').isVisible().catch(()=>false),false,'Tafel hat keine Einstellungen');
 await lk.getByRole('button',{name:'Spiel starten'}).click();await wird(stueck(t),'Elementrennen','Tafel spielt das Stück zum Spiel');
 const spiel=()=>p.frames().find(f=>f.url().includes('/spiele/')),imSpiel=()=>spiel()?.evaluate(()=>Ton.stufe).catch(()=>null);
 await wird(imSpiel,1,'Spiel übernimmt die Grenze');assert.equal(await p.evaluate(()=>Ton.stueck||''),'','Warteraummusik ist aus');
 const wahl=async(n,s)=>{await lk.getByRole('button',{name:n,exact:true}).click();await wird(imSpiel,s,'Lehrkraft wählt '+n)};
 await wahl('Mit Musik',2);await wahl('Aus',0);
 const knopf=spiel().locator('#dlg .tonknopf');await knopf.tap();assert.match(await spiel().locator('.tonhinweis').textContent(),/Lehrkraft/);assert.equal(await imSpiel(),0);
 await wahl('Mit Musik',2);await knopf.tap();assert.equal(await imSpiel(),1,'Eigene Wahl leiser');
 await lk.getByRole('button',{name:'Alle zur Tafel'}).click();await wird(imSpiel,0,'Alle zur Tafel: iPads schweigen');await wird(stueck(t),'','Tafelmusik pausiert');
 await lk.getByRole('button',{name:'Weiterspielen lassen'}).click();await wird(imSpiel,1,'Danach gilt wieder die eigene Wahl');
 await lk.getByRole('button',{name:'Zurück zur Lobby'}).click();await wird(stueck(p),'Lobby','Zurück im Warteraum');
 await p.tap('#ueben');await wird(imSpiel,1,'Eigene Wahl gilt auch im nächsten Spiel');
 // Ungültige Werte und Nachrichten von Spielenden ändern nichts
 await lk.evaluate(()=>{for(const x of[3,-1,'1',1.5,null])sende({t:'ton',stufe:x})});await p.evaluate(()=>sende({t:'ton',stufe:0}));await new Promise(r=>setTimeout(r,400));assert.equal(await lk.evaluate(()=>raum.ton),2);
 assert.equal(await p.evaluate(()=>localStorage.length),0);assert.equal(await lk.evaluate(()=>localStorage.length),0);
 await t.close();await wird(st(lk),2,'Ohne Tafel spielt wieder das Lehrkraftgerät');
 assert.deepEqual(fehler,[]);console.log('PASS: Ton in der Plattform');
}finally{await b.close();server.kill()}
