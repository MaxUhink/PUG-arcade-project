// Modellstudio (R-28), Spielregeln, Entwurf 0.1, 26.12.2026, Claude im Auftrag von Max. Grundidee: ChatGPT (KI-057).
// Läuft auf dem Server und für Demo und Übung im Browser. Keine Namen im Spielstand, nur raumlokale IDs.
// STUDIO-ANFANG
// Modelle 0 bis 3, vom einfachsten zum genauesten. plus: 0 keins, 1 verteilt, 2 im Kern. el: 0 keine, 1 eingebettet, 2 Hülle, 3 Schalen.
const MS_MODELLE=[{plus:0,el:0},{plus:1,el:1},{plus:2,el:2},{plus:2,el:3}];
// Was sagt welches Modell voraus? Gleiche Zahl = gleiche Vorhersage. In der Natur kommt immer heraus, was das Schalenmodell sagt.
const MS_VERSUCHE={wiegen:[0,0,0,0],laden:[0,0,0,0],roehre:[0,1,1,1],folie:[0,1,2,2],trennen:[0,1,1,2]};
const MS_SAELE=[{alt:0,neu:1,angebot:['roehre','wiegen','laden']},{alt:1,neu:2,angebot:['folie','roehre','laden']},{alt:2,neu:3,angebot:['trennen','folie','wiegen']}];
// In einem zufälligen Saal kommt zuerst eine erfundene falsche Idee (Max, 26.12.2026). Angeboten werden nur Versuche, die das alte Modell besteht.
const MS_FALSCH=[{laden:1,wiegen:0},{roehre:0,laden:0,wiegen:0},{folie:1,laden:0,wiegen:0}];
const MS_LABOR=0,MS_BAU=1,MS_REDAKTION=2,MS_BESUCHE=5,MS_JE_STUFE=5,MS_PARTIE=15*60000,MS_KNAPP=2*60000;
const msNatur=v=>MS_VERSUCHE[v][3];
const msNeueIdee=(saal,v,falsch)=>falsch?MS_FALSCH[saal][v]:MS_VERSUCHE[v][MS_SAELE[saal].neu];
const msTrennt=(saal,v,falsch)=>MS_VERSUCHE[v][MS_SAELE[saal].alt]!==msNeueIdee(saal,v,falsch);
const msUrteil=(saal,v,falsch)=>{const n=msNatur(v);return MS_VERSUCHE[v][MS_SAELE[saal].alt]!==n?'alt':msNeueIdee(saal,v,falsch)!==n?'neu':'keins'};
// Prüft einen Bauplan gegen alles, was bis zu diesem Saal beobachtet wurde. Rückgabe 'ok' oder der Grund.
function msBauplan(saal,plus,el){
 if(!plus&&!el)return'roehre';
 if(!plus)return'nurminus';
 if(!el)return'nurplus';
 if(plus===1&&el>1)return'keinplatz';
 if(plus===2&&el===1)return'imkern';
 const m=MS_MODELLE.findIndex(x=>x.plus===plus&&x.el===el),ziel=MS_SAELE[saal].neu;
 return m===ziel?'ok':m>ziel?'zufrueh':ziel===2?'folie':'trennen'}
const msMix=(a,r)=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};

function msNeu(ids,{modus='ausstellung',zufall=Math.random}={}){
 const g={phase:'sammeln',modus,zufall,leute:new Map(),crews:[],ms:0,naechsteNr:1,endgrund:null};
 for(const id of ids)g.leute.set(id,{da:true,ms:0});
 msTeilen(g);return g}
// Dreierteams. Bleibt jemand übrig, entstehen Zweierteams, damit niemand allein spielt.
function msTeilen(g){const ids=msMix(g.leute.keys(),g.zufall),n=ids.length;g.crews=[];g.naechsteNr=1;
 const zweier=n<2?0:n%3===1?2:n%3===2?1:0,gr=[...Array(Math.max(0,(n-2*zweier)/3|0)).fill(3),...Array(zweier).fill(2)];if(n===1)gr.push(1);
 for(const k of gr)msCrew(g,ids.splice(0,k))}
