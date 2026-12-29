import assert from 'node:assert/strict';import {chromium} from 'playwright';import {readFile,mkdtemp,rm} from 'node:fs/promises';import {tmpdir} from 'node:os';import {join} from 'node:path';import {createServer} from 'node:http';import {fileURLToPath,pathToFileURL} from 'node:url';import path from 'node:path';
// Test with local faithful source files; no external network. Start serving the repo root automatically.
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../..');
const MIME={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2'};
const srv=createServer(async (req,res)=>{try{let u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+decodeURIComponent(u.pathname));if(!f.startsWith(root+path.sep))throw Error();res.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});res.end(await readFile(f))}catch{res.writeHead(404);res.end()}});
await new Promise(r=>srv.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+srv.address().port,targetUrl=process.env.PUG_STANDALONE?pathToFileURL(path.resolve(process.env.PUG_STANDALONE)).href:base+'/07_Design/Mockups/LaborExpedition/labor.html';
const bros=await chromium.launch(process.env.CHROMIUM_PFAD?{executablePath:process.env.CHROMIUM_PFAD,args:['--no-sandbox','--disable-dev-shm-usage']}:{});const tmp=await mkdtemp(join(tmpdir(),'labor-test-'));let errors=[],requests=[];
try{
 const ctx=await bros.newContext({viewport:{width:1024,height:768},hasTouch:true,locale:'de-DE',reducedMotion:'reduce',acceptDownloads:true});
 const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>requests.push([r.method(),r.url()]));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await p.goto(targetUrl+'#probe-x');await p.locator('#start').waitFor();
 const shot=async n=>{if(process.env.PUG_BILDER)await p.screenshot({path:join(process.env.PUG_BILDER,n+'.png'),fullPage:true})};
 const sizing=async()=>{let r=await p.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,small:[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&(e.offsetWidth<44||e.offsetHeight<44)).map(e=>[e.textContent,e.offsetWidth,e.offsetHeight])}));assert(r.overflow<=0,JSON.stringify(r));assert.deepEqual(r.small,[])};
 await shot('01-start');await sizing();await p.locator('#start').tap();await p.locator('#frage').fill('Welche Probe ist X?');await p.locator('#hypothese').fill('Ich vermute Natrium, weil ich eine gelbe Flamme erwarte.');
 await p.locator('#variable').selectOption('alles');await p.locator('#plan-save').tap();assert(await p.locator('#frage').count());await p.locator('#variable').selectOption('probe');await p.locator('#plan-save').tap();
 async function go(k){await p.locator('[data-go="'+k+'"]').tap();await p.locator('[data-go="'+k+'"][aria-current="true"]').waitFor()}
 async function take(k){await p.locator('[data-take="'+k+'"]').tap()}
 await go('sicherheit');await take('brille');await p.locator('#equip').tap();await go('material');for(const k of ['brenner','unterlage','halter','mikroskop'])await take(k);await go('proben');for(const k of ['li','na','k','leer','x'])await take(k);
 await go('bank');await shot('02-aufbau');await sizing();await p.locator('#ready').tap();assert(await p.locator('#ready').count());
 async function place(item,slot){await p.locator('[data-select="'+item+'"]').tap();await p.locator('[data-slot="'+slot+'"]').tap()}
 await place('mikroskop','probe');assert(await p.locator('[data-select="mikroskop"]').count());
 await place('unterlage','platz');await place('brenner','waerme');await place('halter','probe');await place('x','referenzen');assert.equal(await p.locator('[data-slot="referenzen"] .ding').count(),5);
 await p.locator('#ready').tap();await p.getByRole('heading',{name:'0 / 5 Beobachtungen'}).waitFor();
 let notes={};
 for(const k of ['leer','x','k','li','na']){
  await p.locator('[data-run="'+k+'"]').tap();
  if(k==='x'){await shot('03-flamme');await p.locator('#perception').tap()}else await p.locator('#perception').tap();
  notes[k]=await p.locator('#perception-text').textContent();
  // Text is intentionally written by player, the field is empty until this edit.
  assert.equal(await p.locator('#observation').inputValue(),'');
  if(k==='li'){await p.getByRole('button',{name:'kräftig',exact:true}).tap();await p.getByRole('button',{name:'rot',exact:true}).tap();assert.equal(await p.locator('#observation').inputValue(),'Ich sehe eine kräftige rote Flamme.')}
  await p.locator('#observation').fill('Ich sehe '+notes[k]+'.');await p.locator('#record').tap();
 }
 await go('protokoll');await shot('04-auswertung');const id=notes.x===notes.li?'li':notes.x===notes.na?'na':'k';const falsch=['li','na','k'].find(x=>x!==id);await p.locator('#result').selectOption(falsch);await p.locator('#grund').fill('X und meine Referenz haben dieselbe Farbe.');await p.locator('#hypstatus').selectOption('offen');await p.locator('#conclude').tap();await p.locator('.reihe').waitFor();assert.equal(await p.locator('.reihe .mini').count(),4);await shot('04b-vergleich');await sizing();await p.locator('#result').selectOption(id);await p.locator('#conclude').tap();
 // R-55 · Ein Fehler, Sprachwechsel, Hilfe und richtiger zweiter Versuch. Dann zwei Fehler.
 await p.getByRole('button',{name:'Halogene',exact:true}).tap();
 assert.equal(await p.locator('#quiz-next').count(),0);
 assert.equal(await p.locator('[data-ans]:enabled').count(),3);
 assert.match(await p.locator('#quiz-retry').textContent(),/Noch ein Versuch/);
 assert.equal(await p.locator('[data-ans]:disabled').count(),1);
 await p.locator('#lang').tap();
 assert.match(await p.locator('#quiz-retry').textContent(),/Wähle noch einmal/);
 assert.equal(await p.locator('[data-ans]:enabled').count(),3);
 await p.locator('.lab-hilfe summary').tap();await p.locator('[data-hint="2"]').tap();
 assert(await p.locator('.hint-pic').isVisible());
 await p.getByRole('button',{name:'Alkalimetalle',exact:true}).tap();
 assert.match(await p.locator('#panel h2').textContent(),/Jetzt stimmt es/);
 await p.locator('#quiz-next').tap();
 await p.getByRole('button',{name:'Lithium und Natrium haben je zwei besetzte Schalen.',exact:true}).tap();
 assert.equal(await p.locator('[data-ans]:enabled').count(),3);
 await p.getByRole('button',{name:'Neon und Natrium besitzen gleich viele Protonen.',exact:true}).tap();
 assert.match(await p.locator('.quiz-feedback').textContent(),/Richtig ist: Lithium und Natrium haben je ein Außenelektron/);
 await p.locator('#quiz-next').tap();
 const nachweis=JSON.parse(await p.locator('[data-nachweis]').getAttribute('data-nachweis'));
 assert.equal(nachweis.quiz.length,2);
 assert.deepEqual(nachweis.quiz.map(x=>[x.ok,x.wahl]),[[false,'Halogene'],[false,'Lithium und Natrium haben je zwei besetzte Schalen.']]);
 await p.locator('#lang').tap();
 // R-51: Ergebnisnachweis am echten Spielende
 await p.locator('[data-nachweis]').tap();await p.locator('#nw-vorname').fill('Mia');await p.locator('#nw-nachname').fill('Muster');await p.locator('#nw-klasse').fill('8b');await p.locator('dialog.nw [data-weiter]').tap();await p.locator('dialog.nw img').first().waitFor();
 assert.equal(await p.locator('dialog.nw a[download]').getAttribute('download'),'PUG_Labor-Expedition_Muster_Mia.pdf');await p.getByRole('button',{name:'Zurück zum Spiel'}).tap();
 await p.locator('#download').waitFor();let download=p.waitForEvent('download');await p.locator('#download').tap();let d=await download;await d.saveAs(join(tmp,'bericht.txt'));let content=await readFile(join(tmp,'bericht.txt'),'utf8');assert(content.includes('Welche Probe ist X?'));assert(content.includes('X und meine Referenz'));assert(!content.includes('Mikroskop'));assert(content.includes('Zuordnung stimmt'));for(const n of Object.values(notes))assert(content.includes(n));await p.locator('#show-protocol').tap();assert.equal(await p.locator('.lab-protocol').textContent(),content);await shot('05-protokoll');await p.locator('#modalclose').tap();
 await p.setViewportSize({width:768,height:1024});await sizing();await shot('06-hoch');await p.setViewportSize({width:390,height:844});await sizing();
 await p.locator('#lang').tap();assert.equal(await p.locator('#lang').getAttribute('aria-pressed'),'true');
 assert.deepEqual(errors,[]);assert(requests.every(([m,url])=>m==='GET'&&((process.env.PUG_STANDALONE?url===targetUrl:url.startsWith(base))||url.startsWith('data:')||url.startsWith('blob:'))));assert.equal(await p.evaluate(()=>Object.keys(localStorage).length),0);
 console.log('Browserprüfung bestanden: vollständiger Fall, 5 Beobachtungen, Protokolldownload, drei Bildschirmgrößen, keine Speicherung oder externe Requests.');
}finally{await bros.close();await new Promise(r=>srv.close(r));await rm(tmp,{recursive:true,force:true})}
