// Hilfen für Tests: Schlüsselaufgabe (R-64) mitschneiden und mit echten Eingaben lösen oder verfehlen. Kein eigener Test.
export const mitschneiden=f=>f.evaluate(()=>{for(const k in SA_AUFGABE){const g=SA_AUFGABE[k];SA_AUFGABE[k]=()=>window.saLetzte=g()}});
export async function beantworten(f,richtig=true){
 const a=await f.evaluate(()=>window.saLetzte);
 if(a.plaetze){for(const [i,[,[p,g]]] of a.plaetze.entries())await f.locator(richtig||i===0?`.schluessel [data-p="${p}"][data-g="${g}"]`:`.schluessel [data-p="${p}"]:not([data-g="${g}"])`).first().click();return a}
 for(const [i,[,w]] of (a.felder||a.zeilen).entries()){
  const wert=richtig||i>0?w:a.felder?w+1:(w+1)%a.wahl.length;
  if(a.felder)await f.locator('#sa'+i).fill(String(wert));else await f.locator('#sa'+i).selectOption(String(wert))}
 await f.locator('#saok').click();return a}
