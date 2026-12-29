// R-46 · Tippt sich zufällig durch jedes Spiel und misst nach jedem Tipp den Kontrast aller sichtbaren Texte.
// Aufruf: node test_kontrast.mjs [Spiel …]   Mindestwerte nach WCAG AA: 4,5:1, große Schrift 3:1.
// Umgebung: SCHRITTE (70), SAMEN (17), BREITE (1024).
// Grenzen: Text auf Fotos, Canvas und SVG wird übersprungen, halb durchsichtige Flächen werden über den Hintergrund gerechnet.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const alle=['Modellstudio','Sternenschmiede','Schalendreher','Kernradar','Atomwerft','Elementrennen','Periodensystem','Schatzkammer','Labor-Expedition'];
const spiele=process.argv.slice(2).length?process.argv.slice(2):alle,SCHRITTE=+process.env.SCHRITTE||70;
function messen(){
 const farbe=s=>{const m=s.match(/rgba?\(([^)]+)\)/);if(!m)return null;const [r,g,b,a=1]=m[1].split(/[ ,/]+/).map(Number);return[r,g,b,a]};
 const ueber=(o,u)=>[0,1,2].map(i=>o[i]*o[3]+u[i]*(1-o[3])).concat(1);
 const hell=c=>{const f=c.slice(0,3).map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*f[0]+.7152*f[1]+.0722*f[2]};
 const kontrast=(a,b)=>{const [x,y]=[hell(a),hell(b)].sort((p,q)=>q-p);return(x+.05)/(y+.05)};
 // Senkrechter Verlauf: nur die Farben hinter dem Text zählen, sonst der ungünstigste Wert.
 const verlauf=(bild,v,kasten,k)=>{if(!/^linear-gradient\((180deg, )?rgb/.test(bild)||bild.includes('),  linear')||(bild.match(/gradient/g)||[]).length>1)return v;
  const teile=bild.slice(16,-1).match(/rgba?\([^)]+\)( [\d.]+%)?/g);if(teile.length!==v.length)return v;
  const orte=teile.map((s,i)=>{const m=s.match(/([\d.]+)%$/);return m?+m[1]/100:i/(v.length-1)});
  const bei=y=>{let i=orte.findIndex(o=>o>=y);if(i<0)return v.at(-1);if(!i)return v[0];const a=(y-orte[i-1])/((orte[i]-orte[i-1])||1);return v[i].map((c,j)=>v[i-1][j]*(1-a)+c*a)};
  return[bei((k.top-kasten.top)/kasten.height),bei((k.bottom-kasten.top)/kasten.height)]};
 const fehler=[],lauf=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(lauf.nextNode()){
  const n=lauf.currentNode,e=n.parentElement;if(!n.data.trim()||e.closest('svg,script,style,[aria-hidden=true],:disabled,[inert]'))continue;
  const r=document.createRange();r.selectNodeContents(n);const k=r.getBoundingClientRect();
  if(k.width<3||k.height<3||!e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true}))continue;
  const c=getComputedStyle(e),vorn=farbe(c.color);if(!vorn||c.webkitTextFillColor==='rgba(0, 0, 0, 0)')continue;
  const schichten=[];let grund=null;
  for(let x=e;x;x=x.parentElement){const s=getComputedStyle(x);if(+s.opacity<.95){grund='x';break}
   if(s.backgroundImage.includes('url(')){grund='x';break}
   const v=s.backgroundImage==='none'?[]:(s.backgroundImage.match(/rgba?\([^)]+\)/g)||[]).map(farbe),b=farbe(s.backgroundColor);
   if(v.length&&v.every(f=>f[3]>.97)){grund=verlauf(s.backgroundImage,v,x.getBoundingClientRect(),k);break}
   if(v.length&&b[3]<=.97){grund='x';break}
   if(b&&b[3]>.97){grund=[b];break}
   if(b&&b[3]>0)schichten.push(b);
   if(x.parentElement&&(document.querySelector('canvas')||x.parentElement.querySelector(':scope>img'))&&['absolute','fixed'].includes(s.position)){grund='x';break}}
  if(grund==='x'||!grund)continue;
  const w=Math.min(...grund.map(g=>{for(const s of [...schichten].reverse())g=ueber(s,g);return kontrast(ueber(vorn,g),g)}));
  const px=parseFloat(c.fontSize),gross=px>=24||px>=18.66&&+c.fontWeight>=700;
  if(w<(gross?3:4.5)-.05)fehler.push([(e.tagName+'.'+e.className+' in '+e.parentElement.tagName+'.'+(e.parentElement.className||e.parentElement.id)).slice(0,110),w.toFixed(2),c.color,n.data.trim().slice(0,50)]);
 }
 return fehler;
}
const b=await chromium.launch(),funde=new Map(),gelesen={};
await Promise.all(spiele.map(async(spiel,nr)=>{
 let z=nr*7919+(+process.env.SAMEN||17);const zufall=n=>(z=(z*1103515245+12345)%2147483648)%n;
 const p=await b.newPage({viewport:{width:+process.env.BREITE||1024,height:768},reducedMotion:'reduce'});p.setDefaultTimeout(1500);p.on('dialog',d=>d.dismiss());
 const laden=async()=>{await p.goto(new URL('../../07_Design/Mockups/'+spiel+'.html',import.meta.url).href+(spiel==='Labor-Expedition'?'#probe-x':''));await p.waitForTimeout(400)};
 await laden();let texte=new Set();
 for(let i=0;i<SCHRITTE;i++){
  if(i&&i%25===0)await laden();
  for(const f of await p.evaluate(messen))funde.set(spiel+' '+f[0]+f[2],[spiel,...f]);
  (await p.evaluate(()=>document.body.innerText)).split('\n').forEach(t=>texte.add(t));
  const k=await p.evaluateHandle(r=>{const l=[...document.querySelectorAll('button:not(:disabled),summary,[role=button]')].filter(x=>x.checkVisibility({checkVisibilityCSS:true})&&!/beenden|Übersicht|Pause|Protokoll|speichern|laden/i.test(x.textContent));return l[r%l.length]},zufall(1e6));
  await k.evaluate(x=>x?.click()).catch(()=>{});
  // Pflichttexte ausfüllen, damit das Labor weitergeht
  await p.evaluate(()=>document.querySelectorAll('textarea').forEach(t=>{if(t.checkVisibility()&&!/X/.test(t.value)){t.value='Welche Farbe zeigt Probe X beim Vergleich?';t.dispatchEvent(new Event('input'))}}));
  await p.waitForTimeout(220);
 }
 gelesen[spiel]=texte.size;await p.close();
}));
await b.close();
for(const f of [...funde.values()].sort())console.log(f.join(' | '));
console.log('Verschiedene Textzeilen:',JSON.stringify(gelesen));
assert.equal(funde.size,0,funde.size+' zu blasse Texte');
console.log('Kontrast bestanden');
