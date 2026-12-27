/* R-38 · Zusatzfall „Die gestörte Blindprobe“ (Idee ChatGPT, R-35). Nur virtuelle Versuche, nichts wird gespeichert. */
(function(root){
'use strict';
const FARBE={leer:['#70b9ee','bläulich'],li:['#e23b67','karminrot'],na:['#ffd13c','gelb'],k:['#ba9cf7','violett']};
const NAME={li:'Lithium',na:'Natrium',k:'Kalium'};
const GRUND={
 sauber:'Die Kontrolle ist unauffällig. In dieser Auswahl passt X zu genau einer Vergleichsprobe.',
 schmutz:'Schon ohne Probe leuchtet es gelb. So kann ich X nicht zuordnen.',
 spur:'Das Gelb kann von X oder einer Verunreinigung stammen. Nachprüfen kann ich nicht mehr.',
 kraeftig:'Kurzes Gelb beweist eine Verunreinigung. Langes Gelb beweist Natrium.'
};
const GRUND_LEICHT={
 sauber:'Ohne Salz ist die Flamme blau. X hat die Farbe von genau einem Vergleichssalz.',
 schmutz:'Schon ohne Salz ist die Flamme gelb. So weiß ich noch nicht, was X ist.',
 spur:'Das Gelb kann aus X oder aus Schmutz kommen. X ist verbraucht.',
 kraeftig:'Kurzes Gelb heißt Schmutz. Langes Gelb heißt Natrium.'
};
const HINWEIS=['Vergleiche erst die Flamme ohne Salz, dann X mit den Vergleichsproben.','Sieh dir die Flamme ohne Salz an. Ist sie so, wie du sie erwartest?','Gelb ist ein Hinweis auf Natrium. Stammt es sicher aus X? Die Dauer allein entscheidet das nicht.'];
// Zufall: zwei Zahlen 0 bis 2 bestimmen X in Fall 1 und Fall 2
function neu(zufall=[0,1]){return {fall:0,frisch:false,fehler:0,erst:0,fertig:false,x:zufall.map(n=>['li','k','na'][n]||'li')}}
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
 if(!wahl||!Object.prototype.hasOwnProperty.call(GRUND,grund))return {ok:false,ohneFehler:true,text:'Wähle ein Urteil und eine Begründung.'};
 if(wahl==='neu'&&!b.nachpruefbar)return {ok:false,text:'Von X ist nichts mehr da. Eine Nachprüfung geht nicht.'};
 // Eine unnötige Nachprüfung kostet nichts
 if(wahl==='neu'&&l.wahl!=='neu')return {ok:false,ohneFehler:true,text:'Kontrolle und X erneut simuliert: beide Befunde unverändert. Begründe jetzt deine Zuordnung.'};
 if(wahl===l.wahl&&grund===l.grund){
  if(!s.fehler)s.erst++;
  if(l.wahl==='neu'){s.frisch=true;s.fehler=0;return {ok:true,stufe:true,text:'Gut gestoppt. Die erneute Kontrolle ohne Salz ist wieder bläulich. Im Spiel steht eine neue Teilprobe X bereit. Vergleiche sie jetzt erneut.'}}
  const text=l.wahl==='offen'?'Richtig zurückgehalten. Gelb ist ein Hinweis auf Natrium. Woher das Signal stammt, bleibt offen.':'Passt in dieser Auswahl. X gleicht der '+NAME[l.wahl]+'-Referenz und die Kontrolle war unauffällig.';
  weiter(s);return {ok:true,text}
 }
 s.fehler++;
 if(s.fehler<2)return {ok:false,text:(wahl===l.wahl?'Dein Urteil passt, die Begründung noch nicht. ':'Das ist noch nicht belegt. ')+HINWEIS[s.fall]};
 const auf='Auflösung: '+(l.wahl==='neu'?'Erst die Kontrolle wiederholen.':l.wahl==='offen'?'Die Belege reichen nicht.':'X gleicht der '+NAME[l.wahl]+'-Referenz in dieser Auswahl.')+' '+GRUND[l.grund];
 if(l.wahl==='neu'){s.frisch=true;s.fehler=0;return {ok:true,stufe:true,aufloesung:true,text:auf+' Die erneute Kontrolle und neue Teilprobe sind jetzt zu sehen.'}}
 weiter(s);return {ok:true,aufloesung:true,text:auf}
}
const api={FARBE,NAME,GRUND,neu,bilder,loesung,urteil};
root.Blindprobe=api;if(typeof module==='object'&&module.exports)module.exports=api;
if(typeof document==='undefined')return;

const $=i=>document.getElementById(i),leicht=()=>document.body.classList.contains('leicht');
let s,wahl='',grund='',meldung='',alsText=false,gruende=[],rueckblick=null;
const flamme=(k,t)=>'<figure class="mini"><div class="flame" style="--flame:'+FARBE[k][0]+'"></div><figcaption>'+t+(alsText?'<small>'+FARBE[k][1]+'</small>':'')+'</figcaption></figure>';
function mischen(){gruende=Object.keys(GRUND);for(let i=gruende.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[gruende[i],gruende[j]]=[gruende[j],gruende[i]]}}
function zeigen(){
 const box=$('blind');
 if(s.fertig&&!rueckblick){box.innerHTML='<div class="box blind-box finish"><h2>Spurensuche abgeschlossen</h2><p><b>'+s.erst+' von 4</b> Entscheidungen waren beim ersten Versuch belegt.</p><p>Ein Beleg zählt erst, wenn die Kontrolle stimmt. Manchmal ist „noch offen“ die beste Antwort.</p><p class="muted">Vereinfachte Simulation. Gelb kann auf Natrium hinweisen, auch wenn die Probe ein anderes Salz enthält. Keine Versuchsanleitung.</p><button id="b-neu" class="big">Noch einmal spielen</button><button id="b-zurueck">Zum Labor</button></div>';$('b-neu').onclick=start;$('b-zurueck').onclick=ende;return}
 const ansicht=rueckblick||s,b=bilder(ansicht);
 const x=b.x.length>1?flamme(b.x[0],'<b>X</b> zuerst kurz')+flamme(b.x[1],'<b>X</b> danach, keine Färbung durch X'):flamme(b.x[0],'<b>Probe X</b>');
 const knopf=(w,t,aus)=>'<button type="button" data-w="'+w+'" aria-pressed="'+(wahl===w)+'"'+(aus?' disabled':'')+'>'+t+'</button>';
 box.innerHTML='<div class="box blind-box"><h2>Die gestörte Blindprobe · Fall '+(ansicht.fall+1)+' von 3</h2><p>'+(leicht()?'Ist X sicher bekannt? Schau genau hin.':'Ein Auftraggeber will einen Stoffnamen. Welche der drei Referenzen passt zu X – oder fehlen Belege?')+(b.nachpruefbar?'':' <b>Probe X ist jetzt aufgebraucht.</b>')+(ansicht.frisch?' <b>Wiederholung: neue Kontrolle und neue Teilprobe X.</b>':'')+'</p>'+
 '<div class="reihe">'+flamme(b.leer,'ohne Salz')+x+'</div><h3>Vergleichsproben</h3><div class="reihe">'+['li','na','k'].map(k=>flamme(k,NAME[k]+'chlorid')).join('')+'</div>'+
 '<button type="button" id="b-text" aria-pressed="'+alsText+'">Farben als Text</button>'+
 (meldung?'<p class="teamnote" role="status">'+meldung+'</p>':'')+
 (rueckblick?'<button id="b-weiter" class="big">Weiter</button>':
 '<h3>Dein Urteil</h3><div class="actions">'+knopf('li','X passt zu Lithiumchlorid')+knopf('na','X passt zu Natriumchlorid')+knopf('k','X passt zu Kaliumchlorid')+knopf('neu','Kontrolle und X wiederholen',!b.nachpruefbar)+knopf('offen','Belege reichen nicht')+'</div><h3>Warum?</h3><div class="blind-gruende" data-leise>'+gruende.map(g=>'<button type="button" data-g="'+g+'" aria-pressed="'+(grund===g)+'">'+(leicht()?GRUND_LEICHT:GRUND)[g]+'</button>').join('')+'</div><button id="b-pruefen" class="big">Urteil festhalten</button>')+'</div>';
 box.querySelectorAll('[data-w]').forEach(e=>e.onclick=()=>{wahl=e.dataset.w;zeigen()});
 box.querySelectorAll('[data-g]').forEach(e=>e.onclick=()=>{grund=e.dataset.g;zeigen()});
 $('b-text').onclick=()=>{alsText=!alsText;zeigen()};
 if($('b-weiter'))$('b-weiter').onclick=()=>{rueckblick=null;meldung='';wahl=grund='';mischen();zeigen();scrollTo(0,0)};
 if($('b-pruefen'))$('b-pruefen').onclick=()=>{
  const vorher={...s},r=urteil(s,wahl,grund);meldung=r.text;
  if(r.ok){root.Ton?.eff(r.aufloesung?'falsch':'richtig');
   // Die Bilder des gelösten Falls bleiben stehen, bis „Weiter“ getippt wird
   if(!r.stufe){rueckblick=vorher;zeigen();return}
   wahl=grund=''}
  else root.Ton?.eff(r.ohneFehler?'gut':'halt');
  zeigen()
 };
}
function start(){s=neu([Math.floor(Math.random()*3),Math.floor(Math.random()*3)]);rueckblick=null;wahl=grund=meldung='';mischen();root.Ton?.eff('start');$('welcome').hidden=true;$('blind').hidden=false;$('mission').textContent='Die gestörte Blindprobe';zeigen();scrollTo(0,0)}
function ende(){$('blind').hidden=true;$('welcome').hidden=false;$('mission').textContent='Die Probe X'}
$('blindlos').onclick=start;
$('lang').addEventListener('click',()=>setTimeout(()=>{if(!$('blind').hidden)zeigen()}));
})(globalThis);
