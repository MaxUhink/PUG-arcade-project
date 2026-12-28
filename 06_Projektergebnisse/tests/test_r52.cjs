// R-52 · lokale Chromium-Prüfung mit Playwright. Optional CHROMIUM_PFAD setzen.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {join,resolve}=require('node:path'),{pathToFileURL}=require('node:url');
const ort=resolve(__dirname,'../../07_Design/Mockups');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PFAD});
 try{
  const p=await b.newPage({hasTouch:true,viewport:{width:768,height:1024},reducedMotion:'reduce'});
  const fehler=[],netz=[];
  p.setDefaultTimeout(5000);
  p.on('pageerror',e=>fehler.push(e.message));
  p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith('https://test.invalid/'))netz.push(r.url())});
  await p.addInitScript(()=>{
   window.texte=[];
   const f=CanvasRenderingContext2D.prototype.fillText;
   CanvasRenderingContext2D.prototype.fillText=function(t,...a){
    if(this.canvas.width===1240)window.texte.push(t);
    return f.call(this,t,...a);
   };
  });
  const lade=name=>p.goto(pathToFileURL(join(ort,name+'.html')).href);
  async function pdf(knopf='[data-nachweis]'){
   await p.evaluate(()=>window.texte=[]);
   await p.locator(knopf).first().tap();
   for(const [id,x] of [['vorname','Test'],['nachname','Muster'],['klasse','8b']]){
    const feld=p.locator('#nw-'+id);
    assert.equal(await feld.inputValue(),'');
    await feld.fill(x);
   }
   await p.locator('.nw [data-weiter]').tap();
   await p.locator('.nw a[download]').waitFor();
   const text=await p.evaluate(()=>window.texte.join(' '));
   await p.getByRole('button',{name:'Zurück zum Spiel'}).tap();
   return text;
  }
  await lade('Schatzkammer');
  for(const teil of [0,1]){
   const fragen=await p.evaluate(teil=>{
    if(!teil){basis(['P-01a']);document.querySelector('.ans button').click()}
    const ids=uebIds(teil);basis(ids);
    for(const id of ids){document.querySelector('.ans button').click();document.querySelector('.ans button:enabled')?.click();document.querySelector('#nx').click()}
    return ids.map(id=>POOL.find(q=>q[0]===id)[1]);
   },teil);
   const t=await pdf();
   assert.equal((t.match(/Gewählt ·/g)||[]).length,11);
   assert.equal((t.match(/von 11 richtig/g)||[]).length,1);
   assert.equal((t.match(/ · (Richtig|Noch üben)/g)||[]).length,11);
   assert.equal((t.match(/ · Richtig/g)||[]).length,Number(t.match(/(\d+) von 11 richtig/)[1]));
   assert(!t.includes('von 22 richtig'));
   for(const q of fragen)assert(t.includes(q.slice(0,20)),q);
  }
  // Ein Edelstein über einem fertigen Spiel darf dessen PDF nicht verändern.
  await lade('Atomwerft');
  await p.evaluate(()=>{
   quizBegin([POOL[0]]);document.querySelector('.ans button').click();document.querySelector('.ans button:enabled')?.click();document.querySelector('#nx').click();
   steinFrage(2,[POOL.find(q=>q[0]==='P-02a')]);
   document.querySelector('.popup .ans button').click();document.querySelector('.popup .ans button:enabled')?.click();document.querySelector('.popup .fb button').click();
  });
  assert.match(await pdf('.popup [data-nachweis]'),/Edelstein-Übung/);
  await p.locator('.popup [data-zu]').last().tap();
  const t=await pdf();assert.match(t,/Übungsrunde/);assert.doesNotMatch(t,/Edelstein-Übung/);
  assert.equal((t.match(/Gewählt ·/g)||[]).length,1);
  console.log('OK Abbruch, 2 × 11, Edelstein und Rückkehr, Namen gelöscht');
  await lade('Periodensystem');
  await p.evaluate(()=>{
   document.querySelector('#b1').click();document.querySelector('#ue').click();
   for(let i=0;i<10;i++){antwort(spiel.l[i][2].z);document.querySelector('#wt').click()}
  });
  assert.match(await pdf('#d [data-nachweis]'),/10 von 10 richtig/);
  await lade('Labor-Expedition');
  await p.evaluate(()=>{
   document.querySelector('#blindlos').click();
   const klick=k=>document.querySelector(k).click();
   for(const [w,g] of [['','sauber'],['neu','schmutz'],['','sauber'],['offen','spur']]){
    const flames=[...document.querySelectorAll('#blind .flame')];
    const c=['li','na','k'][flames.slice(2).findIndex(f=>f.style.cssText===flames[1].style.cssText)];
    klick('[data-w="'+(w||c)+'"]');klick('[data-g="'+g+'"]');klick('#b-pruefen');
    document.querySelector('#b-weiter')?.click();
   }
  });
  const bl=await pdf('#blind [data-nachweis]');
  assert.match(bl,/4 von 4 Entscheidungen/);assert.match(bl,/Fall 2 · Wiederholung/);assert.match(bl,/Belege reichen nicht/);
  console.log('OK zehn Suchaufgaben, Blindprobe mit vier Entscheidungen');
  await p.route('https://test.invalid/**',r=>{
   const pfad=new URL(r.request().url()).pathname;
   if(pfad==='/spiele/Kernradar.html')return r.fulfill({path:join(ort,'Kernradar.html'),contentType:'text/html; charset=utf-8'});
   if(pfad==='/lernpass-kern.js')return r.fulfill({path:join(ort,'plattform/public/lernpass-kern.js'),contentType:'text/javascript; charset=utf-8'});
   return r.abort();
  });
  await p.goto('https://test.invalid/spiele/Kernradar.html#lernpass');
  await p.locator('#lpstart').tap();
  for(let i=0;i<2;i++){await p.locator('.ans button').first().tap();if(!await p.locator('#nx').count())await p.locator('.ans button:enabled').first().tap();await p.locator('#nx').tap()}
  const lp=await pdf();assert.match(lp,/Lernpass/);assert.equal((lp.match(/Gewählt ·/g)||[]).length,2);
  assert.deepEqual(fehler,[]);assert.deepEqual(netz,[]);
  console.log('OK Lernpass mit Originalmodul, keine externen HTTP-Anfragen');
 }finally{await b.close()}
})();
