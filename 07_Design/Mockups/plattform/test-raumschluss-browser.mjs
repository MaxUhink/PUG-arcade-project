// Echte Browser-Tabs und WebSockets. npm install playwright; npx playwright install chromium.
// Optional CHROMIUM_PFAD für eine vorhandene Chromium-Binärdatei.
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { randomBytes } from 'node:crypto';
import { chromium } from 'playwright';
process.env.LEHRKRAFT_PASSWORT=randomBytes(24).toString('hex');process.env.PORT='0';
const {server,wss,sitzungen,ablauf}=await import('./server.mjs');
if(!server.listening)await once(server,'listening');
const root='http://localhost:'+server.address().port;
const b=await chromium.launch(process.env.CHROMIUM_PFAD?{executablePath:process.env.CHROMIUM_PFAD,args:['--no-sandbox','--disable-dev-shm-usage']}:{});
const fehler=[];
async function tab(pfad,w=1024,h=768){
  const c=await b.newContext({hasTouch:true,viewport:{width:w,height:h},reducedMotion:'reduce'}),p=await c.newPage();
  p.setDefaultTimeout(10000);p.on('pageerror',e=>fehler.push(e.message));await p.goto(root+pfad);return p;
}
async function nameWeg(p,n){
  assert(!(await p.locator('body').textContent()).includes(n));
  assert.equal(await p.locator('iframe').count(),0);
}
async function kindFrei(p,n){
  await p.locator('#eintritt').waitFor();
  await nameWeg(p,n);
  const x=await p.evaluate(()=>({name:$('name').value,code:$('code').value,ich:$('ich').textContent,info:$('info').textContent,drin,crew,probe,kennung,key:sessionStorage.getItem('pug-kennung'),suche:location.search,alt:localStorage.getItem('kernradar.rekord'),fremd:localStorage.getItem('anderer-testwert')}));
  assert.deepEqual(x,{name:'',code:'',ich:'',info:'',drin:null,crew:null,probe:null,kennung:null,key:null,suche:'',alt:null,fremd:'bleibt'});
}
async function leitungFrei(p,n,key){
  await p.locator('#anmeldung').waitFor();await nameWeg(p,n);
  const x=await p.evaluate(key=>({raum,station,wartet,pin,token:sessionStorage.getItem(key),nn:$('nn').value,pw:$('pw').value,tc:$('tc').value,qr:$('qr').getAttribute('src'),leute:$('leute').textContent,adresse:$('adresse').textContent,hinweis:$('hinweis').textContent,stZeit,st3d}),key);
  assert.deepEqual(x,{raum:null,station:null,wartet:null,pin:'',token:null,nn:'',pw:'',tc:'',qr:null,leute:'',adresse:'',hinweis:'',stZeit:0,st3d:null});
}
try{
  const lk=await tab('/lehrkraft');
  await lk.fill('#nn','TestLeitung');await lk.fill('#pw',process.env.LEHRKRAFT_PASSWORT);await lk.click('#los');
  await lk.getByRole('button',{name:/Kernradar/}).click();await lk.getByRole('button',{name:/Einfacher Sprache starten: aus/}).click();
  await lk.getByRole('button',{name:/Einfacher Sprache starten: an/}).waitFor();
  const link=await lk.locator('#adresse').textContent();
  const kinder=await Promise.all(['TestAlpha','TestBeta','TestGamma'].map(async(n,i)=>{
    const p=await tab(new URL(link).pathname+new URL(link).search,i===1?768:1024,i===1?1024:768);
    await p.evaluate(()=>{localStorage.setItem('kernradar.rekord','42');localStorage.setItem('anderer-testwert','bleibt')});
    await p.fill('#name',n);await p.click('#form button.big');await p.locator('#warten').waitFor();return p;
  }));
  const [k,off,raus]=kinder;
  await lk.click('#tv');const code=await lk.locator('#hinweis .code').textContent();const t=await tab('/tafel#'+code,1280,800);
  await t.getByText('3 dabei').waitFor();
  await lk.getByRole('button',{name:'Demo auf diesem Gerät'}).click();await lk.locator('iframe').waitFor();
  await lk.frames().at(-1).waitForFunction(()=>typeof pugSpielspeicher!=='undefined');
  assert.equal(await lk.frames().at(-1).evaluate(()=>pugSpielspeicher.getItem('pug-arcade.leicht')),'1');
  await lk.getByRole('button',{name:'Demo beenden'}).click();
  await lk.getByRole('button',{name:'Spiel starten'}).click();
  for(const p of kinder){
    await p.locator('iframe').waitFor();const frame=p.frames().at(-1);
    await frame.waitForFunction(()=>typeof pugSpielspeicher!=='undefined');
    await frame.evaluate(()=>{pugSpielspeicher.setItem('kernradar.rekord',99);pugSpielspeicher.setItem('elementrennen.ziele','1,2')});
    assert.equal(await frame.evaluate(()=>pugSpielspeicher.getItem('kernradar.rekord')),'99');
    assert.equal(await frame.evaluate(()=>localStorage.getItem('elementrennen.ziele')),null);
  }
  // Online-Entfernung räumt den Browser auf. Ein getrenntes Gerät erfährt das Ende bei Wiederverbindung.
  await lk.getByRole('button',{name:'TestGamma entfernen'}).click();await kindFrei(raus,'TestGamma');
  await off.context().setOffline(true);await off.evaluate(()=>ws.close());
  await lk.waitForFunction(()=>document.querySelector('.leute li.weg')?.textContent.includes('TestBeta'));
  lk.on('dialog',d=>d.accept());await lk.click('#aus');
  await Promise.all([kindFrei(k,'TestAlpha'),leitungFrei(lk,'TestLeitung','pug-leitung'),leitungFrei(t,'TestAlpha','pug-tafel')]);
  await off.context().setOffline(false);await kindFrei(off,'TestBeta');
  // Derselbe Browser kann einen neuen Raum ohne alte Daten öffnen.
  await lk.fill('#nn','TestNeu');await lk.fill('#pw',process.env.LEHRKRAFT_PASSWORT);await lk.click('#los');await lk.getByRole('button',{name:/Kernradar/}).click();
  assert.equal(await lk.locator('#leute li').count(),0);
  await lk.click('#pz');const pin=await lk.locator('#hinweis .code').textContent();
  const lk2=await tab('/lehrkraft');await lk2.fill('#nn','TestNeu');await lk2.fill('#pw',process.env.LEHRKRAFT_PASSWORT);await lk2.click('#los');
  await lk2.locator('#raumwahl').waitFor();await lk2.fill('#pin',pin);await lk2.click('#los');await lk2.locator('#lobby').waitFor();
  await lk.getByRole('button',{name:'Demo auf diesem Gerät'}).click();await lk.locator('iframe').waitFor();
  lk2.on('dialog',d=>d.accept());await lk2.click('#aus');await Promise.all([leitungFrei(lk,'TestNeu','pug-leitung'),leitungFrei(lk2,'TestNeu','pug-leitung')]);
  // Auch eine laufende Sternenschmiede mit eigener Tafelansicht wird beendet.
  await lk.fill('#nn','TestCrew');await lk.fill('#pw',process.env.LEHRKRAFT_PASSWORT);await lk.click('#los');
  await lk.getByRole('button',{name:/Sternenschmiede/}).click();
  await lk.waitForFunction(()=>$('adresse').textContent.startsWith(location.origin));
  const crewLink=new URL(await lk.locator('#adresse').textContent());
  await k.goto(root+crewLink.pathname+crewLink.search);await k.fill('#name','TestStern');await k.click('#form button.big');await k.locator('#warten').waitFor();
  await lk.click('#tv');const crewCode=await lk.locator('#hinweis .code').textContent();await t.fill('#tc',crewCode);await t.click('#tform button');
  await t.getByText('1 dabei').waitFor();await lk.getByRole('button',{name:'Spiel starten'}).click();
  await lk.getByRole('button',{name:'Runde 1 starten'}).click();
  await lk.waitForFunction(()=>station?.phase==='spiel');await t.waitForFunction(()=>station?.phase==='spiel');
  await k.frameLocator('iframe').locator('#zuend').waitFor();
  await lk.click('#aus');await Promise.all([leitungFrei(lk,'TestCrew','pug-leitung'),leitungFrei(t,'TestStern','pug-tafel'),kindFrei(k,'TestStern')]);
  // Zeitablauf betrifft nur dieses Gerät. Die PIN öffnet denselben Raum.
  await lk.fill('#nn','TestFrist');await lk.fill('#pw',process.env.LEHRKRAFT_PASSWORT);await lk.click('#los');
  await lk.getByRole('button',{name:/Kernradar/}).click();await lk.locator('#adresse').waitFor();
  const vorher=await lk.evaluate(()=>({pin,code:raum.code,token:merk.lies()}));
  const bis=sitzungen.get(vorher.token).bis;
  ablauf(bis-300000);await lk.getByText(/Deine Sitzung endet/).waitFor();
  ablauf(bis);await lk.getByText(/Sitzung abgelaufen/).waitFor();
  await leitungFrei(lk,'TestFrist','pug-leitung');
  await lk.fill('#nn','TestFrist');await lk.fill('#pw',process.env.LEHRKRAFT_PASSWORT);await lk.click('#los');
  await lk.fill('#pin',vorher.pin);await lk.click('#los');await lk.locator('#adresse').waitFor();
  assert.equal(await lk.evaluate(()=>raum.code),vorher.code);
  await lk.click('#aus');await leitungFrei(lk,'TestFrist','pug-leitung');
  assert.deepEqual(fehler,[]);
  console.log('Browserprüfung bestanden: Einzelspiel, Sternenschmiede, Tafel, Entfernung, Offline-Rückkehr, neuer Raum und Demo.');
}finally{await b.close();for(const ws of wss.clients)ws.terminate();await new Promise(r=>wss.close(r));await new Promise(r=>server.close(r));}
