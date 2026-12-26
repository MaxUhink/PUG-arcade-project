// R-28 · Claude · 26.12.2026 · node test-modellstudio-regeln.mjs
import assert from 'node:assert/strict';
import * as M from '../gemeinsam/modellstudio-regeln.mjs';
let samen=1;const zufall=()=>(samen=(samen*16807)%2147483647)/2147483647;
const ids=n=>Array.from({length:n},(_,i)=>'p'+i);
// falsch: Saal mit der erfundenen Idee, null schaltet sie für Einzelprüfungen ab, 'zufall' lässt sie wie im Spiel
const neu=(n,modus,falsch=null)=>{const g=M.neu(ids(n),{modus,zufall});if(falsch!=='zufall')for(const c of g.crews)c.falschSaal=falsch;M.start(g);return g};
const crew=g=>g.crews[0],hat=(g,c,r)=>c.ids.find(id=>g.leute.get(id).da&&M.msRollen(g,c,id).includes(r));
const zug=(g,id,m)=>M.zug(g,id,{nr:M.msCrewVon(g,id).schritt,...m});

// Teamgrößen: alle sind verteilt, niemand allein, nie mehr als drei
for(let n=2;n<=40;n++){const g=M.neu(ids(n),{zufall});assert.equal(g.crews.flatMap(c=>c.ids).length,n);assert(g.crews.every(c=>c.ids.length===2||c.ids.length===3),'Teams bei '+n)}
// Fachlogik: Je Saal trennt genau ein Versuch, und dort verliert das alte Modell
M.MS_SAELE.forEach((s,i)=>{const t=s.angebot.filter(v=>M.msTrennt(i,v));assert.equal(t.length,1);assert.equal(M.msUrteil(i,t[0]),'alt');for(const v of s.angebot)if(v!==t[0])assert.equal(M.msUrteil(i,v),'keins');
 let ok=0;for(let p=0;p<3;p++)for(let e=0;e<4;e++)if(M.msBauplan(i,p,e)==='ok')ok++;assert.equal(ok,1)});
// Alle drei Aufgaben sind immer vergeben, auch zu zweit, allein und nach Ausfall
for(const n of[1,2,3]){const g=neu(n);for(let s=0;s<3;s++){crew(g).saal=s;for(const r of[0,1,2])assert(hat(g,crew(g),r))}}
{const g=neu(3),c=crew(g),weg=hat(g,c,0);M.da(g,weg,false);assert(!hat(g,c,0));M.takt(g,10001);assert(hat(g,c,0),'Aufgabe geht nach zehn Sekunden weiter')}
// Getrenntes Wissen: Labor sieht keine Vorhersagen, Modellbau und Redaktion sehen kein Ergebnis
{const g=neu(3),c=crew(g),[l,b,r]=[0,1,2].map(x=>hat(g,c,x));let s=M.sicht(g,l);assert(s.angebot&&!s.vorAlt&&!s.vorNeu);s=M.sicht(g,b);assert(s.vorAlt&&!s.vorNeu&&!s.angebot);s=M.sicht(g,r);assert(s.vorNeu&&!s.vorAlt&&!s.angebot);
 assert.equal(zug(g,b,{art:'test',v:'roehre'}),false);assert.equal(zug(g,l,{art:'test',v:'folie'}),false);
 assert(zug(g,l,{art:'test',v:'wiegen'}));assert(!M.sicht(g,b).ergebnis&&!M.sicht(g,r).ergebnis&&M.sicht(g,l).ergebnis);
 assert(zug(g,r,{art:'urteil',u:'keins'}));assert.equal(c.phase,'test');assert.equal(zug(g,l,{art:'test',v:'wiegen'}),false);
 assert(!M.zug(g,l,{art:'test',v:'roehre',nr:c.schritt-1}),'veralteter Tipp')}
const spieleSaal=(g,c)=>{const i=c.saal,v=M.MS_SAELE[i].angebot[0];assert(zug(g,hat(g,c,0),{art:'test',v}));assert(zug(g,hat(g,c,2),{art:'urteil',u:'alt'}));assert(zug(g,hat(g,c,1),{art:'bau',...M.MS_MODELLE[i+1]}));
 for(const id of c.ids){assert(M.zug(g,id,{art:'quiz',nr:c.schritt,ok:true}));assert(!M.zug(g,id,{art:'quiz',nr:c.schritt,ok:true}))}
 const nr=c.schritt;for(const id of c.ids)M.zug(g,id,{art:'weiter',nr})};
