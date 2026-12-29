// R-24 · ChatGPT · 26.12.2026 · node test-klassenlabor.mjs im Plattformordner
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const PW = 'test-' + Math.random().toString(36).slice(2), PORT = 8774, URL_ = `http://localhost:${PORT}`;
const server = spawn('node', ['server.mjs'], { env: { ...process.env, PORT, LEHRKRAFT_PASSWORT: PW }, stdio: 'inherit' });
const b = await chromium.launch({executablePath:process.env.CHROMIUM || undefined}), fehler = [], bild = process.env.PUG_BILDER;
const seite = async (w, h, reducedMotion) => { const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, reducedMotion }), p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => fehler.push(e.message)); return p; };

try {
 await new Promise(r=>setTimeout(r,700));
 const lk=await seite(1180,820);
 async function login(p,suffix=''){
  await p.goto(URL_+'/lehrkraft'+suffix);
  await p.fill('#nn','Beispiel');await p.fill('#pw',PW);await p.click('#form button');
 }
 await login(lk);
 await lk.getByRole('button',{name:/Klassenlabor/}).click();
 await lk.locator('#adresse').waitFor();
  const zeittext=()=>lk.locator('#einstellungen').innerText();
  assert.match(await zeittext(),/höchstens 15 Minuten Spielzeit/);
  assert.doesNotMatch(await zeittext(),/ohne Zeitdruck/i);
 const link=await lk.textContent('#adresse');
 const leute=await Promise.all([[820,1180],[1024,768]].map(async([w,h],i)=>{
  const p=await seite(w,h,'reduce');await p.goto(link);await p.fill('#name','Komet '+i);
  await p.click('#form .big');await p.locator('#warten').waitFor();return p;
 }));
 const F=p=>p.frameLocator('iframe');
 const p=leute[0];
 await p.click('#ueben');await F(p).getByText('Proberunde').waitFor();
 await F(p).locator('#cv').tap();
 await F(p).getByText('Elektronen: 1 · 1',{exact:true}).waitFor();
 await p.getByText('Zum Warteraum').click();
 await lk.getByText('2 dabei').waitFor();
 await lk.getByText('Spiel starten',{exact:true}).click();
 const tafel=await seite(1180,820);await lk.getByText('Tafel verbinden',{exact:true}).click();await tafel.goto(URL_+'/tafel#'+await lk.textContent('#hinweis .code'));
 await lk.getByText('Klassenrunde starten').click();
 await F(p).locator('.ans button').first().waitFor();
 await lk.getByText('Alle zur Tafel',{exact:true}).click();
 await p.getByText('Schau nach vorne zur Tafel.').waitFor();
 await lk.getByText('Weiterspielen lassen').click();
 await p.locator('.decke').waitFor({state:'detached'});
 // Die Probe oben nutzt Touch. Der Bot beschleunigt nur die Flugzeit.
 const bauen=()=> {
   for(let i=0;i<5000 && nE()<sollZ();i++){
    if(S.ringe.at(-1).length===VOLL[aussen()]) $('neu').click();
    if(!S.schuss&&!S.abprall) $('cv').dispatchEvent(new Event('pointerdown'));
    schritt(.037);
   }
   if(nE()!==sollZ()) throw Error('Bau blieb stehen');
   $('fertig').click();
 };
 const wechsel=[];
 await Promise.all(leute.map(async (page,i)=>{
  const f=F(page), frame=page.frames().at(-1);
  for(let n=0;n<9;n++){
   if(n%2===0){
    await f.locator('.ans button').first().tap();
    if(!await f.locator('#nx').count())await f.locator('.ans button:enabled').first().tap();
    await f.locator('#nx').tap();
   }
   await f.locator('#fertig').waitFor();
   const nr=await frame.evaluate(()=>klStand.auftrag.nr);
   await frame.evaluate(bauen);
   const z=await frame.evaluate(()=>nE());
   const grid=f.locator('.platz');
   await grid.waitFor();
   assert(await grid.evaluate(el=>[...el.querySelectorAll('button')].every(b=>b.offsetWidth>=44&&b.offsetHeight>=44)));
   if(!i&&!n){
    for(let v=1;v<=2;v++){await grid.locator('button').first().tap();await f.getByText('↻ '+v+' ·',{exact:false}).waitFor()}
   }
   const vor=Date.now();
   await grid.locator('button').nth(z-1).tap();
   await frame.waitForFunction(old=>klStand.auftrag?.nr!==old,nr,{timeout:5000});
   if(n<8) wechsel.push(Date.now()-vor);
  }
 }));
 console.log('Wechsel einschließlich Touch und Browserabfrage in ms',wechsel);
 await tafel.getByText('Geschafft! Alle 18 Elemente').waitFor();
 for(const x of leute) await F(x).getByText('Alle 18 Felder gefüllt!').waitFor();
 await lk.getByText('Neue Klassenrunde').click();
 await F(p).locator('.ans button').first().waitFor();
 // Zusätzliche isolierte Darstellungsproben für Aufträge ab Person 19 bzw. 37.
 const frame=p.frames().at(-1);
 await frame.evaluate(()=>{klNummer=1;klZeige({phase:'spiel',auftrag:{art:'orten',nr:50,schalen:[2,8,1]},felder:[],fertig:0,anzahl:40})});
 await F(p).getByText('Schalen: 2 · 8 · 1',{exact:true}).waitFor();
 await frame.evaluate(()=>{klNummer=1;klZeige({phase:'spiel',auftrag:{art:'ableiten',nr:51,periode:1,hauptgruppe:8},felder:[],fertig:0,anzahl:40});window.melde=d=>{if(d.pug==='zug')window.probe=d.zug}});
 await frame.evaluate(bauen);
 assert.equal(await frame.evaluate(()=>window.probe.ordnungszahl),2);
 const stand={phase:'ende',zeitende:true,felder:['H',...Array(17).fill(null)],fertig:1,anzahl:18,auftrag:null};
 assert.match(await lk.evaluate(g=>klTafel(g).textContent,stand),/Zeit um · Zwischenstand.*1 von 18 Feldern/);
 assert.match(await frame.evaluate(g=>{klZeige(g);return document.body.innerText},stand),/1 von 18 Feldern gefüllt/);
 assert.deepEqual(fehler,[]);
 console.log('Klassenlabor OK: Probe, Pause, zwei Fehlversuche, 18 Elemente, Tafel, Neustart.');
} finally {await b.close();server.kill()}