function msCrew(g,ids){g.crews.push({nr:g.naechsteNr++,ids,schritt:0,saal:0,phase:'warten',versuch:null,weg:[],fehler:0,sterne:[],tipps:1,tipp:null,meldung:null,bereit:new Set(),quiz:new Set(),stehtMs:0,extra:false,falschSaal:Math.floor(g.zufall()*3),falsch:false,besuch:null,besuche:0,bedient:0,sofort:0,protokoll:[],bau:null,reihe:[],alteKarten:[]});return g.crews.at(-1)}
function msStart(g){if(g.phase!=='sammeln'||!g.leute.size)return false;g.phase='spiel';for(const c of g.crews)msLos(g,c);return true}
function msLos(g,c){g.modus==='besuch'?msBesuch(g,c):msSaal(g,c,0)}
function msPhase(c,p){c.phase=p;c.schritt++;c.bereit.clear();c.stehtMs=0;c.tipp=null}
function msSaal(g,c,i){c.saal=i;c.versuch=null;c.weg=[];c.fehler=0;c.meldung=null;c.protokoll=[];c.quiz.clear();c.falsch=c.falschSaal===i;c.angebot=msMix(c.falsch?Object.keys(MS_FALSCH[i]):MS_SAELE[i].angebot,g.zufall);msPhase(c,'test')}
// Besuchertag: drei Karten, jede verlangt eine Modellstufe. Gesucht ist das einfachste Modell, das für alle drei reicht.
function msBesuch(g,c){
 if(!c.reihe.length)c.reihe=msMix([0,1,2,3],g.zufall);
 const h=c.reihe.pop(),stufen=msMix([h,...[0,1].map(()=>Math.floor(g.zufall()*(h+1)))],g.zufall),karten=[];
 for(const s of stufen){let frei=[...Array(MS_JE_STUFE).keys()].map(k=>s+'-'+k).filter(k=>!karten.includes(k)&&!c.alteKarten.includes(k));
  if(!frei.length){c.alteKarten=c.alteKarten.filter(k=>+k[0]!==s);frei=[...Array(MS_JE_STUFE).keys()].map(k=>s+'-'+k).filter(k=>!karten.includes(k))}
  karten.push(frei[Math.floor(g.zufall()*frei.length)])}
 c.alteKarten.push(...karten);c.besuch={ziel:h,karten,wahl:new Map(),fehler:0,gestrichen:null};c.quiz.clear();c.besuche++;c.meldung=null;msPhase(c,'besuch')}

const msCrewVon=(g,id)=>g.crews.find(c=>c.ids.includes(id));
// Kurz getrennte Geräte behalten zehn Sekunden lang ihre Aufgabe
const msAktiv=(g,c)=>{const a=c.ids.filter(id=>{const p=g.leute.get(id);return p&&(p.da||p.ms<10000)});return a};
// Aufgaben rotieren von Saal zu Saal. Zu zweit hat eine Person zwei Aufgaben, zu viert teilen sich zwei eine.
function msRollen(g,c,id){const a=msAktiv(g,c),i=a.indexOf(id),n=a.length,runde=c.phase==='besuch'||c.phase==='antwort'?c.besuche:c.saal,r=[];if(i<0)return r;
 for(let k=0;k<Math.max(3,n);k++)if(k%n===i)r.push((k+runde)%3);return[...new Set(r)].sort()}
