// R-42 · Regeln des Modus „Das verschwundene Messgerät“ (Atomwerft), ohne Browser
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const h=readFileSync(new URL('../../07_Design/Mockups/Atomwerft.html',import.meta.url),'utf8');
const code=h.slice(h.indexOf('// MESSREGELN-ANFANG'),h.indexOf('// MESSREGELN-ENDE'));
const R=new Function(code+';return{GROESSEN,SORTEN,folgt,reicht,gegenbeispiel,auftraege,meineAnzeigen,funkzahl,messung}')();
for(const s of R.SORTEN){assert(![9,15,16].includes(s.p),'Zahlen der Lernzielkontrolle');assert.equal(s.e,s.p);assert.equal(s.a,s.p+s.n);assert(s.n>=0&&s.p<=18)}
// Lösbarkeit gegen vollständiges Durchprobieren aller denkbaren neutralen Atome
const alle=[];for(let p=1;p<9;p++)for(let n=1;n<9;n++)alle.push({p,n,e:p,a:p+n});
for(let m=1;m<15;m++){const b=[...R.GROESSEN].filter((_,i)=>m>>i&1);for(const z of R.GROESSEN){if(b.includes(z))continue;
 const eindeutig=alle.every(x=>alle.every(y=>!b.every(k=>x[k]===y[k])||x[z]===y[z]));assert.equal(R.reicht(b,z),eindeutig,b+'>'+z)}}
let offen=0,gesamt=0;const arten=new Set();
const nummern=[...Array(900).keys()].map(i=>i+100).concat([...Array(3000).keys()].map(i=>1000+i*271));
for(const nr of nummern){const l=R.auftraege(nr);assert.equal(l.length,9);assert.deepEqual(l,R.auftraege(nr));
 assert.equal(new Set(l.map(a=>a.atom.p)).size,9,'Element doppelt');
 for(let k=0;k<3;k++){const o=l.slice(k*3,k*3+3).filter(a=>!R.reicht(a.bekannt,a.ziel)).length;assert(o===1||(k&&o===2))}
 l.forEach((a,i)=>{gesamt++;arten.add(a.bekannt.join('')+a.ziel);
  assert.equal(a.zahlen.length,4);assert.equal(new Set(a.zahlen).size,4);assert(a.zahlen.includes(a.atom[a.ziel]));assert(a.zahlen.every(x=>x>0));
  if(!R.reicht(a.bekannt,a.ziel)){offen++;const g=R.gegenbeispiel(a.atom,a.bekannt,a.ziel);assert(g&&g.every(s=>a.zahlen.includes(s[a.ziel])));
   const dunkel=[...R.GROESSEN].filter(x=>x!==a.ziel&&!a.bekannt.includes(x));assert(dunkel.some(x=>R.messung(a.bekannt,x,a.ziel)==='noetig'),'keine Messung hilft')}
  // Zu zweit: zusammen alles, nichts doppelt
  const A=R.meineAnzeigen(a,i,0),B=R.meineAnzeigen(a,i,1);assert.equal(new Set([...A,...B]).size,3);assert.equal(A.length+B.length,3);
  if(a.bekannt.length===2)assert(A.some(x=>a.bekannt.includes(x))&&B.some(x=>a.bekannt.includes(x)),'eine Person sieht schon alles');
  assert.notEqual(R.funkzahl(nr,i,0),R.funkzahl(nr,i,1))})}
console.log(`Messgerät-Regeln bestanden: ${nummern.length} Spiele, ${gesamt} Aufträge, ${arten.size} Aufgabenarten, ${Math.round(100*offen/gesamt)} % offen.`);
