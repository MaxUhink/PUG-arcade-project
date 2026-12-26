// R-07 · ChatGPT · 26.12.2026 · node test-klassenlabor.mjs im Plattformordner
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
 const link=await lk.textContent('#adresse');
 const leute=await Promise.all([[820,1180],[1024,768]].map(async([w,h],i)=>{
  const p=await seite(w,h,'reduce');await p.goto(link);await p.fill('#name','Komet '+i);
  await p.click('#form .big');await p.locator('#warten').waitFor();return p;
 }));
 const F=p=>p.frameLocator('iframe');
 const p=leute[0];
 await p.click('#ueben');await F(p).getByText('Proberunde').waitFor();
 await p.getByText('Zum Warteraum').click();
 await lk.getByText('2 dabei').waitFor();
 await lk.getByText('Spiel starten',{exact:true}).click();
 const tafel=await seite(1180,820);await lk.getByText('Tafel verbinden',{exact:true}).click();await tafel.goto(URL_+'/tafel#'+await lk.textContent('#hinweis .code'));
 await lk.getByText('Klassenrunde starten').click();
 await F(p).locator('#klForm').waitFor();
 await lk.getByText('Alle zur Tafel',{exact:true}).click();
 await p.getByText('Schau nach vorne zur Tafel.').waitFor();
 await lk.getByText('Weiterspielen lassen').click();
 await p.locator('.decke').waitFor({state:'detached'});
 const werte=['1','2','21','22','23','24','25','26','27','28','281','282','283','284','285','286','287','288'];
 await Promise.all(leute.map(async (page,i)=>{
  const f=F(page);
  for(let n=0;n<9;n++){
   const ziel=f.locator('#klZiel'), text=await ziel.innerText(), z=Number(text.split(' ').pop()), s=werte[z-1];
   const form=f.locator('#klForm');
   assert(await form.evaluate(el=>el.ownerDocument.querySelector('#dlg').scrollWidth<=el.ownerDocument.querySelector('#dlg').clientWidth));
   const set=async a=>{for(const [j,l] of [...'KLMPG'].entries()) await f.locator('#kl'+l).selectOption(String(a[j]))};
   if(!i&&!n){
    await set([0,0,0,1,1]);
    for(let v=1;v<=2;v++){await form.locator('button').click();await f.getByText('Versuch '+v+' ·',{exact:false}).waitFor()}
   }
   await set([s[0],s[1]||0,s[2]||0,s.length,z===2?8:s.at(-1)]);
   await form.locator('button').click();
   await f.getByText(text,{exact:true}).waitFor({state:'detached'});
  }
 }));
 await tafel.getByText('Geschafft! Alle 18 Elemente').waitFor();
 for(const x of leute) await F(x).getByText('Alle 18 Felder gefüllt!').waitFor();
 await lk.getByText('Neue Klassenrunde').click();
 await F(p).locator('#klForm').waitFor();
 assert.deepEqual(fehler,[]);
 console.log('Klassenlabor OK: Probe, Pause, zwei Fehlversuche, 18 Elemente, Tafel, Neustart.');
} finally {await b.close();server.kill()}
