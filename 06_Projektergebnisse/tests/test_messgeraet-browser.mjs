// R-42 · „Das verschwundene Messgerät“ im Browser: allein, blind geraten, zu zweit auf zwei Geräten
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const url=new URL('../../07_Design/Mockups/Atomwerft.html',import.meta.url).href,bild=process.env.PUG_BILDER;
const b=await chromium.launch(),fehler=[];
const neu=async(width,height)=>{const p=await b.newPage({viewport:{width,height},hasTouch:true,reducedMotion:'reduce'});p.setDefaultTimeout(8000);p.on('pageerror',e=>fehler.push(e.message));p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))fehler.push('Netz '+r.url())});await p.goto(url);await p.tap('#a3');return p};
const passt=async(p,wo)=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('#dc button')].filter(x=>x.offsetParent).every(x=>{const r=x.getBoundingClientRect();return r.height>=44&&r.width>=44&&x.scrollWidth<=x.clientWidth+2})),wo);
const lage=p=>p.evaluate(()=>{if(mode!=='mess')return mode;const a=state.liste[state.i];return{i:state.i,ziel:a.ziel,wert:a.atom[a.ziel],zahlen:a.zahlen,atom:a.atom,akku:state.akku,fertig:state.fertig,an:[...state.an],da:[...state.da],offen:!reicht([...state.an],a.ziel),hilft:[...GROESSEN].find(x=>x!==a.ziel&&messung([...state.an],x,a.ziel)==='noetig')}});
const quiz=async p=>{if(await p.evaluate(()=>mode)==='mess'||await p.evaluate(()=>mode)==='end')return;await p.locator('.quiz .ans button').first().tap();if(!await p.locator('#nx').count())await p.locator('.quiz .ans button:enabled').first().tap();await p.locator('#fb button, .quiz .go, .quiz .big').last().tap()};
try{
 await Promise.all([[1024,768],[768,1024],[390,844]].map(async([w,h])=>{
  const p=await neu(w,h);if(w<500)await p.locator('.schalter').first().tap();await passt(p,'Menü '+w);await p.tap('#messSolo');assert(!/[<>]/.test(await p.locator('.konsole').first().innerText()),'Quelltext in den Anzeigen '+w);
  for(let i=0;i<9;i++){let s=await lage(p);assert.equal(s.i,i);if(bild&&i<6)await p.screenshot({path:`${bild}/m${w}_${i}a.png`,fullPage:true});await passt(p,'Auftrag '+w+' '+i);
   if(s.offen){
    if(i%2){await p.tap(`[data-zahl="${s.wert}"]`);const t=await lage(p);assert(!t.fertig,'Raten darf nie lösen');assert.equal(t.akku,2);assert.equal(await p.locator('.beide .vergleich').count(),2);if(bild)await p.screenshot({path:`${bild}/m${w}_raten.png`,fullPage:true});await passt(p,'Raten '+w)}
    await p.tap('#geraet-'+s.hilft)}
   await p.tap(`[data-zahl="${s.wert}"]`);s=await lage(p);assert(s.fertig);if(bild&&i<2)await p.screenshot({path:`${bild}/m${w}_${i}b.png`,fullPage:true});
   await p.tap('#messWeiter');await quiz(p)}
  assert.equal(await lage(p),'end');assert(/\d+ von 27/.test(await p.locator('.win h2').innerText()));if(bild)await p.screenshot({path:`${bild}/m${w}_ende.png`,fullPage:true});await p.close()}));
 // Ohne Nachdenken: immer die erste Zahl tippen oder immer erst alles einschalten
 const p=await neu(1024,768),punkte=await p.evaluate(()=>{const spiel=(nr,zug)=>{messStart(nr);while(mode==='mess'){while(!state.fertig)zug();if(state.i===8)return state.strom;state.i++;messNeu()}},m=z=>{let s=0;for(let n=100;n<130;n++)s+=spiel(n,z);return s/30};
  return{raten:m(()=>messWahl(wahl(state.liste[state.i].zahlen))),alles:m(()=>{const a=state.liste[state.i],x=[...GROESSEN].find(k=>k!==a.ziel&&!state.an.has(k));x?messAnzeige(x):messWahl(a.atom[a.ziel])}),klug:m(()=>{const a=state.liste[state.i];reicht([...state.an],a.ziel)?messWahl(a.atom[a.ziel]):messAnzeige([...GROESSEN].find(x=>x!==a.ziel&&messung([...state.an],x,a.ziel)==='noetig'))})}});
 console.log('Durchschnittlicher Strom von 27:',JSON.stringify(punkte));assert.equal(punkte.klug,27);assert(punkte.raten<10&&punkte.alles<20);await p.close();
 // Zu zweit mit Nummer 427
 const d=await Promise.all([neu(1024,768),neu(390,844)]);
 for(const [r,q] of d.entries()){await q.locator('.duo summary').tap();await q.fill('#messNr','42');await q.tap('#messPlatz'+'AB'[r]);assert.equal(await q.evaluate(()=>mode),'messMenu');await q.fill('#messNr','427');await q.tap('#messPlatz'+'AB'[r])}
 for(let i=0;i<9;i++){let s=await Promise.all(d.map(lage));assert.deepEqual(s[0].atom,s[1].atom);
  // Dunkles, nötiges Gerät: wer es hat, schaltet ein. Danach trägt die andere Person den Wert ein.
  const holen=async(q,x,wert)=>{await q.tap('#geraet-'+x);await q.fill('#funkwert','99');await q.tap('#funkok');assert(await q.locator('#funkwert').isVisible());if(bild&&i<1)await q.screenshot({path:`${bild}/duo_funk.png`});await q.fill('#funkwert',''+wert);await q.tap('#funkok')};
  for(const [r,q] of d.entries()){
   const t=s[r];
   for(const x of t.an.filter(k=>!t.da.includes(k))){
    // Selbst die richtige Zahl darf den Austausch nicht überspringen.
    await q.tap('[data-zahl="'+t.wert+'"]');
    assert.equal((await lage(q)).fertig,false);
    assert.equal((await lage(q)).akku,3);
    assert.equal(await q.evaluate(()=>document.activeElement.id),'geraet-'+x);
    await holen(q,x,t.atom[x]);
   }
  }
  if(s[0].offen){const x=s[0].hilft,wer=await d[0].evaluate(x=>messMein(x),x)?0:1;await d[wer].tap('#geraet-'+x);await holen(d[1-wer],x,s[0].atom[x])}
  for(const [r,q] of d.entries()){s=await lage(q);for(const x of s.an)if(!s.da.includes(x))await holen(q,x,s.atom[x]);if(bild&&i===3)await q.screenshot({path:`${bild}/duo${r}.png`,fullPage:true});await passt(q,'Duo '+r+' '+i);assert.equal((await lage(q)).akku,3);await q.tap(`[data-zahl="${s.wert}"]`)}
  const z=await Promise.all(d.map(q=>q.locator('.tor p b').innerText()));
  await d[0].fill('#torzahl',z[0]);await d[0].tap('#messWeiter');assert.equal((await lage(d[0])).i,i);
  for(const [r,q] of d.entries()){if(bild&&!i)await q.screenshot({path:`${bild}/duo_tor${r}.png`,fullPage:true});await q.fill('#torzahl',z[1-r]);await q.tap('#messWeiter');await quiz(q)}}
 for(const q of d){assert.equal(await lage(q),'end');assert.equal(await q.locator('.win h2').innerText(),'27 von 27 Strom gespart')}
 assert.deepEqual(fehler,[]);console.log('Messgerät bestanden: drei Größen, Raten löst nie, zwei Geräte mit Nummer 427.');
}finally{await b.close()}