// Fertige Teams dürfen freiwillig weiterüben (extra). Das zählt nicht mit und hält die Klasse nicht auf.
const msDurch=c=>c.phase==='fertig'||c.extra;
function msEnde(g,grund){g.phase='ende';g.endgrund=grund;for(const c of g.crews)if(c.phase!=='fertig'){msPhase(c,c.extra?'fertig':'teilstand');c.meldung=null}}
function msFertigWennAlle(g){if(g.phase==='spiel'&&g.crews.length&&g.crews.every(c=>msDurch(c)||!msAktiv(g,c).length)&&g.crews.some(msDurch))msEnde(g,'fertig')}
function msWeiter(g,c){
 if(c.phase==='schau'){if(c.saal<2)msSaal(g,c,c.saal+1);else msBesuch(g,c)}
 else if(c.phase==='antwort'){if(c.besuche%MS_BESUCHE===0)msPhase(c,'fertig'),msFertigWennAlle(g);else msBesuch(g,c)}}
function msPruefeWahl(g,c){const b=c.besuch,da=msAktiv(g,c);
 if(!da.length||!da.every(id=>b.wahl.has(id)))return;
 const w=new Set(da.map(id=>b.wahl.get(id)));if(w.size>1)return;
 const m=[...w][0];
 if(m===b.ziel){if(!c.extra){c.bedient++;if(!b.fehler)c.sofort++}c.meldung={art:'besuch',ok:true};msPhase(c,'antwort');return}
 b.fehler++;b.wahl.clear();c.schritt++;
 c.meldung=m>b.ziel?{art:'besuch',ok:false,grund:'zuviel',m}:{art:'besuch',ok:false,grund:'zuwenig',m,karte:b.karten.findIndex(k=>+k[0]>m)}}

function msZug(g,id,m){
 const c=msCrewVon(g,id);if(g.phase!=='spiel'||!c||!g.leute.get(id)?.da)return false;
 // Ergebnis nur zur aktuellen Fragephase und je Person einmal.
 if(m.nr!==c.schritt)return false;
 if(m.art==='quiz'){if(!['schau','antwort'].includes(c.phase)||c.quiz.has(id)||typeof m.ok!=='boolean')return false;c.quiz.add(id);if(m.ok)c.tipps=Math.min(3,c.tipps+1);return true}
 const rollen=msRollen(g,c,id);
 if(m.art==='test'&&c.phase==='test'){
  if(!rollen.includes(MS_LABOR)||!c.angebot.includes(m.v)||c.weg.includes(m.v))return false;
  c.versuch=m.v;c.meldung=null;msPhase(c,'pruefen');return true}
 if(m.art==='urteil'&&c.phase==='pruefen'){
  if(!rollen.includes(MS_REDAKTION)||!['alt','neu','keins'].includes(m.u))return false;
  const u=msUrteil(c.saal,c.versuch,c.falsch);
  if(m.u!==u){c.fehler++;c.meldung={art:'urteil',ok:false,u:m.u};c.schritt++;return true}
  c.protokoll.push(c.versuch);
  if(u==='keins'){c.fehler++;c.weg.push(c.versuch);c.meldung={art:'urteil',ok:true,u,v:c.versuch};msPhase(c,'test')}
  // Falsche Idee widerlegt: Das alte Modell bleibt, die nächste Idee kommt. Das kostet keinen Stern.
  else if(u==='neu'){c.falsch=false;c.weg=[];c.angebot=msMix(MS_SAELE[c.saal].angebot,g.zufall);c.meldung={art:'urteil',ok:true,u,v:c.versuch};msPhase(c,'test')}
  else{c.meldung={art:'urteil',ok:true,u,v:c.versuch};msPhase(c,'bauen')}
  return true}
 if(m.art==='bau'&&c.phase==='bauen'){
  if(!rollen.includes(MS_BAU)||![0,1,2].includes(m.plus)||![0,1,2,3].includes(m.el))return false;
  const grund=msBauplan(c.saal,m.plus,m.el);c.bau={plus:m.plus,el:m.el};
  if(grund!=='ok'){if(grund!=='zufrueh')c.fehler++;c.meldung={art:'bau',ok:false,grund};c.schritt++;return true}
  c.sterne[c.saal]=Math.max(1,3-c.fehler);c.meldung={art:'bau',ok:true};msPhase(c,'schau');return true}
 if(m.art==='tipp'){
  if(!c.tipps||c.tipp!=null)return false;
  if(c.phase==='test'){const x=c.angebot.find(v=>!c.weg.includes(v)&&!msTrennt(c.saal,v,c.falsch));if(!x||!rollen.includes(MS_LABOR))return false;c.weg.push(x);c.tipp=x}
  else if(c.phase==='bauen'){if(!rollen.includes(MS_BAU))return false;c.tipp=MS_MODELLE[MS_SAELE[c.saal].neu].plus}
  else if(c.phase==='besuch'){const f=[0,1,2,3].filter(x=>x!==c.besuch.ziel);c.tipp=c.besuch.gestrichen=f[Math.floor(g.zufall()*3)];for(const[k,w]of c.besuch.wahl)if(w===c.tipp)c.besuch.wahl.delete(k)}
  else return false;
  c.tipps--;return true}
 if(m.art==='wahl'&&c.phase==='besuch'){
  if(![0,1,2,3].includes(m.m)||m.m===c.besuch.gestrichen)return false;
  c.besuch.wahl.set(id,m.m);msPruefeWahl(g,c);return true}
 if(m.art==='mehr'&&c.phase==='fertig'){c.extra=true;msBesuch(g,c);return true}
 if(m.art==='weiter'&&['schau','antwort'].includes(c.phase)){c.bereit.add(id);if(msAktiv(g,c).every(x=>c.bereit.has(x)))msWeiter(g,c);return true}
 return false}