const bediene=(g,c)=>{const z=c.besuch.ziel,nr=c.schritt;for(const id of c.ids)M.zug(g,id,{art:'wahl',m:z,nr});assert.equal(c.phase,'antwort');const n2=c.schritt;for(const id of c.ids)M.zug(g,id,{art:'weiter',nr:n2})};
// Vollständige Partien
for(const n of[1,2,3,7,30]){const g=neu(n);for(const c of g.crews){for(let i=0;i<3;i++)spieleSaal(g,c);assert.deepEqual(c.sterne,[3,3,3]);for(let i=0;i<5;i++)bediene(g,c);assert.equal(c.phase,'fertig')}assert.equal(g.phase,'ende');assert.equal(M.tafel(g).besucher,g.crews.length*5)}
// Besucher: Die Lösung ist immer die höchste verlangte Stufe, alle vier Modelle kommen vor, keine Karte doppelt
{const g=neu(3,'besuch'),c=crew(g),z=[0,0,0,0];for(let i=0;i<4;i++){z[c.besuch.ziel]++;assert.equal(Math.max(...c.besuch.karten.map(k=>+k[0])),c.besuch.ziel);assert.equal(new Set(c.besuch.karten).size,3);
  for(const id of c.ids)assert.equal(M.sicht(g,id).karten.filter(Boolean).length,1);bediene(g,c)}assert.deepEqual(z,[1,1,1,1])}
// Uneinigkeit löst nichts aus, falsche Wahl wird begründet
{const g=neu(3,'besuch'),c=crew(g);const z=c.besuch.ziel;zug(g,c.ids[0],{art:'wahl',m:z});zug(g,c.ids[1],{art:'wahl',m:(z+1)%4});zug(g,c.ids[2],{art:'wahl',m:z});assert.equal(c.phase,'besuch');assert.equal(c.besuch.fehler,0);
 const f=(z+1)%4,nr=c.schritt;for(const id of c.ids)M.zug(g,id,{art:'wahl',m:f,nr});assert.equal(c.besuch.fehler,1);assert.equal(c.meldung.grund,f>z?'zuviel':'zuwenig')}
// Trennung beim Abstimmen und beim Weiter blockiert nicht
{const g=neu(3,'besuch'),c=crew(g),z=c.besuch.ziel;M.da(g,c.ids[2],false);zug(g,c.ids[0],{art:'wahl',m:z});zug(g,c.ids[1],{art:'wahl',m:z});assert.equal(c.phase,'besuch');M.takt(g,10001);assert.equal(c.phase,'antwort');zug(g,c.ids[0],{art:'weiter'});M.takt(g,45001);assert.equal(c.phase,'besuch')}
// Später dazu, entfernen, Tipp und Geschenk
{const g=neu(3),c=crew(g);assert(M.dazu(g,'neu'));assert.equal(g.crews.length,1);assert(M.sicht(g,'neu').rollen.length===1);M.weg(g,'neu');
 assert(zug(g,hat(g,c,0),{art:'tipp'}));assert.equal(c.weg.length,1);assert(!M.msTrennt(0,c.weg[0]));assert.equal(zug(g,hat(g,c,0),{art:'tipp'}),false);assert(M.geschenk(g));assert.equal(c.tipps,1)
 for(const id of[...c.ids])M.weg(g,id);assert.equal(g.crews.length,0)}
// Raten: Wer blind tippt, macht viele Fehler
const blind=(k,modus)=>{let f=0,sterne=0,sofort=0;for(let x=0;x<k;x++){const g=neu(3,modus,'zufall'),c=crew(g);let n=0;while(c.phase!=='fertig'&&n++<5000){const w=a=>a[Math.floor(zufall()*a.length)];
  if(c.phase==='test')zug(g,hat(g,c,0),{art:'test',v:w(c.angebot)});else if(c.phase==='pruefen')zug(g,hat(g,c,2),{art:'urteil',u:w(['alt','neu','keins'])});else if(c.phase==='bauen')zug(g,hat(g,c,1),{art:'bau',plus:w([0,1,2]),el:w([0,1,2,3])});
  else if(c.phase==='besuch'){const m=w([0,1,2,3]),nr=c.schritt;for(const id of c.ids)M.zug(g,id,{art:'wahl',m,nr})}else{const nr=c.schritt;for(const id of c.ids)M.zug(g,id,{art:'weiter',nr})}}
  assert.equal(c.phase,'fertig');sterne+=c.sterne.reduce((a,b)=>a+b,0);sofort+=c.sofort}return[sterne/k,sofort/k].map(x=>x.toFixed(2))};
