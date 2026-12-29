'use strict';
const $=i=>document.getElementById(i),FARBEN=['#D64317','#84A717','#4F90B0','#00809A','#EA9300','#AA2A8A'],NAMEN=['Rot','Grün','Blau','Petrol','Orange','Beere'];
// Kennung nur für diesen Tab, damit man nach einem Aussetzer denselben Platz bekommt
let kennung;try{kennung=sessionStorage.getItem('pug-kennung')}catch{}
function neueKennung(){kennung||=crypto.randomUUID?.()||Math.random().toString(36).slice(2)+Date.now().toString(36);try{sessionStorage.setItem('pug-kennung',kennung)}catch{}return kennung}
const code=(new URLSearchParams(location.search).get('r')||'').toUpperCase();$('code').value=code;$('codefeld').hidden=!!code;
let farbe=FARBEN[Math.floor(Math.random()*6)],ws,drin=null,crew=null,rahmen=null,leiste=null,decke=null,probe=null,imSpiel=false;
// R-08 · Die lokale Spielansicht braucht keine Namen oder zusätzlichen Serverdaten.
const formen=['M12 2 23 22H1Z','M12 1 23 12 12 23 1 12Z','M3 3H21V21H3Z','M6 3H18L23 12 18 21H6L1 12Z','M12 1 15 8 23 9 17 15 19 23 12 19 5 23 7 15 1 9 9 8Z','M12 2A10 10 0 1 1 12 22A10 10 0 1 1 12 2Z'];
const motive={
 Atomwerft:['Frachtflug','M2 12H20M12 4 21 12 12 20M2 6H7M2 18H7','flug'],
 Elementrennen:['Zielspur','M5 22V3H20L16 8 20 13H5','sprint'],
 Modellstudio:['Ausstellung','M3 21H21M6 21V15H18V21M12 3A5 5 0 1 0 12 13A5 5 0 1 0 12 3','scan'],
 Kernradar:['Radar','M12 2A10 10 0 1 0 22 12M12 12 21 3M12 7A5 5 0 1 0 17 12','scan'],
 Schalendreher:['Schalen','M12 2A10 10 0 1 0 22 12M12 7A5 5 0 1 0 17 12M18 5H22V9H18Z','umlauf'],
 Klassenlabor:['Klassentafel','M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 17 17 20 22 14','feld'],
 Periodensystem:['Elemente','M2 3H8V9H2ZM16 3H22V9H16ZM2 12H22V21H2ZM9 12V21M15 12V21','reihe']
};
const marke=i=>'<svg width="26" height="26" aria-hidden="true" viewBox="0 0 24 24"><path stroke="#1E293B" stroke-width="1.5" stroke-linejoin="round" fill="'+FARBEN[i]+'" d="'+formen[i]+'"/></svg>';
let bestaetigt=farbe,kennungLeiste;
function spielFarbe(m){
 const name=m.crew&&m.url==='/spiele/Schalendreher.html'?'Klassenlabor':m.url?.match(/^\/spiele\/([A-Za-z]+)\.html$/)?.[1];
 if(!Object.hasOwn(motive,name))return;
 const [titel,pfad,art]=motive[name],i=FARBEN.indexOf(bestaetigt);
 const d=document.createElement('div');
 d.className='spielfarbe';d.dataset.art=art;
 d.style.setProperty('--wahl',FARBEN[i]);
 d.innerHTML=marke(i)+'<b>'+NAMEN[i]+'</b><span></span><svg class="motiv" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+pfad+'"/></svg>'+titel;
 kennungLeiste=d;
 rahmen.classList.add('mitFarbe');
 document.body.append(d);
}
function spielJubel(){
 const d=kennungLeiste;
 if(!d||decke)return;
 d.classList.remove('jubelt');
 void d.offsetWidth;
 d.classList.add('jubelt');
 clearTimeout(d.ende);
 d.ende=setTimeout(()=>d.classList.remove('jubelt'),2200);
}
$('farbname').textContent=NAMEN[FARBEN.indexOf(farbe)];
$('farben').append(...FARBEN.map((f,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=marke(i);b.title=NAMEN[i];b.setAttribute('aria-label',NAMEN[i]);b.setAttribute('aria-pressed',f===farbe);b.onclick=()=>{farbe=f;$('farbname').textContent=NAMEN[i];[...$('farben').children].forEach(x=>x.setAttribute('aria-pressed',x===b))};return b}));
// Ton (R-34): Die Lehrkraft legt fest, was auf den iPads klingt. Die eigene Wahl gilt in allen Spielen, solange der Tab offen ist.
let tonGrenze=1;Ton.begrenzen(1);document.querySelector('header').append(Ton.knopf());
const tonSenden=()=>rahmen?.contentWindow?.postMessage({pug:'ton',stufe:decke?0:tonGrenze,wahl:tonWahl},location.origin);let tonWahl=2;
Ton.beiWahl=n=>tonWahl=n;
function tonNeu(n){if(![0,1,2].includes(n)||n===tonGrenze)return;tonGrenze=n;Ton.begrenzen(n);tonSenden()}
const zeig=id=>{$('eintritt').hidden=id!=='eintritt';$('warten').hidden=id!=='warten'};
const spielWeg=()=>{if(kennungLeiste){clearTimeout(kennungLeiste.ende);kennungLeiste.remove()}kennungLeiste=null;if(rahmen){rahmen.onload=null;rahmen.remove()}leiste?.remove();decke?.remove();rahmen=leiste=decke=crew=null;imSpiel=false;Ton.setze(tonWahl);Ton.musik(drin?'Lobby':null);effekteLoeschen()};
function raumWeg(text){
 drin=probe=kennung=null;spielWeg();alteSpielwerteLoeschen();
 try{sessionStorage.removeItem('pug-kennung')}catch{}
 $('form').reset();$('name').value=$('code').value='';$('codefeld').hidden=false;
 $('ich').textContent=$('info').textContent='';$('ich').removeAttribute('style');$('ueben').hidden=true;
 farbe=bestaetigt=FARBEN[Math.floor(Math.random()*FARBEN.length)];
 $('farbname').textContent=NAMEN[FARBEN.indexOf(farbe)];
 [...$('farben').children].forEach((x,i)=>x.setAttribute('aria-pressed',FARBEN[i]===farbe));
 history.replaceState(null,'','/');zeig('eintritt');$('fehler').textContent=text+(schatzCode?` Dein Schatzcode: ${schatzCode.slice(0,4)}-${schatzCode.slice(4)}. Schreib ihn auf!`:'');schatzCode='';
}
const endText=t=>t==='entfernt'?'Du wurdest aus dem Raum entfernt.':t==='ersetzt'?'Du spielst auf einem anderen Tab weiter.':'Die Runde ist beendet.';
const sende=d=>ws?.readyState===1&&ws.send(JSON.stringify(d));
function lade(m){
 Ton.musik(null);rahmen=document.createElement('iframe');rahmen.title='Spiel';rahmen.src=m.url+(m.leicht?'?leicht=1':'');
 rahmen.onload=()=>{if(m.funktion)try{rahmen.contentWindow[m.funktion](m.wert??false,m.zweiterWert)}catch{}if(decke)rahmen.contentWindow.postMessage({pug:'halt'},location.origin)};
 document.body.append(rahmen);spielFarbe(m)}
