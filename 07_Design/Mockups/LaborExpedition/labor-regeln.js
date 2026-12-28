/* R-32 · Labor-Expedition. Deterministischer Kern; nur virtuelles Experiment, kein realer Versuchsaufbau. */
(function(root){
'use strict';
const ITEMS={
 brille:{name:'Schutzbrille',station:'sicherheit',slot:'schutz',typ:'Sicherheitsausrüstung'},
 brenner:{name:'Simulationsbrenner',station:'material',slot:'waerme',typ:'Material'},
 unterlage:{name:'Keramikunterlage',station:'material',slot:'platz',typ:'Material'},
 halter:{name:'Probenhalter',station:'material',slot:'probe',typ:'Material'},
 mikroskop:{name:'Mikroskop',station:'material',typ:'Material'},
 lineal:{name:'Lineal',station:'material',typ:'Material'},
 li:{name:'Lithiumchlorid (LiCl)',station:'proben',slot:'referenzen',typ:'Chemikalie',farbe:'#e23b67',sicht:'kräftig karminrot',element:'Lithium'},
 na:{name:'Natriumchlorid (NaCl)',station:'proben',slot:'referenzen',typ:'Chemikalie',farbe:'#ffd13c',sicht:'leuchtend gelb',element:'Natrium'},
 k:{name:'Kaliumchlorid (KCl)',station:'proben',slot:'referenzen',typ:'Chemikalie',farbe:'#ba9cf7',sicht:'blass violett / lila',element:'Kalium'},
 leer:{name:'Blindprobe (ohne Metallsalz)',station:'proben',slot:'referenzen',typ:'Chemikalie',farbe:'#70b9ee',sicht:'bläulich, keine zusätzliche charakteristische Farbe',element:''},
 x:{name:'Unbekannte Probe X',station:'proben',slot:'referenzen',typ:'Chemikalie'}
};
const SLOTS={platz:'Arbeitsfläche',waerme:'Wärmequelle',probe:'Probenhalterung',referenzen:'Probenablage'};
const REQUIRED=['brille','unterlage','brenner','halter','leer','li','na','k','x'];
const RUNS=['leer','li','na','k','x'];
const QUESTIONS=[
 {id:'P-04a',q:'Zu welcher Elementfamilie gehört Kalium aus Hauptgruppe I?',a:['Halogene','Edelgase','Erdalkalimetalle','Alkalimetalle'],correct:3,feedback:'Die Metalle der ersten Hauptgruppe heißen Alkalimetalle.'},
 {id:'P-22e',q:'Warum gehört Natrium (2 · 8 · 1) zur Familie von Lithium (2 · 1), obwohl es in der Reihenfolge direkt auf Neon (2 · 8) folgt?',a:['Lithium und Natrium haben je ein Außenelektron.','Lithium und Natrium haben je zwei besetzte Schalen.','Neon und Natrium besitzen gleich viele Protonen.','Neon und Natrium haben beide eine volle Außenschale.'],correct:0,feedback:'Die Protonenzahl legt die Reihenfolge fest. Für die chemische Ähnlichkeit ist die wiederkehrende Besetzung der Außenschale entscheidend.'}
];
const trim=(v,max=600)=>typeof v==='string'?v.trim().slice(0,max):'';
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
// Tischgruppen ohne Netzwerk. Die Fallnummer bestimmt nur die gemeinsame Probe X.
const teams={2:[['li','k'],['na']],3:[['li'],['na'],['k']]};
function eigenerVersuch(s,k){return !s.team||k==='leer'||k==='x'||teams[s.team.size][s.team.role].includes(k)}
function vorgaben(s){return REQUIRED.filter(k=>!RUNS.includes(k)||eigenerVersuch(s,k))}
function teamfall(code,size,role){
 if(!/^[1-9][0-9]{2}$/.test(String(code))||![2,3].includes(size)||!Number.isInteger(role)||!teams[size][role])throw Error('Prüfe Fallnummer und Rolle.');
 const s=neuer(['li','na','k'][(+code*7+Math.floor(+code/10)*5+Math.floor(+code/100))%3]);
 s.team={code:String(code),size,role};return s
}
function neuer(unknown='na'){
 if(!['li','na','k'].includes(unknown))throw Error('Unbekannte Probenvariante');
 return {version:1,phase:'planung',station:'start',frage:'',hypothese:'',variable:'',unknown,inventory:[],used:[],setup:{platz:null,waerme:null,probe:null,referenzen:[]},protected:false,observations:{},running:null,steps:[],result:null,grund:'',hypStatus:'',quiz:[],quizFirst:null,hint:0,vergleiche:0};
}
const fail=m=>({ok:false,message:m}),ok=m=>({ok:true,message:m});
function log(s,t){s.steps.push(t)}
function act(s,a){
 if(!a||typeof a.type!=='string')return fail('Unbekannte Aktion.');
 switch(a.type){
 case 'plan':{
  if(s.phase!=='planung')return fail('Die Planung ist bereits festgehalten.');
  const f=trim(a.frage),h=trim(a.hypothese);
  if(!f||!h||f.includes('…')||h.includes('…')||/^(Welche Flammenfarbe|Welches Metall)\s*\??$/i.test(f)||/\b(weil|wenn|dann|wie|bei)\s*[.,]?$/i.test(h))return fail('Ergänze die Satzanfänge. Welche Beobachtung erwartest du?');
  if(a.variable!=='probe')return fail('Für einen fairen Vergleich änderst du nur die Probe. Die simulierten Bedingungen bleiben gleich.');
  Object.assign(s,{phase:'aufbau',frage:f,hypothese:h,variable:a.variable});
  log(s,'Forschungsfrage und Hypothese festgehalten; nur die Probe wird verändert.');return ok('Auftrag angenommen. Sammle Ausrüstung und Proben.');
 }
 case 'walk':
  if(s.phase!=='aufbau'&&s.phase!=='untersuchung'&&s.phase!=='auswertung'&&s.phase!=='quiz'&&s.phase!=='fertig')return fail('Plane zuerst.');
  if(!['start','sicherheit','material','proben','bank','protokoll','mitte','links','rechts','linksoben','rechtsoben'].includes(a.station))return fail('Diesen Ort gibt es nicht.');
  if(s.running)return fail('Schreibe erst deine Beobachtung auf.');s.station=a.station;return ok('');
 case 'take':{
  if(s.phase!=='aufbau')return fail('Die Sammelphase ist abgeschlossen.');
  if(!own(ITEMS,a.item)||ITEMS[a.item].station!==s.station)return fail('Gehe zum passenden Lager.');
  if(RUNS.includes(a.item)&&!eigenerVersuch(s,a.item))return fail('Diese Referenz untersucht dein Team.');
  if(s.inventory.includes(a.item)||s.used.includes(a.item))return fail('Das hast du bereits.');
  s.inventory.push(a.item);return ok(ITEMS[a.item].name+' eingepackt.');
 }
 case 'equip':
  if(s.phase!=='aufbau'||s.station!=='sicherheit'||!s.inventory.includes('brille'))return fail('Hole die Schutzbrille am Sicherheitsplatz.');
  if(s.protected)return fail('Du trägst die Brille bereits.');
  s.protected=true;s.inventory=s.inventory.filter(x=>x!=='brille');s.used.push('brille');log(s,'Schutzbrille in der Simulation angelegt.');return ok('Geschützt! Weiter zum Lager.');
 case 'place':{
  if(s.phase!=='aufbau'||s.station!=='bank')return fail('Baue am Experimentiertisch auf.');
  if(!s.inventory.includes(a.item)||!own(ITEMS,a.item)||!own(SLOTS,a.slot))return fail('Wähle ein getragenes Objekt und einen Platz.');
  if(ITEMS[a.item].slot!==a.slot)return fail('Das passt hier nicht. Prüfe, welche Aufgabe das Gerät hat.');
  if(a.slot!=='referenzen'&&s.setup[a.slot])return fail('Dieser Platz ist schon belegt.');
  // Proben kommen gemeinsam in den Ständer. Fünfmal derselbe Handgriff wäre nur Tipparbeit.
  const dazu=a.slot==='referenzen'?s.inventory.filter(x=>ITEMS[x].slot==='referenzen'):[a.item];
  if(a.slot==='referenzen')s.setup[a.slot].push(...dazu);else s.setup[a.slot]=a.item;
  s.inventory=s.inventory.filter(x=>!dazu.includes(x));s.used.push(...dazu);log(s,dazu.map(x=>ITEMS[x].name).join(', ')+' auf '+SLOTS[a.slot]+' platziert.');return ok('Platziert: '+(dazu.length>1?dazu.length+' Proben':ITEMS[a.item].name));
 }
 case 'ready':
  if(s.phase!=='aufbau'||s.station!=='bank')return fail('Gehe zum Experimentiertisch.');
  if(!s.protected)return fail('Deine Schutzbrille fehlt.');
  if(vorgaben(s).some(x=>!s.used.includes(x)))return fail('Kontrolliere Aufbau und Probenablage. Es fehlt noch etwas.');
  s.phase='untersuchung';log(s,'Virtueller Aufbau geprüft. Vergleiche unter gleichen simulierten Bedingungen.');return ok('Aufbau geprüft. Starte die Blindprobe.');
 case 'run':{
  if(s.phase!=='untersuchung'||s.station!=='bank'||s.running)return fail('Schließe zuerst die laufende Beobachtung ab.');
  if(!RUNS.includes(a.sample)||own(s.observations,a.sample))return fail('Diese Probe hast du schon untersucht.');
  // Nur die Blindprobe liegt fest. Danach plant das Kind die Reihenfolge selbst.
  if(a.sample!=='leer'&&!own(s.observations,'leer'))return fail('Beginne ohne Metallsalz. Sonst weißt du nicht, wie die Flamme allein aussieht.');
  s.running=a.sample;
  if(!eigenerVersuch(s,a.sample))return ok('Frage dein Team nach der Beobachtung.');
  log(s,'Flammenfärbung simuliert: '+ITEMS[a.sample].name+'.');return ok('Beobachte das Signal und notiere, was du siehst.');
 }
 case 'observe':{
  if(s.phase!=='untersuchung'||!s.running)return fail('Starte erst einen Vergleich.');
  const desc=trim(a.text,450);if(!desc)return fail('Trage deine eigene Beobachtung ein.');
  if(!eigenerVersuch(s,s.running))log(s,ITEMS[s.running].name+': Beobachtung aus dem Team übernommen.');
  s.observations[s.running]=desc;s.running=null;
  if(RUNS.every(x=>own(s.observations,x))){s.phase='auswertung';return ok('Alle Beobachtungen notiert. Gehe zum Protokollplatz.')}
  return ok('Notiert. Nächste Probe.');
 }
 case 'conclude':
  if(s.phase!=='auswertung'||s.station!=='protokoll')return fail('Gehe zum Protokollplatz.');
  if(!['li','na','k'].includes(a.result)||!trim(a.grund)||!['gestuetzt','nicht-gestuetzt','offen'].includes(a.hypStatus))return fail('Wähle ein Ergebnis, begründe und prüfe deine Hypothese.');
  s.vergleiche++;
  // Beim ersten Irrtum geht es zurück zu den Beobachtungen, die Lösung bleibt offen.
  if(a.result!==s.unknown&&s.vergleiche<2){log(s,'Zuordnung geprüft: passt nicht. Erneuter Vergleich angeboten.');return {ok:false,nochmal:true,message:'Das passt noch nicht. Vergleiche die Flammen noch einmal nebeneinander.'}}
  s.result=a.result;s.grund=trim(a.grund);s.hypStatus=a.hypStatus;s.phase='quiz';return ok(a.result===s.unknown?'Deine Zuordnung passt zum simulierten Ergebnis.':'Auch diese Zuordnung passt nicht. Gleich siehst du die Auflösung.');
 case 'quiz':{
  if(s.phase!=='quiz'||s.station!=='protokoll')return fail('Schließe zuerst die Auswertung ab.');
  const q=QUESTIONS[s.quiz.length];
  if(!q||a.id!==q.id||!Number.isInteger(a.answer)||a.answer<0||a.answer>3)return fail('Wähle eine Antwort.');
  const first=s.quizFirst===null;
  if(!first&&a.answer===s.quizFirst)return fail('Diese Antwort hast du bereits gewählt.');
  const correct=a.answer===q.correct;
  if(first&&!correct){
   s.quizFirst=a.answer;
   return {ok:true,correct:false,first,retry:true,message:'Wähle noch einmal.'};
  }
  // Nur die erste Antwort zählt, auch wenn die zweite richtig ist.
  const firstCorrect=first&&correct;
  s.quiz.push({id:q.id,correct:firstCorrect,solved:correct});
  s.quizFirst=null;
  if(s.quiz.length===QUESTIONS.length)s.phase='fertig';
  return {ok:true,correct,first,firstCorrect,message:q.feedback};
 }
 default:return fail('Unbekannte Aktion.');
 }
}
function wahrnehmung(s){if(!s.running||!eigenerVersuch(s,s.running))return null;const p=ITEMS[s.running==='x'?s.unknown:s.running];return {farbe:p.farbe,sicht:p.sicht}}
function protokoll(s){
 const used=s.used.filter(x=>own(ITEMS,x));
 const material=used.filter(x=>ITEMS[x].typ!=='Chemikalie').map(x=>ITEMS[x].name);
 const chem=used.filter(x=>ITEMS[x].typ==='Chemikalie').map(x=>ITEMS[x].name);
 return {titel:'Labor-Expedition – Die Probe X',status:s.phase==='fertig'?'abgeschlossen':'Zwischenstand',frage:s.frage,hypothese:s.hypothese,variable:s.variable==='probe'?'Veränderte Variable: Probe; simulierte Bedingungen gleich.':'',material,chem,schritte:[...s.steps],beobachtung:RUNS.filter(x=>own(s.observations,x)).map(x=>({probe:ITEMS[x].name+(eigenerVersuch(s,x)?'':' (Teamangabe)'),text:s.observations[x]})),auswertung:s.result?{zuordnung:ITEMS[s.result].element,grund:s.grund,hypothesenpruefung:({gestuetzt:'wird gestützt','nicht-gestuetzt':'wird nicht gestützt',offen:'bleibt offen'})[s.hypStatus],abgleich:s.result===s.unknown?'Zuordnung stimmt mit der Simulation überein.':'Zuordnung weicht von der Simulation ab; erwartet: '+ITEMS[s.unknown].element+'.'}:null};
}
function alsText(s){
 const p=protokoll(s);return [p.titel,'Virtueller Versuch · '+p.status+(s.team?' · Fall '+s.team.code+' · Rolle '+'ABC'[s.team.role]+' von '+s.team.size:''),'','FORSCHUNGSFRAGE',p.frage||'–','','HYPOTHESE',p.hypothese||'–',p.variable,'','MATERIAL / SICHERHEIT',p.material.join(', ')||'–','','PROBEN',p.chem.join(', ')||'–','','VERSUCHSDURCHFÜHRUNG (aus Spielhandlungen)',...p.schritte.map((x,i)=>(i+1)+'. '+x),'','BEOBACHTUNGEN (selbst erfasst)',...p.beobachtung.map(x=>x.probe+': '+x.text),'','AUSWERTUNG',p.auswertung?('Zuordnung: '+p.auswertung.zuordnung+'\nBegründung: '+p.auswertung.grund+'\nHypothese: '+p.auswertung.hypothesenpruefung+'\nAbgleich: '+p.auswertung.abgleich):'–','','Modellgrenze: Die Farben sind simuliert. In realen Mischproben können Farben einander überdecken; weitere Verfahren können nötig sein. Keine praktische Versuchsanleitung.'].join('\n')
}
const api={teamfall,eigenerVersuch,vorgaben,ITEMS,SLOTS,REQUIRED,RUNS,QUESTIONS,neuer,act,wahrnehmung,protokoll,alsText};
root.LaborRegeln=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
