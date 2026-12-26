// R-07 · ChatGPT · 26.12.2026 · isolierter Serverprototyp
// Der Aufrufer ordnet jede Verbindung einer stabilen, raumlokalen ID zu.
// Pro Raum eine Instanz. Keine Namen, keine Persistenz, keine Client-Punktwerte.
const symbole = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar'.split(' ');
const schalen = z => [Math.min(z,2), Math.min(z-2,8), z-10].filter(n=>n>0);
const reihenfolge = [3,11,2,10,18,1,4,12,5,13,6,14,7,15,8,16,9,17];

export function klasse(ids) {
  if (!Array.isArray(ids) || !ids.length || ids.length>40 ||
      new Set(ids).size!==ids.length || ids.some(id=>typeof id!=='string'||!id))
    throw new Error('1 bis 40 eindeutige Sitzungen erforderlich');
  const auftraege = new Map(ids.map(id=>[id,[]]));
  const felder = symbole.map(()=>({bedarf:0,erledigt:0}));
  const anzahl = Math.max(18,ids.length);
  for(let i=0;i<anzahl;i++) {
    const z=reihenfolge[i%18], art=['bauen','orten','ableiten'][Math.floor(i/18)];
    auftraege.get(ids[i%ids.length]).push({nr:i+1,z,art});
    felder[z-1].bedarf++;
  }
  let pause=false, fertig=0;
  function tafel() {
    return {pause,fertig,anzahl,felder:felder.map(({bedarf,erledigt},i)=>
      erledigt===bedarf ? symbole[i] : null)};
  }
  function sicht(id) {
    const a=auftraege.get(id)?.[0];
    if(!a) return null;
    const {nr,z,art}=a, s=schalen(z);
    if(art==='bauen') return {nr,art,ordnungszahl:z};
    if(art==='orten') return {nr,art,schalen:s};
    return {nr,art,periode:s.length,hauptgruppe:z===2?8:s.at(-1)};
  }
  function zug(id,m) {
    const liste=auftraege.get(id), a=liste?.[0];
    if(pause || !a || m?.nr!==a.nr) return {ok:false,hinweis:'Stand neu abrufen.'};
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
    liste.shift();
    felder[a.z-1].erledigt++;
    fertig++;
    return {ok:true,hinweis:'Dein Beitrag zählt. Das Feld erscheint, sobald alle zugehörigen Aufgaben gelöst sind.'};
  }
  return {tafel,sicht,zug,pausieren:wert=>{pause=wert===true;}};
}
