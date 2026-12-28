const assert=require('node:assert/strict'),L=require('./labor-regeln.js');
for(const unknown of ['li','na','k']){
 const s=L.neuer(unknown),doit=a=>{let r=L.act(s,a);assert(r.ok,r.message);return r},fail=a=>assert.equal(L.act(s,a).ok,false);
 fail({type:'plan',frage:'',hypothese:'?',variable:'probe'});
 fail({type:'plan',frage:'Welche Probe?',hypothese:'X zeigt gelb',variable:'alles'});
 doit({type:'plan',frage:'Welche Probe ist X?',hypothese:'Ich vermute Natrium.',variable:'probe'});
 fail({type:'take',item:'brenner'});doit({type:'walk',station:'sicherheit'});
 doit({type:'take',item:'brille'});fail({type:'take',item:'brille'});doit({type:'equip'});
 doit({type:'walk',station:'material'});for(const item of ['unterlage','brenner','halter','mikroskop'])doit({type:'take',item});
 doit({type:'walk',station:'proben'});for(const item of L.RUNS)doit({type:'take',item});
 doit({type:'walk',station:'bank'});fail({type:'ready'});fail({type:'place',item:'mikroskop',slot:'waerme'});fail({type:'place',item:'brenner',slot:'probe'});
 for(const item of ['unterlage','brenner','halter','li'])doit({type:'place',item,slot:L.ITEMS[item].slot});
 assert.deepEqual([...s.setup.referenzen].sort(),[...L.RUNS].sort());
 assert(!L.protokoll(s).material.includes('Mikroskop'));
 doit({type:'ready'});fail({type:'run',sample:'x'});for(const sample of ['leer','x','k','li','na']){doit({type:'run',sample});assert.equal(L.wahrnehmung(s).farbe,L.ITEMS[sample==='x'?unknown:sample].farbe);fail({type:'observe',text:''});fail({type:'walk',station:'protokoll'});doit({type:'observe',text:'Eigene Beobachtung '+sample});}
 assert.equal(s.phase,'auswertung');fail({type:'conclude',result:unknown,grund:'X',hypStatus:'offen'});doit({type:'walk',station:'protokoll'});
 fail({type:'conclude',result:unknown,grund:'',hypStatus:'offen'});
 const irrt=JSON.parse(JSON.stringify(s)),falsch=['li','na','k'].find(x=>x!==unknown),zu={type:'conclude',result:falsch,grund:'Irrtum',hypStatus:'offen'};
 assert.equal(L.act(irrt,zu).nochmal,true);assert.equal(irrt.phase,'auswertung');assert.equal(L.act(irrt,zu).ok,true);assert.equal(irrt.phase,'quiz');assert(L.alsText(irrt).includes('weicht von der Simulation ab'));
 doit({type:'conclude',result:unknown,grund:'Meine Notizen passen.',hypStatus:'offen'});
 fail({type:'quiz',id:L.QUESTIONS[1].id,answer:0});
 for(const q of L.QUESTIONS)assert(doit({type:'quiz',id:q.id,answer:q.correct}).correct);
 assert.equal(s.phase,'fertig');let p=L.protokoll(s);
 assert.equal(p.beobachtung.length,5);assert(p.beobachtung.every(x=>x.text.startsWith('Eigene Beobachtung')));assert.equal(p.auswertung.zuordnung,L.ITEMS[unknown].element);assert.equal(p.material.length,4);assert.equal(p.chem.length,5);assert(L.alsText(s).includes('FORSCHUNGSFRAGE'));assert(!L.alsText(s).includes('Mikroskop'));
}
// R-55 · Jede Antwortfolge im Solo- und im Teamfall. Kein Ergebnis oder Lösungswort nach dem ersten Fehler.
const quizStart=s=>{s.phase='quiz';s.station='protokoll';return s};
for(const init of [()=>L.neuer('k'),()=>L.teamfall('427',2,1),()=>L.teamfall('427',3,2)]){
 for(const folge of ['r','fr','ff']){
  const s=quizStart(init());
  for(const q of L.QUESTIONS){
   const f=(q.correct+1)%4,ff=(q.correct+2)%4,n=s.quiz.length,zug=answer=>L.act(s,{type:'quiz',id:q.id,answer});
   const r=zug(folge==='r'?q.correct:f);assert(r.ok&&r.first);
   if(folge==='r'){assert(r.correct&&r.firstCorrect&&!r.retry)}
   else{
    assert(r.retry&&!r.correct&&!('firstCorrect' in r));assert.notEqual(r.message,q.feedback);
    assert.equal(s.phase,'quiz');assert.equal(s.quiz.length,n);
    assert.equal(s.quizFirst,f);assert.equal(zug(f).ok,false);
    const r2=zug(folge==='fr'?q.correct:ff);assert(r2.ok&&!r2.first&&!r2.firstCorrect&&!r2.retry);assert.equal(r2.correct,folge==='fr');assert.equal(r2.message,q.feedback);
   }
   assert.deepEqual(s.quiz[n],{id:q.id,correct:folge==='r',solved:folge!=='ff'});
   assert.equal(s.quizFirst,null);
  }
  assert.equal(s.phase,'fertig');
  assert.equal(L.act(s,{type:'quiz',id:L.QUESTIONS[1].id,answer:0}).ok,false);
 }
}
console.log('R-55: 9 Solo-/Team-Varianten, je zwei Fragen, r/fr/ff, Wiederholungssperre, Erstwert und Abschluss geprüft.');
const s=L.neuer('k');assert.equal(L.protokoll(s).status,'Zwischenstand');
console.log('Regeltest bestanden: drei Varianten, Aufbausperren, falsche Auswahl, richtige Reihenfolge, Beobachtung, Schlussfolgerung, Quiz, Protokoll.');
