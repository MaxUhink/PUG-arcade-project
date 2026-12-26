// R-08 · ChatGPT · 26.12.2026 · node test-farben.mjs
import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
const {chromium}=createRequire(import.meta.url)('playwright');
const b=await chromium.launch({executablePath:process.env.CHROMIUM || undefined});
const PORT=8792, PW=randomUUID();
const server=spawn('node',['server.mjs'],{env:{...process.env,PORT,LEHRKRAFT_PASSWORT:PW}});
const fehler=[];
try {
 await new Promise(r=>setTimeout(r,700));
 const lk=await b.newPage();
 await lk.goto('http://localhost:'+PORT+'/lehrkraft');
 await lk.fill('#nn','Probe'); await lk.fill('#pw',PW); await lk.click('#form button');
 const spiele=[[/^Schalendreher(?! ·)/,'umlauf'],[/Klassenlabor/,'feld'],[/^Kernradar/,'scan'],
   [/^Elementrennen/,'sprint'],[/^Atomwerft/,'flug'],[/^Periodensystem/,'reihe']];
 const farben=['Rot','Grün','Blau','Petrol','Orange','Beere'];
 const leute=[];
 for(const [spiel,art] of spiele){
  await lk.getByRole('button',{name:spiel}).click();
  await lk.locator('#adresse').waitFor();
  if(!leute.length){
   const link=await lk.textContent('#adresse');
   for(const [i,farbe] of farben.entries()){
    const p=await b.newPage({viewport:i%2?{width:1024,height:768}:{width:768,height:1024},hasTouch:true,reducedMotion:i%2?'reduce':'no-preference'});
    p.setDefaultTimeout(6000);
    p.on('pageerror',e=>fehler.push(e.message));
    await p.goto(link);await p.fill('#name','Stern '+i);
    await p.getByRole('button',{name:farbe,exact:true}).tap();
    assert.equal(await p.textContent('#farbname'),farbe);
    await p.tap('#form .big');await p.locator('#warten').waitFor();
    leute.push(p);
   }
   const p=leute[0];await p.tap('#ueben');
   assert.equal((await p.locator('iframe').boundingBox()).y,92);
   await p.getByText('Zum Warteraum').tap();
   assert.equal(await p.locator('.spielfarbe').count(),0);
  }
  await lk.getByRole('button',{name:'Spiel starten'}).click();
  await Promise.all(leute.map(async(p,i)=>{
   const d=p.locator('.spielfarbe');
   await d.waitFor();
   assert.equal(await d.getAttribute('data-art'),art);
   assert.equal(await d.locator('b').textContent(),farben[i]);
   assert.equal(await d.locator('svg:first-child path').getAttribute('fill'),['#D64317','#84A717','#4F90B0','#00809A','#EA9300','#AA2A8A'][i]);
   await p.frameLocator('iframe').locator('body').waitFor();
   const rect=await p.locator('iframe').boundingBox();
   assert.equal(rect.y,36);assert.equal(rect.height+rect.y,p.viewportSize().height);
   assert.equal(await d.evaluate(x=>x.scrollWidth<=x.clientWidth),true);
  }));
  await lk.getByRole('button',{name:'Konfetti'}).click();
  await Promise.all(leute.map(async(p,i)=>{
   const motiv=p.locator('.jubelt .motiv');
   await motiv.waitFor();
   assert.equal(await motiv.evaluate(x=>getComputedStyle(x).animationName),i%2?'none':'markenJubel');
  }));
  await lk.getByRole('button',{name:'Zurück zur Lobby'}).click();
  await Promise.all(leute.map(p=>p.locator('.spielfarbe').waitFor({state:'detached'})));
  await lk.click('#zurueck');
 }
 assert.deepEqual(fehler,[]);
 console.log('36 Farb-/Spielkombinationen, Übungsleiste, Jubel und reduzierte Bewegung bestanden.');
}finally{await b.close();server.kill()}
