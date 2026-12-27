const assert=require('node:assert/strict'),B=require('./blindprobe.js');
for(const a of [0,1,2])for(const b of [0,1,2]){
 const z=[a,b];
 const s=B.neu(z);
 // unnötige Nachprüfung kostet nichts, Raten mit falscher Begründung zählt
 assert.equal(B.urteil(s,'neu','sauber').ohneFehler,true);assert.equal(s.fehler,0);
 assert.equal(B.urteil(s,B.loesung(s).wahl,'kraeftig').ok,false);assert.equal(s.fall,0);
 assert(B.urteil(s,B.loesung(s).wahl,'sauber').ok);assert.equal(s.fall,1);assert.equal(s.erst,0);
 assert.equal(B.bilder(s).leer,'na');assert.equal(B.urteil(s,'na','sauber').ok,false);
 const r=B.urteil(s,'neu','schmutz');assert(r.ok&&r.stufe);assert.equal(B.bilder(s).leer,'leer');assert.equal(B.bilder(s).x[0],s.x[1]);
 assert(B.urteil(s,s.x[1],'sauber').ok);assert.equal(s.fall,2);
 assert.equal(B.bilder(s).nachpruefbar,false);assert.equal(B.urteil(s,'neu','spur').ok,false);
 assert(B.urteil(s,'offen','spur').ok);assert(s.fertig);assert.equal(s.erst,2);
}
// Zweimal falsch: Auflösung, dann geht es weiter
const s=B.neu();B.urteil(s,'na','kraeftig');assert(B.urteil(s,'na','kraeftig').text.startsWith('Auflösung'));assert.equal(s.fall,1);
for(const a of [0,1,2])for(const b of [0,1,2]){
 const s=B.neu([a,b]);
 for(let i=0;i<4;i++){const l=B.loesung(s);assert(B.urteil(s,l.wahl,l.grund).ok);}
 assert(s.fertig);assert.equal(s.erst,4);
}
const falsch=B.neu();B.urteil(falsch,'k','kraeftig');assert(B.urteil(falsch,'k','kraeftig').aufloesung);
assert.equal(falsch.fall,1);B.urteil(falsch,'na','kraeftig');const r=B.urteil(falsch,'na','kraeftig');assert(r.aufloesung&&r.stufe);assert.equal(B.bilder(falsch).leer,'leer');
console.log('Blindprobe-Regeltest bestanden: 9 Kombinationen, volle Punktzahl, Irrtum und Auflösung.');