const msKnapp=g=>g.phase==='spiel'&&g.ms>=MS_PARTIE-MS_KNAPP;
function msTakt(g,ms){if(g.phase!=='spiel'||!(ms>0))return false;const vorher=msKnapp(g);g.ms=Math.min(MS_PARTIE,g.ms+ms);if(g.ms>=MS_PARTIE){msEnde(g,'zeit');return true}let neu=vorher!==msKnapp(g);
 for(const p of g.leute.values())if(!p.da&&p.ms<10000){p.ms+=ms;if(p.ms>=10000)neu=true}
 for(const c of g.crews){
  if(neu&&c.phase==='besuch')msPruefeWahl(g,c);
  if(c.bereit.size){c.stehtMs+=ms;
   // Niemand muss endlos warten: 45 Sekunden nach dem ersten „Weiter“ geht es für alle weiter
   if(c.stehtMs>45000||msAktiv(g,c).every(x=>c.bereit.has(x))){msWeiter(g,c);neu=true}}}
 if(neu)msFertigWennAlle(g);return neu}
function msDa(g,id,ja){const p=g.leute.get(id);if(!p||p.da===ja)return false;p.da=ja;p.ms=0;return true}
function msDazu(g,id){if(g.leute.has(id))return msDa(g,id,true);if(g.phase==='ende')return false;g.leute.set(id,{da:true,ms:0});
 if(g.phase==='sammeln'){msTeilen(g);return true}
 // Wer später kommt, geht in das kleinste Team, das noch spielt
 const frei=g.crews.filter(c=>!msDurch(c)&&msAktiv(g,c).length).sort((a,b)=>msAktiv(g,a).length-msAktiv(g,b).length)[0];
 if(frei&&msAktiv(g,frei).length<5)frei.ids.push(id);else msLos(g,msCrew(g,[id]));
 return true}
function msWeg(g,id){if(!g.leute.delete(id))return false;const c=msCrewVon(g,id);
 if(g.phase==='sammeln'){msTeilen(g);return true}
 if(c){c.ids=c.ids.filter(x=>x!==id);c.bereit.delete(id);c.besuch?.wahl.delete(id);if(!c.ids.length)g.crews=g.crews.filter(x=>x!==c);else if(c.phase==='besuch')msPruefeWahl(g,c)}
 msFertigWennAlle(g);return true}
// Effekt der Lehrkraft: ein Tipp für jedes Team
function msGeschenk(g){if(g.phase!=='spiel')return false;for(const c of g.crews)c.tipps=Math.min(3,c.tipps+1);return true}

