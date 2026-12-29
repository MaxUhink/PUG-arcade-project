'use strict';
const $=i=>document.getElementById(i);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
// Tafelansicht: dieselbe Übersicht ohne Bedienknöpfe, nur zum Ansehen
const TAFEL=location.pathname==='/tafel',SCHLUESSEL=TAFEL?'pug-tafel':'pug-leitung';
const merk={lies:()=>{try{return sessionStorage.getItem(SCHLUESSEL)}catch{return null}},setz:v=>{try{v?sessionStorage.setItem(SCHLUESSEL,v):sessionStorage.removeItem(SCHLUESSEL)}catch{}}};
let ws,katalog=[],texte=[],raum=null,station=null,wartet=null,demoFrame=null,demoLeiste=null;
if(TAFEL){document.body.classList.add('tafel');document.title='PUG arcade · Tafel';document.querySelector('#anmeldung h1').textContent='PUG arcade · Tafel';$('form').hidden=true;$('tform').hidden=false;$('demolink').hidden=$('ablauf').hidden=true}
// Ton (R-34): Die Musik für alle kommt von der Tafel. Ohne Tafel spielt sie dieses Gerät.
document.querySelector('header').append(Ton.knopf());
const tonstart=el('button','Für Ton einmal tippen');tonstart.id='tonstart';tonstart.hidden=true;tonstart.onclick=()=>setTimeout(tonstand,200);document.querySelector('header .tonknopf').before(tonstart);
let tonVor=null;
const gebaut=s=>!s?0:s.felder?s.felder.filter(Boolean).length:s.studio?s.crews.reduce((n,c)=>n+c.sterne+c.besucher,0):s.crews?s.crews.reduce((n,c)=>n+(c.atome?.length??c.atome??0),0):0;
function tonstand(){const s=raum&&katalog.find(x=>x.id===raum.spiel);
 Ton.begrenzen(raum?.tafelDa?0:2,'Der Ton kommt jetzt von der Tafel.');Ton.musik(!raum||demoFrame||raum.halt||(raum.laeuft&&!s?.datei)?null:raum.laeuft?s.datei:'Lobby');
 const zeigStart=()=>tonstart.hidden=!TAFEL||!raum||!Ton.stufe||Ton.zustand==='running';zeigStart();if(TAFEL)setTimeout(zeigStart,800);
 const neu=raum&&{leute:raum.leute.length,steine:raum.leute.reduce((n,p)=>n+p.steine,0),gebaut:raum.laeuft?gebaut(station):0,phase:raum.laeuft?station?.phase:null};
 if(neu&&tonVor){if(tonVor.phase==='spiel'&&neu.phase==='ende')Ton.eff('ende');else if(neu.gebaut>tonVor.gebaut)Ton.eff('ziel');else if(neu.steine>tonVor.steine)Ton.eff('stein',neu.steine);else if(neu.leute>tonVor.leute)Ton.eff('da')}
 tonVor=neu}
const zeig=id=>{for(const s of ['anmeldung','uebersicht','lobby'])$(s).hidden=s!==id;$('geraete').hidden=id==='anmeldung';$('ablauf').hidden=TAFEL||id==='lobby';if(id==='anmeldung')hinweis();$('logo').className=id==='lobby'?'klein':'';$('logo').src=id==='lobby'?'/kreis.svg':'/logo.svg'};
const sende=d=>ws?.readyState===1&&ws.send(JSON.stringify(d));
function verbinde(){ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws');
 ws.onopen=()=>{if(wartet||merk.lies())$('fehler').textContent='';if(wartet){sende(wartet);wartet=null}else if(merk.lies())sende({t:'weiter',token:merk.lies()});else if(TAFEL&&location.hash.length>1){sende({t:'tafel',code:location.hash.slice(1)});history.replaceState(null,'','/tafel')}};
 ws.onclose=e=>{if(e.code===4000){if(raum||merk.lies())raumWeg()}else if(raum||wartet||merk.lies())$('fehler').textContent='Verbindung unterbrochen. Neuer Versuch …';setTimeout(verbinde,1500)};
 ws.onmessage=e=>{const m=JSON.parse(e.data);
  if(m.t==='angemeldet'){katalog=m.katalog;texte=m.texte;merk.setz(m.token);pin=m.pin;$('pw').value=$('pin').value='';raumwahl(false);$('fehler').textContent=''}
  if(m.t==='offen')raumwahl(true);
  if(m.t==='tafelcode')tafelHinweis(m.code);
  if(m.t==='raum'){raum=m;if(!raum.laeuft)station=null;male();tonstand()}
  if(m.t==='tafel'){station=m.stand;if(raum?.laeuft)male();tonstand()}
  if(m.t==='effekt')effekt(m);
  if(m.t==='qr'&&raum&&m.link===location.origin+'/?r='+raum.code)$('qr').src=m.src;
  if(m.t==='frist')hinweis(el('p',TAFEL?'Die Tafel wird in spätestens fünf Minuten abgemeldet. Bitte danach neu verbinden.':'Deine Sitzung endet in spätestens fünf Minuten. Halte die Raum-PIN für die erneute Anmeldung bereit.'));
  if(m.t==='abgemeldet')raumWeg(m.abgelaufen)
  if(m.t==='fehler')$('fehler').textContent=m.text}}
