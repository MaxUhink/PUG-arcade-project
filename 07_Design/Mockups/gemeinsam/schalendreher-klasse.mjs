// R-07 · ChatGPT · 26.12.2026 · isolierter Serverprototyp
// Der Aufrufer ordnet jede Verbindung einer stabilen, raumlokalen ID zu.
// Pro Raum eine Instanz. Keine Namen, keine Persistenz, keine Client-Punktwerte.
const DAUER = 15 * 60 * 1000;
const symbole = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar'.split(' ');
const schalen = z => [Math.min(z,2), Math.min(z-2,8), z-10].filter(n=>n>0);
const reihenfolge = [3,11,2,10,18,1,4,12,5,13,6,14,7,15,8,16,9,17];


// KI-039. Pause, Räume und Berechtigungen liegen beim Plattformserver.
// Eine Runde je Instanz. nr bleibt bei der Übergabe unverändert.
export function neu(ids,{modus,ohneZeit}={}) {
  if(!Array.isArray(ids)||ids.length>40||new Set(ids).size!==ids.length||
      ids.some(id=>typeof id!=='string'||!id)) throw new Error('Ungültige Sitzungen');
  const g={phase:'sammeln',personen:new Map(),offen:[],felder:symbole.map(()=>0),
    fertig:0,anzahl:0,restMs:DAUER};
  for(const id of ids) dazu(g,id);
  return g;
}

function auftrag(g,id,z,art) {
  g.offen.push({nr:++g.anzahl,z,art,ursprung:id,bei:id});
  g.felder[z-1]++;
}

export function start(g) {
  if(g.phase!=='sammeln') return false;
  const ids=[...g.personen.keys()];
  if(!ids.length) return false;
  for(let i=0;i<Math.max(18,ids.length);i++)
    auftrag(g,ids[i%ids.length],reihenfolge[i%18],['bauen','orten','ableiten'][Math.floor(i/18)]);
  g.phase='spiel';
  verteile(g);
  return true;
}

function verteile(g) {
  const aktiv=new Map();
  for(const [id,p] of g.personen) if(p.da) aktiv.set(id,0);
  const verfuegbar=id=>{
    const p=g.personen.get(id);
    return p && (p.da || p.ms<10000);
  };
  for(const a of g.offen) {
    if(verfuegbar(a.ursprung)) a.bei=a.ursprung;
    else if(!verfuegbar(a.bei)) a.bei=null;
    if(aktiv.has(a.bei)) aktiv.set(a.bei,aktiv.get(a.bei)+1);
  }
  for(const a of g.offen) if(!a.bei && aktiv.size) {
    const [id,n]=[...aktiv].sort((a,b)=>a[1]-b[1])[0];
    a.bei=id;
    aktiv.set(id,n+1);
  }
  for(const [id,p] of g.personen) {
    const aktuell=g.offen.find(a=>a.bei===id && a.ursprung===id) ??
      g.offen.find(a=>a.bei===id);
    if(p.aktuell!==aktuell) p.meldung=null;
    p.aktuell=aktuell;
  }
}

export function da(g,id,ja) {
  const p=g.personen.get(id);
  if(!p||p.da===ja||typeof ja!=='boolean') return false;
  p.da=ja; p.ms=0;
  verteile(g);
  return true;
}
export function takt(g,ms) {
  if(g.phase!=='spiel'||!Number.isFinite(ms)||ms<=0) return false;
  // Die Lehrkraft pausiert den Takt für den gesamten Raum.
  g.restMs=Math.max(0,g.restMs-ms);
  if(!g.restMs) {
    g.phase='ende';
    return true;
  }
  let wechsel=false;
  for(const p of g.personen.values()) if(!p.da && p.ms<10000) {
    p.ms+=ms;
    if(p.ms>=10000) wechsel=true;
  }
  if(wechsel) verteile(g);
  return wechsel;
}
export function weg(g,id) {
  if(!g.personen.delete(id)) return false;
  for(const a of g.offen) if(a.ursprung===id) a.ursprung=null;
  verteile(g);
  return true;
}
export function dazu(g,id) {
  if(g.personen.has(id)) return da(g,id,true);
  if(!id||typeof id!=='string'||g.personen.size>=40||g.phase==='ende') return false;
  g.personen.set(id,{da:true,ms:0,meldung:null});
  if(g.phase==='spiel') {
    // Erst verwaiste Aufträge übernehmen. Niemals fertige Felder erneut schließen.
    const frei=g.offen.find(a=>!a.ursprung);
    if(frei) frei.ursprung=id;
    else {
      const z=reihenfolge.filter(z=>g.felder[z-1]>0)
        .sort((a,b)=>g.felder[a-1]-g.felder[b-1])[0];
      const arten=['orten','ableiten','bauen'];
      auftrag(g,id,z,arten.find(art=>!g.offen.some(a=>a.z===z&&a.art===art))??'orten');
    }
    verteile(g);
  }
  return true;
}