const msFortschritt=c=>c.sterne.filter(Boolean).length+Math.min(MS_BESUCHE,c.bedient);
function msTafel(g,namen={}){return{studio:true,phase:g.phase,modus:g.modus,endgrund:g.endgrund,knapp:msKnapp(g),minuten:Math.floor(g.ms/60000),
 crews:g.crews.map(c=>({nr:c.nr,leute:g.phase==='sammeln'?c.ids.map(id=>namen[id]||''):undefined,saal:c.saal,schritt:msDurch(c)?'fertig':c.phase,saele:c.sterne.filter(Boolean).length,sterne:c.sterne.reduce((a,b)=>a+(b||0),0),besucher:c.bedient,sofort:c.sofort,tipps:c.tipps})),
 besucher:g.crews.reduce((n,c)=>n+c.bedient,0),ausgestellt:[1,2,3].map(i=>g.crews.filter(c=>c.sterne[i-1]).length)}}
// Jede Person sieht nur, was zu ihrer Aufgabe gehört
function msSicht(g,id,namen={},farben={}){const c=msCrewVon(g,id);if(!c)return g.phase==='ende'?{studio:true,phase:'ende',spaet:true}:null;const rollen=msRollen(g,c,id),s={studio:true,phase:g.phase,modus:g.modus,crew:c.nr,ich:id,
 leute:c.ids.map(x=>({name:namen[x]||'',farbe:farben[x],da:!!g.leute.get(x)?.da,ich:x===id,rollen:msRollen(g,c,x),bereit:c.bereit.has(x),wahl:c.besuch?.wahl.get(x)??null}))};
 if(g.phase==='sammeln')return s;
 const saal=MS_SAELE[c.saal],voraus=f=>c.angebot.filter(v=>!c.weg.includes(v)).map(v=>[v,f(v)]);
 Object.assign(s,{nr:c.schritt,schritt:c.phase,saal:c.saal,rollen,tipps:c.tipps,tipp:c.tipp,meldung:c.meldung,sterne:[...c.sterne],bedient:c.bedient,sofort:c.sofort,besuche:c.besuche,stand:msFortschritt(c),endgrund:g.endgrund,knapp:msKnapp(g)&&!msDurch(c),extra:c.extra,gefragt:c.quiz.has(id)});
 if(['test','pruefen','bauen'].includes(c.phase)){
  s.alt=saal.alt;
  if(rollen.includes(MS_LABOR)){if(c.phase==='test'){s.angebot=[...c.angebot];s.weg=[...c.weg]}else s.ergebnis={v:c.versuch,k:msNatur(c.versuch)}}
  if(rollen.includes(MS_BAU)){if(c.phase!=='bauen')s.vorAlt=voraus(v=>MS_VERSUCHE[v][saal.alt]);else s.bau=c.bau}
  if(rollen.includes(MS_REDAKTION)&&c.phase!=='bauen')s.vorNeu=voraus(v=>msNeueIdee(c.saal,v,c.falsch))}
 if(c.phase==='schau'){s.neu=saal.neu;s.letzterStern=c.sterne[c.saal]}
 if(c.phase==='besuch'){s.karten=c.besuch.karten.map((k,i)=>rollen.includes(i)?k:null);s.gestrichen=c.besuch.gestrichen}
 if(c.phase==='antwort'){s.karten=[...c.besuch.karten];s.neu=c.besuch.ziel}
 return s}
// STUDIO-ENDE
export{MS_MODELLE,MS_VERSUCHE,MS_SAELE,MS_FALSCH,MS_BESUCHE,MS_JE_STUFE,msTrennt,msUrteil,msBauplan,msRollen,msCrewVon,
 msNeu as neu,msStart as start,msZug as zug,msTakt as takt,msSicht as sicht,msTafel as tafel,msDazu as dazu,msDa as da,msWeg as weg,msGeschenk as geschenk};