const anmelden=d=>{$('fehler').textContent='';ws.readyState===1?sende(d):wartet=d},zugang=()=>({t:'anmelden',nachname:$('nn').value,passwort:$('pw').value});
let pin='';
function demoWeg(){const war=demoFrame;if(demoFrame){demoFrame.onload=null;demoFrame.remove()}demoLeiste?.remove();demoFrame=demoLeiste=null;if(war)tonstand()}
function raumWeg(abgelaufen=false){
 merk.setz(null);raum=station=wartet=null;pin='';katalog=[];texte=[];
 demoWeg();tonstand();stationLeeren();effekteLoeschen();alteSpielwerteLoeschen();
 for(const id of ['nn','pw','pin','tc'])$(id).value='';
 raumwahl(false);hinweis();
 for(const id of ['hallo','kacheln','titel','adresse','klasse','einstellungen','zahl','leute','knoepfe'])$(id).replaceChildren();
 $('qr').removeAttribute('src');$('kopieren').textContent='Link kopieren';
 history.replaceState(null,'',TAFEL?'/tafel':'/lehrkraft');zeig('anmeldung');$('fehler').textContent=abgelaufen?(TAFEL?'Sitzung abgelaufen. Bitte mit neuem Tafel-Code verbinden.':'Sitzung abgelaufen. Melde dich erneut an. Mit der Raum-PIN kannst du in einen noch offenen Raum zurückkehren.'):'Der Raum ist beendet.';
}
const raumwahl=an=>{$('raumwahl').hidden=$('neu').hidden=!an;$('los').textContent=an?'In meinen Raum':'Anmelden';$('pin').required=an;if(an)$('pin').focus()};
$('nn').oninput=()=>raumwahl(false);
$('form').onsubmit=e=>{e.preventDefault();anmelden($('raumwahl').hidden?zugang():{...zugang(),pin:$('pin').value})};
$('neu').onclick=()=>anmelden({...zugang(),neu:true});
$('tform').onsubmit=e=>{e.preventDefault();anmelden({t:'tafel',code:$('tc').value})};
// PIN und Tafel-Code erscheinen nur auf Knopfdruck, falls das iPad gerade gespiegelt wird
function hinweis(...teile){const h=$('hinweis');h.replaceChildren(...teile);h.hidden=!teile.length;$('pz').setAttribute('aria-expanded',false);if(teile.length)h.append(knopf('Ausblenden',()=>hinweis()))}
$('pz').onclick=()=>{if($('pz').getAttribute('aria-expanded')==='true')return hinweis();hinweis(el('p','Raum-PIN, nur für dich. Damit kommst du auf einem anderen Gerät in diesen Raum zurück:'),el('b',pin,'code'));$('pz').setAttribute('aria-expanded',true)};
$('tv').onclick=()=>sende({t:'tafelcode'});
function tafelHinweis(code){const a=el('a','Tafelansicht in diesem Browser öffnen');a.href='/tafel#'+code;a.target='_blank';a.rel='noopener';hinweis(el('p',`Am Tafelrechner ${location.host}/tafel öffnen und diesen Code eingeben. Er gilt einmal und 15 Minuten:`),el('b',code,'code'),a)}
$('aus').onclick=()=>{if(confirm('Raum schließen? Alle Namen werden gelöscht.'))sende({t:'schliessen'})};
const waehle=(spiel,modus,leicht,form=raum.form,ohneZeit=raum.ohneZeit)=>sende({t:'wahl',spiel,modus,leicht,form,ohneZeit});
const knopf=(text,tu,cls)=>{const b=el('button',text,cls);b.onclick=tu;return b};
const reihe=(titel,liste)=>{const d=el('div');d.append(el('h2',titel));const r=el('div',null,'row');r.append(...liste);d.append(r);return d};
const wahlKnopf=(text,an,tu)=>{const b=knopf(text,tu,an?'aktiv':'');b.setAttribute('aria-pressed',an);return b};
const FORM=[['klasse','Gemeinsam als Klasse'],['teams','Farbteams gegeneinander'],['einzeln','Jede Person für sich']],TEAM={'#D64317':'Rot','#84A717':'Grün','#4F90B0':'Blau','#00809A':'Petrol','#EA9300':'Orange','#AA2A8A':'Beere'};
const balken=(anteil,farbe)=>{const b=el('div',null,'balken'),f=el('div');f.style.width=Math.round(anteil*100)+'%';if(farbe)f.style.background=farbe;b.append(f);b.setAttribute('role','progressbar');b.setAttribute('aria-valuenow',Math.round(anteil*100));return b};
function klTafel(g){
 const x=el('section'), fertig=g.phase==='ende';
 x.append(el('h2',g.zeitende?'Zeit um · Zwischenstand':fertig?'Geschafft! Alle 18 Elemente': 'Unser Periodensystem'));
 if(g.phase==='sammeln'){
  x.append(el('p','Ihr habt bis zu 15 Minuten. Alle erhalten einen eigenen Auftrag. Ein Feld erscheint, wenn alle Beiträge dafür stimmen.'));
 } else {
  x.append(el('p',g.fertig+' von '+g.anzahl+' Beiträgen · '+g.felder.filter(Boolean).length+' von 18 Feldern'+(g.phase==='spiel'&&g.minuten?' · Noch bis zu '+g.minuten+' min':'')));
  const raster=el('div');
  raster.style.cssText='display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px;text-align:center';
  for(let i=1;i<=8;i++) raster.append(el('b',String(i)));
  g.felder.forEach((s,i)=>{
   const feld=el('div',s||'–');
   feld.style.cssText='font-size:clamp(18px,3vw,36px);font-weight:bold;padding:10px 0;border-radius:10px;color:#1E293B;background:'+(s?'#E6F5F8':'#EDF1F5');
   if(i===1) feld.style.gridColumn='8';
   feld.setAttribute('aria-label','Ordnungszahl '+(i+1)+' '+(s||'offen'));
   raster.append(feld);
  });
  x.append(raster);
 }
 if(g.phase!=='spiel'&&!document.body.classList.contains('tafel')){
  const b=knopf(fertig?'Neue Klassenrunde':'Klassenrunde starten',()=>sende({t:'runde'}),'big');
  b.disabled=raum.halt||!raum.leute.some(p=>p.da);
  x.append(b);
 }
 return x;
}
function uebersicht(s){const k=$('klasse');k.replaceChildren();if(!raum.laeuft||s.extern)return;
 if(s.id==='klassenlabor'){if(station?.felder)k.append(klTafel(station));return}
 if(s.id==='modellstudio'){if(station?.studio)k.append(studioBild(station,{start:()=>sende({t:'runde'}),schenke:()=>sende({t:'geschenk'}),halt:raum.halt}));return}
 if(s.crew){if(station?.crews)k.append(stationBild(station,()=>sende({t:'runde'}),male));return}
 if(s.id==='pse')return k.append(el('p','Dieses Spiel meldet noch keinen Fortschritt.'));
 const l=raum.leute,summe=(a,x)=>a.reduce((n,p)=>n+p[x],0),anteil=a=>a.length?summe(a,'steine')/(a.length*8):0;
 if(raum.form==='klasse'){k.append(el('h2','Unser Klassenziel'),el('p',`${summe(l,'steine')} von ${l.length*8} PUG-Steinen`,'gross'),balken(anteil(l)))}
 if(raum.form==='teams'){k.append(el('h2','Farbteams: Steine im Durchschnitt'));for(const [f,n] of Object.entries(TEAM)){const t=l.filter(p=>p.farbe===f);if(!t.length)continue;const d=el('div',null,'team'),b=el('b');b.append(el('span',`${n} (${t.length})`),el('span',(summe(t,'steine')/t.length).toFixed(1).replace('.',',')+' von 8'));d.append(b,balken(anteil(t),f));k.append(d)}}
 if(raum.form==='einzeln'){k.append(el('h2','Stand'));const u=el('ul',null,'leute');u.append(...l.map(p=>el('li',`${p.name}: ${p.steine} von 8`)));k.append(u)}
 if(raum.fragen)k.append(el('p',`Fragen: ${raum.richtig} von ${raum.fragen} richtig`,'gross'))}
