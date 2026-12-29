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
// Im Team bleibt offen, wie die neue Kontrolle aussieht. Das muss die Person mit der Kontrolle berichten.
const TEAM_NEU='Gleich gibt es eine neue Kontrolle und eine neue Teilprobe X.';
// Zufall: zwei Zahlen 0 bis 2 bestimmen X in Fall 1 und Fall 2
function neu(zufall=[0,1]){return {fall:0,frisch:false,fehler:0,erst:0,fertig:false,log:[],x:zufall.map(n=>['li','k','na'][n]||'li')}}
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
  if(l.wahl==='neu'){s.frisch=true;s.fehler=0;return {ok:true,stufe:true,text:s.team?'Gut gestoppt. '+TEAM_NEU:'Gut gestoppt. Die erneute Kontrolle ohne Salz ist wieder bläulich. Im Spiel steht eine neue Teilprobe X bereit. Vergleiche sie jetzt erneut.'}}
  const text=l.wahl==='offen'?'Richtig zurückgehalten. Gelb ist ein Hinweis auf Natrium. Woher das Signal stammt, bleibt offen.':'Passt in dieser Auswahl. X gleicht der '+NAME[l.wahl]+'-Referenz und die Kontrolle war unauffällig.';
  weiter(s);return {ok:true,text}
 }
 s.fehler++;
 if(s.fehler<2)return {ok:false,text:(wahl===l.wahl?'Dein Urteil passt, die Begründung noch nicht. ':'Das ist noch nicht belegt. ')+HINWEIS[s.fall]};
 const auf='Auflösung: '+(l.wahl==='neu'?'Erst die Kontrolle wiederholen.':l.wahl==='offen'?'Die Belege reichen nicht.':'X gleicht der '+NAME[l.wahl]+'-Referenz in dieser Auswahl.')+' '+GRUND[l.grund];
 if(l.wahl==='neu'){s.frisch=true;s.fehler=0;return {ok:true,stufe:true,aufloesung:true,text:auf+(s.team?' '+TEAM_NEU:' Die erneute Kontrolle und neue Teilprobe sind jetzt zu sehen.')}}
 weiter(s);return {ok:true,aufloesung:true,text:auf}
}
function tisch(code,size,role){
 if(!/^[1-9][0-9]{2}$/.test(String(code))||![2,3].includes(size)||!Number.isInteger(role)||role<0||role>=size)return null;
 const n=Number(code)%9;
 return {...neu([n%3,Math.floor(n/3)]),team:{code,size,role}};
}
// Team ohne Verbindung: Jede Person bekommt nach jedem Schritt eine Zahl. Nur wer alle Zahlen kennt, kommt weiter.
// So bleiben die Geräte beim selben Fall. Zwei gleiche Rollen fallen auf, weil die Summe dann nicht stimmt.
function zahl(s,role=s.team.role){return (Number(s.team.code)*7+s.fall*5+(s.frisch?3:0)+role*4)%9+1}
function summe(s){return Array.from({length:s.team.size},(_,i)=>zahl(s,i)).reduce((a,b)=>a+b)}
function aufgabe(s){
 if(!s.team)return 'Alle Proben';
 const {role,size}=s.team;
 return (size===2?['Kontrolle und Vergleichssalze','Probe X']:['Kontrolle','Probe X','Vergleichssalze'])[(role+s.fall)%size];
}
function bericht(s){
 const t=s.team;
 return ['Labor-Expedition · Die gestörte Blindprobe',t?'Tisch '+t.code+' · Rolle '+'ABC'[t.role]+' von '+t.size:'Solo',
 'Forschungsfrage: Welches Vergleichssalz passt zu X und wie sicher ist das?',
 'Simulation · Flammen ohne Salz, mit Vergleichssalzen und mit X beurteilt.',
 ...s.log.flatMap(x=>['','Fall '+x.nr+(x.frisch?' · Wiederholung':''),'Meine Aufgabe: '+x.rolle,
 'Eigene Notiz / Teamaustausch: '+(x.text||'keine Notiz'),'Mein Urteil: '+x.urteil,
 'Meine Begründung: '+x.grund,'Rückmeldung: '+x.feedback]),
 '', 'Die Farbe ist ein Hinweis. Sie allein beweist keine Stoffreinheit.'].join('\n');
}
const api={zahl,summe,tisch,aufgabe,bericht,FARBE,NAME,GRUND,neu,bilder,loesung,urteil};
root.Blindprobe=api;if(typeof module==='object'&&module.exports)module.exports=api;
if(typeof document==='undefined')return;

