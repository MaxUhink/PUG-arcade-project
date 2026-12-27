/* R-38 · Zusatzfall „Die gestörte Blindprobe“ (Idee ChatGPT, R-35). Nur virtuelle Versuche, nichts wird gespeichert. */
(function(root){
'use strict';
const FARBE={leer:['#70b9ee','bläulich'],li:['#e23b67','karminrot'],na:['#ffd13c','gelb'],k:['#ba9cf7','violett']};
const NAME={li:'Lithium',na:'Natrium',k:'Kalium'};
const GRUND={
 sauber:'Die Flamme ohne Salz ist unauffällig und X gleicht genau einer Vergleichsprobe.',
 schmutz:'Schon ohne Probe leuchtet es gelb. So kann ich X nicht zuordnen.',
 spur:'Ein kurzes Aufblitzen kann eine Verunreinigung sein, und nachprüfen kann ich nicht mehr.',
 kraeftig:'Gelb ist die kräftigste Farbe, also ist es Natrium.'
};
const HINWEIS=['Vergleiche erst die Flamme ohne Salz, dann X mit den Vergleichsproben.','Sieh dir die Flamme ohne Salz an. Ist sie so, wie du sie erwartest?','Wie lange leuchtet X gelb? Vergleiche das mit Natrium. Kannst du noch nachprüfen?'];
// zufall: zwei Zahlen 0 oder 1 bestimmen X in Fall 1 und Fall 2
function neu(zufall=[0,1]){return {fall:0,frisch:false,fehler:0,erst:0,fertig:false,x:[zufall[0]?'k':'li',zufall[1]?'k':'li']}}
function bilder(s){
 const b={leer:'leer',x:[s.x[0]],nachpruefbar:true};
 if(s.fall===1){b.leer=s.frisch?'leer':'na';b.x=[s.frisch?s.x[1]:'na']}
 if(s.fall===2){b.x=['na','leer'];b.nachpruefbar=false}
 return b
}
function loesung(s){
 if(s.fall===0)return {wahl:s.x[0],grund:'sauber'};
 if(s.fall===1)return s.frisch?{wahl:s.x[1],grund:'sauber'}:{wahl:'neu',grund:'schmutz'};
 return {wahl:'offen',grund:'spur'}
}
function weiter(s){s.fall++;s.frisch=false;s.fehler=0;if(s.fall>2){s.fall=2;s.fertig=true}}
function urteil(s,wahl,grund){
 if(s.fertig)return {ok:false,text:'Alle Fälle sind abgeschlossen.'};
 const b=bilder(s),l=loesung(s);
 if(wahl==='neu'&&!b.nachpruefbar)return {ok:false,text:'Von X ist nichts mehr da. Eine Nachprüfung geht nicht.'};
 // Eine unnötige Nachprüfung kostet nichts
 if(wahl==='neu'&&l.wahl!=='neu')return {ok:false,ohneFehler:true,text:'Neue Flamme ohne Salz: wieder bläulich. Die Nachprüfung war nicht nötig, aber sie schadet nicht.'};
 if(!wahl||!Object.prototype.hasOwnProperty.call(GRUND,grund))return {ok:false,ohneFehler:true,text:'Wähle ein Urteil und eine Begründung.'};
 if(wahl===l.wahl&&grund===l.grund){
  if(!s.fehler)s.erst++;
  if(l.wahl==='neu'){s.frisch=true;s.fehler=0;return {ok:true,stufe:true,text:'Gut gestoppt. Mit einem frischen Stäbchen ist die Flamme ohne Salz wieder bläulich. Sieh dir X jetzt noch einmal an.'}}
  const text=l.wahl==='offen'?'Richtig zurückgehalten. „Die Belege reichen nicht“ ist auch ein Ergebnis.':'Passt. X gleicht '+NAME[l.wahl]+', und die Kontrolle war sauber.';
  weiter(s);return {ok:true,text}
 }
 s.fehler++;
 if(s.fehler<2)return {ok:false,text:(wahl===l.wahl?'Dein Urteil passt, die Begründung noch nicht. ':'Das ist noch nicht belegt. ')+HINWEIS[s.fall]};
 const auf='Auflösung: '+(l.wahl==='neu'?'Erst die Kontrolle wiederholen.':l.wahl==='offen'?'Die Belege reichen nicht.':'X gleicht '+NAME[l.wahl]+'.')+' '+GRUND[l.grund];
 if(l.wahl==='neu'){s.frisch=true;s.fehler=0;return {ok:true,stufe:true,text:auf}}
 weiter(s);return {ok:true,text:auf}
}
const api={FARBE,NAME,GRUND,neu,bilder,loesung,urteil};
root.Blindprobe=api;if(typeof module==='object'&&module.exports)module.exports=api;
if(typeof document==='undefined')return;

const $=i=>document.getElementById(i),leicht=()=>document.body.classList.contains('leicht');
let s,wahl='',grund='',meldung='',alsText=false,gruende=[];
const flamme=(k,t)=>'<figure class="mini"><div class="flame" style="--flame:'+FARBE[k][0]+'"></div><figcaption>'+t+(alsText?'<small>'+FARBE[k][1]+'</small>':'')+'</figcaption></figure>';
function mischen(){gruende=Object.keys(GRUND);for(let i=gruende.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[gruende[i],gruende[j]]=[gruende[j],gruende[i]]}}
function zeigen(){
 const box=$('blind');
 if(s.fertig&&!meldung){box.innerHTML='<div class="box blind-box finish"><h2>Spurensuche abgeschlossen</h2><p><b>'+s.erst+' von 4</b> Entscheidungen waren beim ersten Versuch belegt.</p><p>Ein Beleg zählt erst, wenn die Kontrolle stimmt. Manchmal ist „noch offen“ die beste Antwort.</p><p class="muted">Vereinfachte Simulation. Keine Versuchsanleitung.</p><button id="b-neu" class="big">Noch einmal spielen</button><button id="b-zurueck">Zum Labor</button></div>';$('b-neu').onclick=start;$('b-zurueck').onclick=ende;return}
 const b=bilder(s);
 const x=b.x.length>1?flamme(b.x[0],'<b>X</b> zuerst kurz')+flamme(b.x[1],'<b>X</b> danach'):flamme(b.x[0],'<b>Probe X</b>');
 const knopf=(w,t,aus)=>'<button type="button" data-w="'+w+'" aria-pressed="'+(wahl===w)+'"'+(aus?' disabled':'')+'>'+t+'</button>';
 box.innerHTML='<div class="box blind-box"><h2>Die gestörte Blindprobe · Fall '+(s.fall+1)+' von 3</h2><p>'+(leicht()?'Ist X sicher bekannt? Schau genau hin.':'Ein Auftraggeber will unbedingt einen Stoffnamen. Was ist wirklich belegt?')+(b.nachpruefbar?'':' <b>Probe X ist jetzt aufgebraucht.</b>')+'</p>'+
 '<div class="reihe">'+flamme(b.leer,'ohne Salz')+x+'</div><h3>Vergleichsproben</h3><div class="reihe">'+['li','na','k'].map(k=>flamme(k,NAME[k])).join('')+'</div>'+
 '<button type="button" id="b-text" aria-pressed="'+alsText+'">Farben als Text</button>'+
 (meldung?'<p class="teamnote" role="status">'+meldung+'</p>':'')+
 (s.weiterNoetig?'<button id="b-weiter" class="big">Weiter</button>':
 '<h3>Dein Urteil</h3><div class="actions">'+knopf('li','X: Lithium')+knopf('na','X: Natrium')+knopf('k','X: Kalium')+knopf('neu','Kontrolle wiederholen',!b.nachpruefbar)+knopf('offen','Belege reichen nicht')+'</div><h3>Warum?</h3><div class="blind-gruende" data-leise>'+gruende.map(g=>'<button type="button" data-g="'+g+'" aria-pressed="'+(grund===g)+'">'+GRUND[g]+'</button>').join('')+'</div><button id="b-pruefen" class="big">Urteil festhalten</button>')+'</div>';
 box.querySelectorAll('[data-w]').forEach(e=>e.onclick=()=>{wahl=e.dataset.w;zeigen()});
 box.querySelectorAll('[data-g]').forEach(e=>e.onclick=()=>{grund=e.dataset.g;zeigen()});
 $('b-text').onclick=()=>{alsText=!alsText;zeigen()};
 if($('b-weiter'))$('b-weiter').onclick=()=>{s.weiterNoetig=false;meldung='';wahl=grund='';mischen();zeigen();scrollTo(0,0)};
 if($('b-pruefen'))$('b-pruefen').onclick=()=>{
  const vorher=s.fall,r=urteil(s,wahl,grund);meldung=r.text;
  if(r.ok){root.Ton?.eff(r.text.startsWith('Auflösung')?'falsch':'richtig');
   // Die Bilder des gelösten Falls bleiben stehen, bis „Weiter“ getippt wird
   if(!r.stufe){const nach={fall:s.fall,fertig:s.fertig};s.fall=vorher;s.fertig=false;s.weiterNoetig=true;zeigen();Object.assign(s,nach);return}
   wahl=grund=''}
  else root.Ton?.eff(r.ohneFehler?'gut':'halt');
  zeigen()
 };
}
function start(){s=neu([Math.random()<.5?0:1,Math.random()<.5?0:1]);wahl=grund=meldung='';mischen();root.Ton?.eff('start');$('welcome').hidden=true;$('blind').hidden=false;$('mission').textContent='Die gestörte Blindprobe';zeigen();scrollTo(0,0)}
function ende(){$('blind').hidden=true;$('welcome').hidden=false;$('mission').textContent='Die Probe X'}
$('blindlos').onclick=start;
$('lang').addEventListener('click',()=>setTimeout(()=>{if(!$('blind').hidden)zeigen()}));
})(globalThis);