// Demo: das Spiel mit den gewählten Einstellungen auf diesem Gerät, ohne die Klasse zu starten
function demo(s){const m=s.modi.find(x=>x[0]===raum.modus);demoWeg();
 const leiste=demoLeiste=el('div',null,'leiste'),f=demoFrame=el('iframe',null,'unterleiste');f.title='Demo';f.src=`/spiele/${s.datei}.html`+(raum.leicht?'?leicht=1':'');f.onload=()=>{if(m?.[2])f.contentWindow[m[2]](m[3]??false,m[4])};
 leiste.append(el('span',`Demo: ${s.name} · ${m?.[1]||'Freie Wahl'}`),knopf('Demo beenden',demoWeg));document.body.append(leiste,f);tonstand()}
$('zurueck').onclick=()=>{sende({t:'zurueck'});waehle(null)};
$('kopieren').onclick=()=>navigator.clipboard?.writeText($('adresse').textContent).then(()=>$('kopieren').textContent='Kopiert ✓');
function male(){const s=katalog.find(x=>x.id===raum.spiel);
 if(!s){zeig('uebersicht');$('hallo').textContent=`Hallo ${raum.nachname}! Was wird gespielt?`;
  if(document.body.classList.contains('tafel'))$('hallo').textContent='Gleich geht es los.';
  const kachel=x=>{const b=el('button'),i=el('img');i.src='/bilder/held-'+(x.datei||'elementrennen').toLowerCase()+'.webp';i.alt='';b.append(i,el('b',x.name),el('span',x.text));const n=SPIELINFO[x.id]||SPIELINFO[x.datei];if(n)b.append(el('small','Ziel: '+n.ziel,'spielinfo'),el('small',n.klasse,'spielinfo'));b.onclick=()=>waehle(x.id,'frei',raum.leicht);return b};
  $('kacheln').replaceChildren(...lernwegOrdnen(katalog,x=>x.datei).flatMap(st=>{const k=el('div',null,'station');k.append(el('h2',st.titel));if(st.frage)k.append(el('p',st.frage));if(st.hinweis)k.append(el('p',st.hinweis+location.host+'/solo'));return[k,...st.spiele.map(kachel)]}));return}
 zeig('lobby');$('titel').textContent=s.name+(raum.laeuft?' läuft':'');
 const adresse=`${location.origin}/?r=${raum.code}`;if($('adresse').textContent!==adresse){$('adresse').textContent=adresse}
 uebersicht(s);
 const e=$('einstellungen');e.replaceChildren();
 if(s.extern)e.append(el('p','Das Rennen hat eine eigene Lobby und eigene Effekte. Öffne nach dem Start die Rennleitung.'));
 else if(!raum.laeuft){if(s.modi.length>1)e.append(reihe('Modus',s.modi.map(m=>wahlKnopf(m[1],m[0]===raum.modus,()=>waehle(s.id,m[0],raum.leicht)))));
  if(s.id==='klassenlabor')e.append(el('p','Die Klasse füllt 18 Felder in höchstens 15 Minuten Spielzeit. Klassenpausen zählen nicht mit.'));
  else if(s.id==='modellstudio')e.append(el('p',raum.modus==='besuch'?'Etwa 5 bis 8 Minuten, höchstens 15 Minuten Spielzeit. Klassenpausen zählen nicht mit. Setzt die vier Atommodelle voraus.':'Etwa 12 bis 15 Minuten, höchstens 15 Minuten Spielzeit. Klassenpausen zählen nicht mit. Kein Vorwissen zu Atommodellen nötig.'),el('p','Dreierteams werden beim Start ausgelost. Geht es nicht auf, gibt es Zweierteams.'));
  else if(s.crew)e.append(reihe('Zeit',[wahlKnopf('Sonnensturm, 4:30 Minuten je Runde (erste 6:00)',!raum.ohneZeit,()=>waehle(s.id,raum.modus,raum.leicht,raum.form,false)),wahlKnopf('Ohne Zeitdruck',raum.ohneZeit,()=>waehle(s.id,raum.modus,raum.leicht,raum.form,true))]),reihe('Störfälle',[wahlKnopf('Mit Nebel',raum.stoerfaelle,()=>sende({t:'wahl',spiel:s.id,modus:raum.modus,leicht:raum.leicht,form:raum.form,ohneZeit:raum.ohneZeit,stoerfaelle:true})),wahlKnopf('Ohne',!raum.stoerfaelle,()=>sende({t:'wahl',spiel:s.id,modus:raum.modus,leicht:raum.leicht,form:raum.form,ohneZeit:raum.ohneZeit,stoerfaelle:false}))]),el('p','Vierer-Crews werden beim Start ausgelost. Geht es nicht auf, gibt es Crews mit drei oder fünf Personen.'));
  if(s.id!=='pse'){if(!s.crew)e.append(reihe('Spielform',FORM.map(f=>wahlKnopf(f[1],f[0]===raum.form,()=>waehle(s.id,raum.modus,raum.leicht,f[0])))));
   e.append(wahlKnopf('Mit Einfacher Sprache starten: '+(raum.leicht?'an':'aus'),raum.leicht,()=>waehle(s.id,raum.modus,!raum.leicht)))}
  const r=el('div',null,'row');r.append(knopf('Demo auf diesem Gerät',()=>demo(s)));e.append(r)}
 else if(!s.extern)e.append(reihe('Effekte für alle',[knopf(raum.halt?'Weiterspielen lassen':'Alle zur Tafel',()=>sende({t:'effekt',art:raum.halt?'weiter':'halt'}),raum.halt?'aktiv':''),knopf('Konfetti',()=>sende({t:'effekt',art:'jubel'})),...texte.map((t,nr)=>knopf(t,()=>sende({t:'effekt',art:'text',nr})))]));
 if(!s.extern)e.append(reihe('Ton auf den iPads',[['Aus',0],['Geräusche',1],['Mit Musik',2]].map(([n,i])=>wahlKnopf(n,raum.ton===i,()=>sende({t:'ton',stufe:i})))),el('p',raum.tafelDa?'Die Musik für alle spielt die Tafel.':'Die Musik für alle spielt dieses Gerät. Leiser oder aus: Lautsprecher oben rechts.'));
 $('zahl').textContent=`${raum.leute.length} dabei`;
 $('leute').replaceChildren(...raum.leute.map(p=>{const li=el('li',null,p.da?'':'weg'),f=el('span',null,'punkt'),x=el('button','✕');f.style.background=p.farbe;x.setAttribute('aria-label',p.name+' entfernen');x.onclick=()=>sende({t:'entfernen',id:p.id});li.append(f,el('span',p.name),x);return li}));
 const k=$('knoepfe');k.replaceChildren();const b=el('button',raum.laeuft?'Zurück zur Lobby':'Spiel starten','big');b.onclick=()=>sende({t:raum.laeuft?'zurueck':'start'});k.append(b);
 if(s.extern&&raum.laeuft){const a=el('a','Rennleitung öffnen');a.href=s.leitung;a.target='_blank';a.rel='noopener';k.append(a)}}
verbinde();
