import {browserLernpass,dateiOeffnen,dateiSpeichern,PILOT,ZIELE,STUFEN,SCHLUESSEL} from './lernpass-kern.js';
const $=id=>document.getElementById(id);
const pass=browserLernpass();let pending=null,einlesen=0;
const text=(id,t)=>{$(id).textContent=t};
const element=(tag,t,klass)=>{const e=document.createElement(tag);if(t!==undefined)e.textContent=t;if(klass)e.className=klass;return e};
function anzeige(){
  const s=pass.stand().zustaende,ziele=$('ziele');ziele.replaceChildren();
  let erneut=0;
  for(const [id,p] of Object.entries(PILOT).sort(([a],[b])=>a.localeCompare(b))){
    const z=s[ZIELE.indexOf(id)];if(z===3)erneut++;
    const ziel=element('div',undefined,'ziel'),img=element('img');img.src='/kreis.svg';img.alt='';
    const info=element('div');info.append(element('strong',p.name),element('span',STUFEN[z]));
    const bar=element('div',undefined,'fortschritt');bar.setAttribute('aria-hidden','true');for(let i=1;i<=3;i++)bar.append(element('i',undefined,i<=z?'an':''));
    info.append(bar);ziel.append(img,info);ziele.append(ziel);
  }
  text('ringtext',erneut+' / 2');$('codehinweis').hidden=pass.aktiv||!s.some(Boolean);
  text('modus',pass.aktiv?'Speicherung ist eingeschaltet.':'Speicherung ist aus. Du kannst eine Datei sichern.');
  $('aktivieren').disabled=pass.aktiv||pass.konflikt||pass.blockiert;
  if(pass.hinweis)text('status',pass.hinweis);
}
function mitAktion(f,erfolg){try{const ok=f();anzeige();if(!pass.hinweis&&ok!==false)text('status',erfolg);return ok}catch(e){text('status',e.message);anzeige();return false}}
$('sprache').onclick=()=>{const l=document.body.classList.toggle('leicht');$('sprache').setAttribute('aria-pressed',String(l))};
$('aktivieren').onclick=()=>mitAktion(()=>pass.einschalten(),'Dein Lernpass wird nun auf diesem Gerät gespeichert.');
$('loeschen').onclick=()=>{if(mitAktion(()=>pass.loeschen(),'Der Lernpass in diesem Browser wurde gelöscht.')){$('loeschbox').open=false;abbrechen()}};
$('kernradar').onclick=()=>location.assign('/spiele/Kernradar.html#lernpass');
$('export').onclick=()=>{dateiSpeichern(pass.stand());text('status','Datei zum Speichern angeboten. Prüfe den Speicherort in der Dateien-App.')};
function abbrechen(){pending=null;einlesen++;$('vorschau').hidden=true;$('datei').value=''}
function vorschau(d){
  pending=d;const box=$('importstand');box.replaceChildren();
  for(const [id,p] of Object.entries(PILOT).sort(([a],[b])=>a.localeCompare(b)))box.append(element('p',p.name+': '+STUFEN[d.zustaende[ZIELE.indexOf(id)]]));
  const weitere=d.zustaende.filter((z,i)=>z>0&&!Object.hasOwn(PILOT,ZIELE[i])).length;
  if(weitere)box.append(element('p',weitere+' weitere Zielzustände bleiben in der Sicherung erhalten.'));
  $('vorschau').hidden=false;text('status','Sicherung gelesen. Wähle, wie du sie übernehmen möchtest.');
}
$('datei').onchange=async()=>{
  pending=null;$('vorschau').hidden=true;const nr=++einlesen,f=$('datei').files[0];if(!f)return;
  try{const d=await dateiOeffnen(f);if(nr===einlesen)vorschau(d)}
  catch(e){if(nr===einlesen)text('status',e.message||'Die Datei konnte nicht gelesen werden.')}
};
for(const m of ['zusammen','ersetzen'])$(m).onclick=()=>{if(!pending)return;const d=pending;try{pass.importieren(d,m);anzeige();abbrechen();text('status',pass.hinweis||'Sicherung übernommen. '+(pass.aktiv?'Auf diesem Gerät gespeichert.':'Nur auf dieser Seite. Aktiviere die Speicherung, wenn du möchtest.'))}catch(e){text('status',e.message);anzeige()}};
$('abbruch').onclick=()=>{abbrechen();text('status','Import abgebrochen. Dein Stand bleibt unverändert.')};
addEventListener('storage',e=>{if(e.key===SCHLUESSEL||e.key===null){pass.konflikt=true;anzeige();text('status','Der Lernpass wurde in einem anderen Tab geändert. Lade die Seite neu.')}});
anzeige();
