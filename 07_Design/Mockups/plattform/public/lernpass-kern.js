// R-25 · PUG Lernpass · Version 1 · nur lokaler Übungsstand, keine Raum- oder Personendaten.
export const SCHLUESSEL='pug-lernpass.v1';
export const VERSION=1, THEMA=1;
export const ZIELE=Object.freeze(Array.from({length:23},(_,i)=>String(i+1).padStart(2,'0')).filter(x=>x!=='18'));
export const PILOT=Object.freeze({
  '09':Object.freeze({name:'Atommodelle',a:Object.freeze(['P-09a','P-09c','P-09e']),b:Object.freeze(['P-09b','P-09d','P-09f'])}),
  '10':Object.freeze({name:'Streuversuch',a:Object.freeze(['P-10a','P-10b','P-10c']),b:Object.freeze(['P-10d','P-10e','P-10f'])})
});
export const STUFEN=Object.freeze(['Neu','Noch üben','Einmal selbstständig richtig','Später erneut selbstständig richtig']);

export const leer=()=>({version:VERSION,thema:THEMA,zustaende:ZIELE.map(()=>0)});
const kopie=x=>({version:VERSION,thema:THEMA,zustaende:[...x.zustaende]});
export function pruefen(x){
  if(!x||typeof x!=='object'||Array.isArray(x)||Object.keys(x).sort().join(',')!=='thema,version,zustaende')throw new Error('Das Dateiformat ist nicht gültig.');
  if(x.version!==VERSION)throw new Error('Diese Lernpass-Version wird nicht unterstützt.');
  if(x.thema!==THEMA)throw new Error('Dieser Lernpass gehört zu einem anderen Thema.');
  if(!Array.isArray(x.zustaende)||x.zustaende.length!==ZIELE.length||![...x.zustaende].every(n=>Number.isInteger(n)&&n>=0&&n<=3))throw new Error('Die Zielzustände sind ungültig.');
  return kopie(x);
}
export function dateiLesen(text){
  if(typeof text!=='string'||text.length>65536)throw new Error('Die Datei ist größer als 64 KiB.');
  let x;try{x=JSON.parse(text)}catch{throw new Error('Das ist keine gültige Lernpass-Datei.')}
  return pruefen(x);
}
// Vorsichtig zusammenführen: Bei zwei widersprüchlichen, geübten Ständen wird der niedrigere gewählt.
export function zusammen(a,b){a=pruefen(a);b=pruefen(b);return {...a,zustaende:a.zustaende.map((z,i)=>!z?b.zustaende[i]:!b.zustaende[i]?z:Math.min(z,b.zustaende[i]))}}
const fehlerText='Der Browserspeicher ist nicht verfügbar. Der aktuelle Stand bleibt nur auf dieser Seite. Sichere bei Bedarf die Datei.';
const konfliktText='Der Lernpass wurde in einem anderen Tab geändert oder gelöscht. Lade die Seite neu, bevor du weiterspeicherst.';

export class Lernpass{
  constructor(speicher){
    this.speicher=speicher;this.daten=leer();this.aktiv=false;this.roh=null;this.hinweis='';this.blockiert=false;this.konflikt=false;
    try{this.roh=speicher.getItem(SCHLUESSEL);if(this.roh!==null){this.daten=dateiLesen(this.roh);this.aktiv=true}}
    catch{this.hinweis=this.roh!==null?'Gespeicherte Daten sind ungültig. Lösche den Lernpass bewusst, um neu zu beginnen.':fehlerText;this.blockiert=true}
  }
  stand(){return kopie(this.daten)}
  aktuell(){try{return this.speicher.getItem(SCHLUESSEL)===this.roh}catch{return false}}
  schreiben(daten,aktiv=this.aktiv){
    daten=pruefen(daten);
    if(this.konflikt)throw new Error(konfliktText);
    if(!aktiv){this.daten=daten;return false}
    if(this.blockiert){this.daten=daten;this.hinweis=fehlerText;return false}
    // Veraltete Tabs dürfen einen später gelöschten oder geänderten Lernpass nicht wiederherstellen.
    if(!this.aktuell()){this.konflikt=true;this.hinweis=konfliktText;throw new Error(konfliktText)}
    const roh=JSON.stringify(daten);
    try{this.speicher.setItem(SCHLUESSEL,roh);if(this.speicher.getItem(SCHLUESSEL)!==roh)throw new Error('Speicherprüfung');this.roh=roh;this.aktiv=true;this.hinweis='';this.daten=daten;return true}
    catch{this.daten=daten;this.aktiv=false;this.blockiert=true;this.hinweis=fehlerText;return false}
  }
  einschalten(){return this.schreiben(this.daten,true)}
  importieren(daten,modus){
    const neu=modus==='zusammen'?zusammen(this.daten,daten):modus==='ersetzen'?pruefen(daten):null;
    if(!neu)throw new Error('Bitte wähle, wie der Lernpass übernommen werden soll.');
    return this.schreiben(neu)
  }
  loeschen(){
    // Löschen und Opt-out sind bewusst; nur dieser Schlüssel, niemals clear().
    try{this.speicher.removeItem(SCHLUESSEL);if(this.speicher.getItem(SCHLUESSEL)!==null)throw new Error('Löschen fehlgeschlagen')}
    catch{this.hinweis='Der Browserspeicher konnte nicht sicher gelöscht werden. Bitte prüfe die Website-Daten in den Browser-Einstellungen.';return false}
    this.daten=leer();this.roh=null;this.aktiv=false;this.hinweis='';this.blockiert=false;this.konflikt=false;return true
  }
  // Ein neuer Übungsstart (nicht bloß Wechsel einer Frage) ist die Sitzungsgrenze.
  uebung(){
    const basis=this.stand(),erledigt=new Set();
    const varianten=ziel=>{
      if(!Object.hasOwn(PILOT,ziel))throw new Error('Dieses Ziel ist noch nicht im Prototyp eingebunden.');
      return [...(basis.zustaende[ZIELE.indexOf(ziel)]>=2?PILOT[ziel].b:PILOT[ziel].a)]
    };
    return {varianten,antwort:(ziel,variante,richtig,hilfe=0)=>{
      if(!varianten(ziel).includes(variante)||typeof richtig!=='boolean'||!Number.isInteger(hilfe)||hilfe<0||hilfe>3||erledigt.has(ziel))throw new Error('Diese Antwort zählt nicht erneut.');
      const d=this.stand(),i=ZIELE.indexOf(ziel),alt=d.zustaende[i];
      if(!richtig)d.zustaende[i]=Math.max(1,alt-1);
      else if(hilfe>=2)d.zustaende[i]=Math.max(1,alt);
      else d.zustaende[i]=Math.max(alt,basis.zustaende[i]>=2?3:2);
      this.schreiben(d);erledigt.add(ziel);return d.zustaende[i];
    }}
  }
}
export function browserLernpass(){
  let storage;try{storage=window.localStorage}catch{}
  return new Lernpass(storage)
}

// Browserlokaler Dateiexport, kein Netzwerk und keine Daten in URL oder Dateiname.
export function dateiSpeichern(daten){
 const u=URL.createObjectURL(new Blob([JSON.stringify(pruefen(daten))],{type:'application/json'})),a=document.createElement('a');
 a.href=u;a.download='pug-lernpass.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000);
}
export async function dateiOeffnen(f){
 if(!f)throw new Error('Keine Datei ausgewählt.');
 if(f.size>65536)throw new Error('Die Datei ist größer als 64 KiB.');
 return dateiLesen(await f.text());
}