const $=i=>document.getElementById(i),leicht=()=>document.body.classList.contains('leicht');
const meldetext=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
let notiz='',s,wahl='',grund='',meldung='',alsText=false,gruende=[],rueckblick=null,torFehler=0;
const flamme=(k,t)=>'<figure class="mini"><div class="flame" style="--flame:'+FARBE[k][0]+'"></div><figcaption>'+t+(alsText?'<small>'+FARBE[k][1]+'</small>':'')+'</figcaption></figure>';
function mischen(){gruende=Object.keys(GRUND);for(let i=gruende.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[gruende[i],gruende[j]]=[gruende[j],gruende[i]]}}
function blindNachweis(){
 // Je Schritt das letzte Urteil samt Rückmeldung, auch bei einer Auflösung.
 const letzte=new Map(s.log.map(x=>[x.nr+(x.frisch?' · Wiederholung':''),x]));
 const zeilen=[['Blindprobe',s.team?'Simulation im Team · Rolle '+'ABC'[s.team.role]:'Simulation · Einzelspiel'],
  ['Beim ersten Versuch belegt',s.erst+' von 4 Entscheidungen']];
 for(const [nr,x] of letzte){
  zeilen.push(['Fall '+nr,x.urteil+' · '+x.grund],['Rückmeldung',x.feedback]);
 }
 return Nachweis.knopf({spiel:'Labor-Expedition',zeilen});
}
function zeigen(){
 const box=$('blind');
 if(s.fertig&&!rueckblick){box.innerHTML='<div class="box blind-box finish"><h2>Spurensuche abgeschlossen</h2><p><b>'+s.erst+' von 4</b> Entscheidungen waren beim ersten Versuch belegt.</p><p>Ein Beleg zählt erst, wenn die Kontrolle stimmt. Manchmal ist „noch offen“ die beste Antwort.</p><p class="muted">Vereinfachte Simulation. Gelb kann auf Natrium hinweisen, auch wenn die Probe ein anderes Salz enthält. Keine Versuchsanleitung.</p>'+blindNachweis()+'<button id="b-save" class="big">Mein Protokoll als TXT sichern</button><p id="b-saved" role="status"></p><button id="b-neu" class="big">Noch einmal spielen</button><button id="b-zurueck">Zum Labor</button></div>';$('b-save').onclick=()=>{
 const link=document.createElement('a'),url=URL.createObjectURL(new Blob([bericht(s)],{type:'text/plain;charset=utf-8'}));
 link.href=url;link.download='pug-blindprobe.txt';document.body.appendChild(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),4000);$('b-saved').textContent='Prüfe in Dateien, ob dein Bericht gespeichert ist.';
 };
 $('b-neu').onclick=()=>start(s.team?tisch(s.team.code,s.team.size,s.team.role):null);$('b-zurueck').onclick=ende;return}
 const ansicht=rueckblick||s,b=bilder(ansicht);
 const rolle=aufgabe(ansicht),alle=!ansicht.team||!!rueckblick;
 const t=ansicht.team;
 const info=t&&!rueckblick?'<p class="teamnote">Tisch '+t.code+' · '+'ABC'[t.role]+' · <b>'+rolle+'</b><br>Du siehst nur einen Teil. Erzählt euch, was ihr seht.</p>':'';
 // Im Team weiß nur die Person mit der Kontrolle, dass X aufgebraucht ist. Sonst wäre Fall 3 allein lösbar.
 const leer=!b.nachpruefbar&&(alle||rolle.includes('Kontrolle'));
 const x=b.x.length>1?flamme(b.x[0],'<b>X</b> zuerst kurz')+flamme(b.x[1],'<b>X</b> danach'):flamme(b.x[0],'<b>Probe X</b>');
 const knopf=(w,t,aus)=>'<button type="button" data-w="'+w+'" aria-pressed="'+(wahl===w)+'"'+(aus?' disabled':'')+'>'+t+'</button>';
 box.innerHTML='<div class="box blind-box"><h2>Die gestörte Blindprobe · Fall '+(ansicht.fall+1)+' von 3</h2><p>'+(leicht()?'Ist X sicher bekannt? Schau genau hin.':'Ein Auftraggeber will einen Stoffnamen. Welche der drei Referenzen passt zu X – oder fehlen Belege?')+(leer?' <b>Probe X ist jetzt aufgebraucht.</b>':'')+(ansicht.frisch?' <b>Wiederholung: neue Kontrolle und neue Teilprobe X.</b>':'')+'</p>'+
 info+'<div class="reihe">'+(alle||rolle.includes('Kontrolle')?flamme(b.leer,'ohne Salz'):'')+(alle||rolle==='Probe X'?x:'')+'</div>'+
 (alle||rolle.includes('Vergleichssalze')?'<h3>Vergleichsproben</h3><div class="reihe">'+['li','na','k'].map(k=>flamme(k,NAME[k]+'chlorid')).join('')+'</div>':'')+
 '<button type="button" id="b-text" aria-pressed="'+alsText+'">Farben als Text</button>'+
 (meldung?'<p class="teamnote" role="status">'+meldetext(meldung)+'</p>':'')+
 (rueckblick?(t?'<div class="tor"><p>Deine Zahl <b class="zahl">'+zahl(ansicht)+'</b></p><label for="b-summe">Fragt euch nach euren Zahlen. Wie viel ist das zusammen?</label><input id="b-summe" inputmode="numeric" autocomplete="off" maxlength="2"><p id="b-tor" role="status"></p></div>':'')+'<button id="b-weiter" class="big">Weiter</button>'+(t?'<button id="b-allein"'+(torFehler<2?' hidden':'')+'>Ohne die anderen weiter</button>':''):
 '<label for="b-notiz">'+(t?'Was siehst du? Was berichtet dein Team?':'Was siehst du? Beschreibe die Farben.')+'</label><textarea rows="2" maxlength="240" id="b-notiz" placeholder="Ich sehe …"></textarea><h3>Dein Urteil</h3><div class="actions">'+knopf('li','X passt zu Lithium\u00adchlorid')+knopf('na','X passt zu Natrium\u00adchlorid')+knopf('k','X passt zu Kalium\u00adchlorid')+knopf('neu','Kontrolle und X wiederholen',leer)+knopf('offen','Belege reichen nicht')+'</div>'+(wahl?'<h3>Warum?</h3><div class="blind-gruende" data-leise>'+gruende.map(g=>'<button type="button" data-g="'+g+'" aria-pressed="'+(grund===g)+'">'+(leicht()?GRUND_LEICHT:GRUND)[g]+'</button>').join('')+'</div><button id="b-pruefen" class="big">Urteil festhalten</button>':''))+'</div>';
 const feld=$('b-notiz');if(feld){feld.value=notiz;feld.oninput=()=>{notiz=feld.value}}
 box.querySelectorAll('[data-w]').forEach(e=>e.onclick=()=>{wahl=e.dataset.w;zeigen()});
 box.querySelectorAll('[data-g]').forEach(e=>e.onclick=()=>{grund=e.dataset.g;zeigen()});
 $('b-text').onclick=()=>{alsText=!alsText;zeigen()};
 const los=()=>{rueckblick=null;torFehler=0;meldung='';wahl=grund='';mischen();zeigen();scrollTo(0,0)};
 if($('b-allein'))$('b-allein').onclick=los;
 if($('b-weiter'))$('b-weiter').onclick=()=>{
  if(!t||Number($('b-summe').value)===summe(ansicht))return los();
  torFehler++;root.Ton?.eff('halt');
  $('b-tor').textContent='Das passt noch nicht. Sind alle mit diesem Schritt fertig? Hat jede Person eine andere Rolle?';
  if(torFehler>1)$('b-allein').hidden=false;
 };
 if($('b-pruefen'))$('b-pruefen').onclick=()=>{
  const vorher={...s},r=urteil(s,wahl,grund);meldung=r.text;
  if(wahl&&GRUND[grund]&&(r.ok||!r.ohneFehler||wahl==='neu')){
   s.log.push({nr:vorher.fall+1,frisch:vorher.frisch,rolle:aufgabe(vorher),text:notiz.trim(),
    urteil:NAME[wahl]?NAME[wahl]+'chlorid':wahl==='neu'?'Kontrolle und X wiederholen':'Belege reichen nicht',
    grund:(leicht()?GRUND_LEICHT:GRUND)[grund],feedback:r.text});
  }
  if(r.ok)notiz='';
  if(r.ok){root.Ton?.eff(r.aufloesung?'falsch':'richtig');
   // Die Bilder des gelösten Falls bleiben stehen, bis „Weiter“ getippt wird
   if(!r.stufe||vorher.team){rueckblick=vorher;torFehler=0;zeigen();return}
   wahl=grund=''}
  else root.Ton?.eff(r.ohneFehler?'gut':'halt');
  zeigen()
 };
}
function start(team){Nachweis.start();notiz='';torFehler=0;s=team||neu([Math.floor(Math.random()*3),Math.floor(Math.random()*3)]);rueckblick=null;wahl=grund=meldung='';mischen();root.Ton?.eff('start');$('welcome').hidden=true;$('blind').hidden=false;$('mission').textContent='Die gestörte Blindprobe';zeigen();scrollTo(0,0)}
function ende(){$('blind').hidden=true;$('welcome').hidden=false;$('mission').textContent=$('fallname').textContent}
$('blindlos').onclick=()=>start(null);
if($('blindteam'))$('blindteam').onclick=()=>{
 const [size,role]=$('teamwahl').value.split('').map(Number),team=tisch($('fallnr').value.trim(),size,role);
 if(!team){$('teaminfo').textContent='Wählt eine gemeinsame Nummer von 100 bis 999.';return}
 $('teaminfo').textContent='';start(team)
};
$('lang').addEventListener('click',()=>setTimeout(()=>{if(!$('blind').hidden)zeigen()}));
})(globalThis);