// Alle zur Tafel: Spiel anhalten und abdecken
function halt(an){decke?.remove();decke=null;if(!an){tonSenden();return}decke=document.createElement('div');decke.className='decke';decke.setAttribute('role','alert');decke.textContent='Schau nach vorne zur Tafel.';document.body.append(decke);rahmen?.contentWindow.postMessage({pug:'halt'},location.origin);tonSenden()}
// Gruppenspiel: eigene Ansicht vom Server ins Spiel geben
const crewWeiter=()=>{if(imSpiel&&crew)rahmen?.contentWindow.postMessage({pug:'crew',sicht:crew},location.origin)};
// Fortschritt nur aus dem echten Spiel weitergeben, nicht aus dem Warteraum
// Schatzcode (R-30): bleibt nur im Arbeitsspeicher dieses Tabs und geht nie zum Server
let schatzCode='';
addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==rahmen?.contentWindow)return;if(e.data?.pug==='schatz')schatzCode=String(e.data.code||'').replace(/[^A-Z0-9]/g,'').slice(0,8);if(e.data?.pug==='ton?')tonSenden();if(e.data?.pug==='tonwahl'&&[0,1,2].includes(e.data.stufe))tonWahl=e.data.stufe;if(e.data?.pug==='schatz?')rahmen.contentWindow.postMessage({pug:'schatz',name:drin?.name||'',code:schatzCode},location.origin)});
addEventListener('message',e=>{if(!imSpiel||e.origin!==location.origin||e.source!==rahmen?.contentWindow)return;if(e.data?.pug==='stand')sende({t:'stand',steine:e.data.steine});if(e.data?.pug==='bereit')crewWeiter();if(e.data?.pug==='zug'&&e.data.zug&&typeof e.data.zug==='object')sende({...e.data.zug,t:'zug'});if(e.data?.pug==='antwort')sende({t:'antwort',ok:e.data.ok})});
const ansehen=(was,text='Ausprobieren. Das zählt noch nicht.')=>{lade(was);rahmen.classList.add('unterleiste');leiste=document.createElement('div');leiste.className='leiste';const t=document.createElement('span'),b=document.createElement('button');t.textContent=text;b.textContent='Zum Warteraum';b.onclick=()=>{spielWeg();zeig('warten')};leiste.append(t,b);document.body.append(leiste)};
$('ueben').onclick=()=>{if(!probe)return;if(probe.extern){open(probe.extern,'_blank','noopener');return}ansehen(probe)};
$('schatz').onclick=()=>ansehen({url:'/spiele/Schatzkammer.html'},'Deine Edelsteine zum Üben');
function verbinde(){ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws');
 ws.onopen=()=>{if(drin){$('fehler').textContent='';ws.send(JSON.stringify(drin))}};
 ws.onclose=e=>{if(e.code===4000){if(drin)raumWeg(endText(e.reason))}else if(drin)$('fehler').textContent='Verbindung unterbrochen. Neuer Versuch …';setTimeout(verbinde,1500)};
 ws.onmessage=e=>{const m=JSON.parse(e.data);
  if(m.t==='drin'&&drin){drin.wieder=true;$('codefeld').hidden=true;if(!rahmen){zeig('warten');Ton.eff('bereit');Ton.musik('Lobby')}}
  if(m.t==='lobby'){tonNeu(m.ton);probe=m.ueben;if(FARBEN.includes(m.ich.farbe))bestaetigt=m.ich.farbe;$('ueben').hidden=!probe;$('ich').textContent=`Du bist dabei, ${m.ich.name}!`;$('ich').style.color='var(--ink)';$('ich').style.borderBottom='8px solid '+m.ich.farbe;$('info').textContent=`${m.anzahl} im Raum${m.spiel?' · Gleich: '+m.spiel:''}`}
  if(m.t==='start')starte(m);
  if(m.t==='crew'){crew=m.sicht;crewWeiter()}
  if(m.t==='effekt'){if(m.art==='halt')halt(true);else if(m.art==='weiter')halt(false);else {if(m.art==='jubel'){spielJubel();rahmen?.contentWindow.postMessage({pug:'jubel'},location.origin)}effekt(m)}}
  if(m.t==='zurueck'){spielWeg();zeig('warten')}
  if(['entfernt','ende','ersetzt'].includes(m.t))raumWeg(endText(m.t));
  if(m.t==='fehler'){if(drin?.wieder)raumWeg(m.text);else{drin=null;zeig('eintritt');$('fehler').textContent=m.text}}}}
function starte(m){if(m.extern){location.href=m.extern;return}
 if(imSpiel)return;
 spielWeg();imSpiel=true;lade(m);if(m.halt)halt(true)}
$('form').onsubmit=e=>{e.preventDefault();drin={t:'beitreten',raum:drin?.wieder?drin.raum:$('code').value.trim(),name:$('name').value,farbe,kennung:neueKennung(),wieder:drin?.wieder===true};ws.readyState===1&&ws.send(JSON.stringify(drin))};
$('aendern').onclick=()=>zeig('eintritt');
verbinde();