export function tafel(g,namen) {
  return {phase:g.phase,zeitende:g.restMs===0,minuten:Math.ceil(g.restMs/60000),fertig:g.fertig,anzahl:g.anzahl,
    felder:g.felder.map((n,i)=>g.phase!=='sammeln'&&!n?symbole[i]:null)};
}
function karte(a) {
  if(!a) return null;
  const {nr,z,art}=a, s=schalen(z);
  if(art==='bauen') return {nr,art,ordnungszahl:z};
  if(art==='orten') return {nr,art,schalen:s};
  return {nr,art,periode:s.length,hauptgruppe:z===2?8:s.at(-1)};
}
export function sicht(g,id,namen) {
  const p=g.personen.get(id);
  if(!p) return null;
  return {...tafel(g),auftrag:g.phase==='spiel'?karte(p.aktuell):null,meldung:p.meldung && {...p.meldung}};
}
function pruefe(a,m) {
  const s=schalen(a.z);
  const fehler=hinweis=>({ok:false,hinweis});
  if(a.art!=='orten') {
    if(!Array.isArray(m.schalen)||m.schalen.length!==s.length||
        s.some((n,i)=>m.schalen[i]!==n))
      return fehler('Fülle von innen. Bei den ersten 18 Elementen verteilst du höchstens 2, dann 8, dann 8 Elektronen.');
  }
  if(a.art!=='ableiten') {
    if(m.periode!==s.length) return fehler('Zähle die besetzten Schalen.');
    if(m.hauptgruppe!==(a.z===2?8:s.at(-1)))
      return fehler(a.z===2?'Die erste Schale ist voll. Wo stehen die Edelgase?':'Zähle die Außenelektronen.');
  } else if(m.ordnungszahl!==a.z) return fehler('Zähle alle Elektronen des neutralen Atoms.');
  return {ok:true,hinweis:'Dein Beitrag zählt. Das Feld erscheint, sobald alle zugehörigen Aufgaben gelöst sind.'};
}
export function zug(g,id,m) {
  const p=g.personen.get(id), a=p?.aktuell;
  if(g.phase!=='spiel'||!p?.da||!a||m?.nr!==a.nr) return false;
  // Die Plattform akzeptiert nur flache Nachrichten.
  if(!Array.isArray(m.schalen)){
    const schalen=[m.k,m.l,m.m];
    while(schalen.at(-1)===0) schalen.pop();
    m={...m,schalen};
  }
  const ergebnis=pruefe(a,m);
  if(ergebnis.ok) {
    g.offen.splice(g.offen.indexOf(a),1);
    g.felder[a.z-1]--;
    g.fertig++;
    if(!g.offen.length) g.phase='ende';
    verteile(g);
  }
  p.folge=(p.folge||0)+1;
  p.meldung={nr:a.nr,folge:p.folge,...ergebnis};
  return true;
}

// Nur für den lokalen HTTP-Test der ersten Fassung. Kein zweiter Spielzustand.
export function klasse(ids) {
  const g=neu(ids);
  if(!start(g)) throw new Error('Sitzung fehlt');
  let pause=false;
  return {
    tafel:()=>({...tafel(g),pause}),
    sicht:id=>sicht(g,id)?.auftrag??null,
    zug:(id,m)=>!pause && zug(g,id,m)?sicht(g,id).meldung:{ok:false,hinweis:'Stand neu abrufen.'},
    pausieren:wert=>{pause=wert===true;}
  };
}