console.log('Blindes Tippen, im Mittel: Sterne von 9 und Besucher von 5 beim ersten Versuch',blind(1000,'ausstellung'));
// Unsinnige Nachrichten
{const g=neu(3);for(const m of[{},{art:'x'},{art:'bau',plus:'1',el:null},{art:'test',v:'__proto__'},{art:'wahl',m:-1},{art:'quiz',ok:1}])for(const id of g.leute.keys())assert.equal(zug(g,id,m),false);assert.equal(M.zug(g,'fremd',{art:'test'}),false)}
// ChatGPT, R-28: Regressionen der Gegenprüfung.
{const g=neu(3);assert.equal(M.takt(g,13*60000-1),false);assert(!M.tafel(g).knapp);assert(M.takt(g,1));assert(M.tafel(g).knapp&&M.sicht(g,crew(g).ids[0]).knapp);assert.equal(M.takt(g,2*60000-1),false);assert.equal(g.phase,'spiel');
 assert(M.takt(g,1));assert.equal(g.phase,'ende');assert.equal(g.endgrund,'zeit');assert.equal(g.ms,900000);
 assert.equal(crew(g).phase,'teilstand');assert.equal(M.tafel(g).minuten,15);
 assert.equal(M.sicht(g,crew(g).ids[0]).stand,0);assert(!zug(g,crew(g).ids[0],{art:'test',v:'roehre'}));
 assert(!M.dazu(g,'spaet'));assert(M.sicht(g,'spaet').spaet);}
{const g=neu(6);for(const id of [...crew(g).ids])M.weg(g,id);for(let i=0;i<3;i++)M.dazu(g,'spaet'+i);
 assert.equal(new Set(g.crews.map(c=>c.nr)).size,g.crews.length);}
{const g=neu(3),c=crew(g);zug(g,hat(g,c,0),{art:'test',v:'roehre'});zug(g,hat(g,c,2),{art:'urteil',u:'alt'});zug(g,hat(g,c,1),{art:'bau',plus:1,el:1});const id=c.ids[0];
 assert(!M.zug(g,id,{art:'quiz',nr:c.schritt-1,ok:true}));assert(!M.zug(g,id,{art:'quiz',ok:true}));assert.equal(c.tipps,1);
 assert(zug(g,id,{art:'quiz',ok:true}));assert.equal(c.tipps,2);}
{const g=neu(6,'besuch'),a=crew(g);for(let i=0;i<5;i++)bediene(g,a);assert.equal(a.phase,'fertig');assert.equal(g.phase,'spiel');
 // Claude: Fertige Teams üben freiwillig weiter. Das Ergebnis bleibt, und die Klasse wartet nicht auf sie.
 const b=g.crews[1];assert(!zug(g,b.ids[0],{art:'mehr'}));assert(zug(g,a.ids[0],{art:'mehr'}));assert.equal(a.phase,'besuch');assert(M.sicht(g,a.ids[0]).extra);assert.equal(M.tafel(g).crews[0].schritt,'fertig');
 bediene(g,a);assert.deepEqual([a.bedient,a.sofort],[5,5]);M.dazu(g,'neu');assert(b.ids.includes('neu'));
 for(let i=0;i<5;i++)bediene(g,b);assert.equal(g.phase,'ende');assert.equal(g.endgrund,'fertig');assert.equal(a.phase,'fertig');assert.equal(M.tafel(g).besucher,10)}
{const g=neu(6,'besuch'),a=crew(g);for(let i=0;i<5;i++)bediene(g,a);zug(g,a.ids[0],{art:'mehr'});M.takt(g,900000);assert.equal(a.phase,'fertig');assert.equal(g.crews[1].phase,'teilstand')}
// Falsche neue Idee: genau ein Versuch entscheidet, das alte Modell besteht alle, danach folgt der normale Saal ohne Sternverlust
M.MS_FALSCH.forEach((f,i)=>{const v=Object.keys(f),t=v.filter(x=>M.msTrennt(i,x,true));assert.equal(t.length,1);for(const x of v)assert.equal(M.msUrteil(i,x,true),x===t[0]?'neu':'keins');
 const g=neu(3,'ausstellung',i),c=crew(g);for(let k=0;k<i;k++)spieleSaal(g,c);assert(c.falsch);assert.deepEqual([...c.angebot].sort(),v.sort());
 for(const id of c.ids)assert(!JSON.stringify(M.sicht(g,id)).includes('falsch'),'Spiel verrät die falsche Idee nicht');
 assert(zug(g,hat(g,c,0),{art:'tipp'}));assert(!M.msTrennt(i,c.weg[0],true));
 assert(zug(g,hat(g,c,0),{art:'test',v:t[0]}));const red=hat(g,c,2);assert(M.sicht(g,red).vorNeu.some(([x,k])=>x===t[0]&&k===f[x]));
 assert(zug(g,red,{art:'urteil',u:'neu'}));assert.equal(c.phase,'test');assert.equal(c.saal,i);assert.equal(c.meldung.u,'neu');assert(!c.falsch&&!c.weg.length);
 spieleSaal(g,c);assert.equal(c.sterne[i],3)});
{const n=[0,0,0];for(let i=0;i<900;i++)n[crew(neu(3,'ausstellung','zufall')).falschSaal]++;assert(n.every(x=>x>200),'jeder Saal kommt vor')}
console.log('Regeltest Modellstudio bestanden');
