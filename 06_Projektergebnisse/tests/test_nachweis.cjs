// R-51: Ergebnisnachweis in allen Lernspielen. Aufruf: NODE_PATH=$(npm root -g) node test_nachweis.cjs [Ausgabeordner]
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const ORT=path.resolve(__dirname,'../../07_Design/Mockups'),AUS=process.argv[2]||fs.mkdtempSync(path.join(os.tmpdir(),'nachweis-'));
// Spielende je Spiel über die spieleigene Abschlussfunktion
const ENDE={
 Atomwerft:`finish('Das verschwundene Messgerät','20 von 27 Strom gespart',T('Lange Fassung.','Kurze Fassung.'),()=>{})`,
 Elementrennen:`start();finish()`,
 Kernradar:`start();ende()`,
 Schalendreher:`start('reise');ende()`,
 Periodensystem:`fall={erst:7,quizOk:2,quiz:3,i:9};detektivEnde()`,
};
(async()=>{// Ohne UTF-8-Umgebung benennt Chromium Downloads mit Umlauten in "download" um
 const b=await chromium.launch({env:{...process.env,LANG:'C.UTF-8',LC_ALL:'C.UTF-8'}});const fehler=[];
 for(const spiel of ['Atomwerft','Elementrennen','Kernradar','Modellstudio','Periodensystem','Schalendreher','Schatzkammer','Sternenschmiede','Labor-Expedition']){
  const p=await b.newPage({viewport:{width:768,height:1024},hasTouch:true,acceptDownloads:true,reducedMotion:'reduce'}),err=[];p.on('pageerror',e=>err.push(e.message));p.setDefaultTimeout(8000);
  try{
  await p.goto('file://'+path.join(ORT,spiel+'.html'));await p.waitForTimeout(600);
  let weg;
  if(await p.locator('[data-ueb]').count()){// echte Übungsrunde durchklicken: zählt Quizfragen und endet mit dem Knopf
   await p.evaluate(()=>document.querySelector('[data-ueb]').click());
   for(let i=0;i<30&&!await p.locator('[data-nachweis]').count();i++){await p.locator('.ans button').first().click();if(!await p.locator('#nx').count())await p.locator('.ans button:enabled').first().click();await p.locator('#nx').click()}
   weg='Übungsrunde';
  }else if(spiel==='Atomwerft'){await p.evaluate(ENDE.Atomwerft);weg='Spielende'}
  else{await p.evaluate(()=>{Nachweis.antwort('Familien',true);document.body.insertAdjacentHTML('beforeend','<div style="position:fixed;top:0;left:0;z-index:9999">'+Nachweis.knopf({zeilen:[['Probe','Knopf im Test eingesetzt']]})+'</div>')});weg='Knopf eingesetzt'}
  const knopf=p.locator('[data-nachweis]').first();await knopf.scrollIntoViewIfNeeded();assert((await knopf.boundingBox()).height>=44,'Knopf zu klein');await knopf.click();
  await p.locator('dialog.nw [data-weiter]').click();assert.match(await p.locator('.nw-fehler').innerText(),/alle drei/);
  await p.locator('#nw-vorname').pressSequentially('Zoë Marie');await p.locator('#nw-nachname').pressSequentially('Müller-Özdemir');await p.locator('#nw-klasse').pressSequentially('8b');
  await p.locator('dialog.nw [data-weiter]').click();await p.locator('dialog.nw img').first().waitFor();
  const [d]=await Promise.all([p.waitForEvent('download'),p.getByRole('link',{name:'PDF speichern'}).click()]);
  assert.equal(d.suggestedFilename(),`PUG_${spiel}_Müller-Özdemir_Zoë-Marie.pdf`);
  const ziel=path.join(AUS,spiel+'.pdf');await d.saveAs(ziel);const pdf=fs.readFileSync(ziel);assert(pdf.subarray(0,8).toString()==='%PDF-1.4'&&pdf.length>30000&&pdf.length<2e6,'PDF-Größe '+pdf.length);
  assert.equal(await p.evaluate(()=>JSON.stringify({...localStorage}).includes('zdemir')),false,'Name gespeichert');
  await p.getByRole('button',{name:'Zurück zum Spiel'}).click();assert.equal(await p.locator('dialog.nw').count(),0);
  // Echtes Spielende mit den Ergebniszeilen
  if(ENDE[spiel]){await p.goto('file://'+path.join(ORT,spiel+'.html'));await p.waitForTimeout(600);await p.evaluate(ENDE[spiel]);assert(await p.locator('[data-nachweis]').count()>0,'kein Knopf am Spielende')}
  assert.deepEqual(err,[]);console.log('ok',spiel,weg,ENDE[spiel]?'+ Spielende':'',pdf.length);
  }catch(e){fehler.push(spiel);console.log('FEHLER',spiel,e.message.slice(0,400),err.slice(0,2))}
  await p.close();
 }
 // Eingebettet ohne Rechte (Anhang einer Lernplattform): kein Download, nur Bild
 const p=await b.newPage();await p.route('http://t.local/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:r.request().url().endsWith('/g')?fs.readFileSync(path.join(ORT,'Schalendreher.html'),'utf8'):'<iframe sandbox="allow-scripts allow-modals" src="/g" style="width:700px;height:850px"></iframe>'}));
 await p.goto('http://t.local/');await p.waitForTimeout(1000);const f=p.frames()[1];await f.evaluate(()=>Nachweis.oeffne());
 for(const [id,w] of [['vorname','A'],['nachname','B'],['klasse','7a']])await f.locator('#nw-'+id).fill(w);
 await f.locator('dialog.nw [data-weiter]').click();await f.locator('dialog.nw img').first().waitFor();assert.equal(await f.getByRole('link',{name:'PDF speichern'}).count(),0);assert.match(await f.locator('dialog.nw').innerText(),/Bildschirmfoto/);console.log('ok Sandbox');
 await b.close();console.log('PDFs in',AUS);assert.deepEqual(fehler,[]);
})();
