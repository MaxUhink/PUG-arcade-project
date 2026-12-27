/* R-32 · Spieloberfläche. Keine Netzwerkverbindungen; Protokoll nur im RAM und beim expliziten Download. */
(() => {
'use strict';
const L=globalThis.LaborRegeln,coords=globalThis.LaborKarte,$=id=>document.getElementById(id);
const names={start:'Eingang',sicherheit:'Schutz',material:'Geräte',proben:'Proben',bank:'Experiment',protokoll:'Protokoll',mitte:'Mittelgang',links:'Gang links',rechts:'Gang rechts',linksoben:'Gang links oben',rechtsoben:'Gang rechts oben'};
const graph={start:['mitte'],mitte:['start','links','rechts','bank'],links:['mitte','sicherheit','linksoben'],rechts:['mitte','protokoll','rechtsoben'],linksoben:['links','material'],rechtsoben:['rechts','proben'],sicherheit:['links'],material:['linksoben'],proben:['rechtsoben'],bank:['mitte'],protokoll:['rechts']};
const destinations=['sicherheit','material','proben','bank','protokoll'];
let state=L.neuer(['li','na','k'][Math.floor(Math.random()*3)]),selected=null,light=false,walking=false,quizFeedback=null,toastTimer,planDraft={frage:'',hypothese:'',variable:''},outDraft={result:'',grund:'',hypStatus:''},obsDraft='',hintLevel=0,seen={};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=(a,b)=>light?b:a;
const avatar=$('avatar'),logo=$('brand'),fullLogo=logo.getAttribute('src');const circle=logo.getAttribute('data-circle'),sprite=avatar.getAttribute('src');
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function toast(m){if(!m)return;$('toast').textContent=m;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').textContent='',3800)}
function placeAvatar(k){let [x,y]=coords[k];avatar.style.left=x+'%';avatar.style.top=y+'%';$('place').textContent=names[k]}
function path(from,to){const q=[[from]],v=new Set([from]);while(q.length){const p=q.shift(),last=p.at(-1);if(last===to)return p.slice(1);for(const n of graph[last]||[])if(!v.has(n)){v.add(n);q.push([...p,n])}}return []}
function nextSuggested(){
 if(state.phase==='planung')return '';
 if(state.phase==='aufbau'){
  if(!state.protected)return 'sicherheit';if(['unterlage','brenner','halter'].some(k=>!state.used.includes(k)&&!state.inventory.includes(k)))return 'material';
  if(L.RUNS.some(k=>!state.used.includes(k)&&!state.inventory.includes(k)))return 'proben';return 'bank';
 }
 if(state.phase==='untersuchung')return 'bank';return 'protokoll';
}
async function go(k){
 if(walking)return;if(quizFeedback||state.phase==='quiz'||state.phase==='fertig'){toast('Beende zuerst den Labor-Check.');return}if(state.phase==='planung'){toast('Plane den Versuch zuerst.');return}
 if(state.running){toast('Notiere zuerst deine Beobachtung.');return}
 if(state.station===k){render();return}
 walking=true;const steps=path(state.station,k);markSpots();let dur=matchMedia('(prefers-reduced-motion: reduce)').matches?0:280;
 for(const n of steps){placeAvatar(n);if(dur)await new Promise(r=>setTimeout(r,dur))}
 const r=L.act(state,{type:'walk',station:k});walking=false;if(!r.ok)toast(r.message);hintLevel=0;selected=null;render();
}
function markSpots(){const suggest=nextSuggested();$('spots').innerHTML=destinations.map(k=>{const [x,y]=coords[k];return '<button class="spot '+(suggest===k?'hot':'')+'" data-go="'+k+'" style="left:'+x+'%;top:'+(y+1.6)+'%" aria-current="'+(state.station===k)+'" aria-label="Zum Ort '+names[k]+'" '+(walking?'disabled':'')+'>'+names[k]+'</button>'}).join('');$('spots').querySelectorAll('button').forEach(b=>b.onclick=()=>go(b.dataset.go))}
function inventory(){
 $('inventory').innerHTML=state.inventory.length?state.inventory.map(x=>'<span>'+esc(L.ITEMS[x].name)+'</span>').join(''):'<span class="pack-empty">Noch leer</span>';
}
function progress(){const labels=['Planen','Aufbauen','Beobachten','Auswerten','Prüfen','Fertig'],phases=['planung','aufbau','untersuchung','auswertung','quiz','fertig'],idx=phases.indexOf(state.phase);$('progress').innerHTML=labels.map((n,i)=>'<div class="lab-step '+(i===idx?'active':i<idx?'done':'')+'"><img src="'+esc(circle)+'" alt="">'+(i<idx?'✓ ': '')+n+'</div>').join('')}
function speaker(s){return '<div class="speaker"><img src="'+esc(sprite)+'" alt="">'+esc(s)+'</div>'}
function hintContent(){
 switch(state.phase){
 case 'planung':return [T('Welche Probe unterscheidet sich? Was würdest du sehen, wenn deine Vermutung stimmt?','Was willst du wissen? Was glaubst du?'),'<div class="hint-pic"><span>Probe A</span><span>Probe B</span><span>Probe X</span></div><p>Nur eine Sache ändern: die Probe.</p>',T('Satzanfang: Welche …? Ich vermute, dass …, weil … .','Beginne: Welche …? Ich denke …, weil … .')];
 case 'aufbau':return ['Welche Aufgabe hat das Gerät? Schau auf die markierten Labororte.','<div class="hint-pic"><span>Schutz</span><span>Gerät</span><span>Probe</span></div><p>Schutz zuerst. Material und Proben danach.</p>','Beispiel: Ein Probenhalter gehört zur Halterung, nicht zur Wärmequelle.'];
 case 'untersuchung':return ['Beschreibe nur, was du siehst. Deute es noch nicht.','<div class="hint-pic"><span>Farbe</span><span>Helligkeit</span><span>Vergleich</span></div>','Beispiel: „Das Licht ist schwach und bläulich.“ Das ist eine Beobachtung, keine Erklärung.'];
 case 'auswertung':return ['Vergleiche deine Notiz zu X mit den bekannten Proben.','<div class="hint-pic"><span>Notiz A</span><span>↔ X ↔</span><span>Notiz B</span></div>','Beispiel: Wenn zwei reine Proben dasselbe Signal haben, kann das ein Hinweis auf dasselbe charakteristische Element sein.'];
 case 'quiz':return ['Schau auf die Beispiele der I. Hauptgruppe.','<div class="hint-pic"><span>Li<br>2 · 1</span><span>Na<br>2 · 8 · 1</span><span>K<br>2 · 8 · 8 · 1</span></div>','Die Hauptgruppe hilft dir, die Zahl der Außenelektronen neutraler Hauptgruppenatome im Grundzustand zu erkennen.'];
 default:return ['Du kannst dein Protokoll sichern.','<p>Speichern: Datei auswählen.</p>','Die Datei enthält deine eigenen Notizen und die Spielhandlungen.'];
 }
}
function hints(){return '<details class="lab-hilfe" '+(hintLevel?'open':'')+'><summary>Hilfe</summary><div><div class="actions">'+[1,2,3].map((n,i)=>'<button data-hint="'+n+'" aria-pressed="'+(hintLevel===n)+'">'+['Tipp','Bild','Beispiel'][i]+'</button>').join('')+'</div><div id="hinttext">'+(hintLevel?hintContent()[hintLevel-1]:'Wähle einen Hinweis.')+'</div></div></details>'}
function paint(content,help=true){$('panel').innerHTML=content+(help?hints():'');$('panel').querySelectorAll('[data-hint]').forEach(b=>b.onclick=()=>{hintLevel=+b.dataset.hint;$('hinttext').innerHTML=hintContent()[hintLevel-1];$('panel').querySelectorAll('[data-hint]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))})}
function act(a){const r=L.act(state,a);toast(r.message);return r}
function draftText(id,value,fn){const el=$(id);if(!el)return;el.value=value;el.oninput=()=>fn(el.value)}
function plan(){
 paint(speaker(T('Finde heraus, welches Metallsalz in Probe X steckt.','Welche Probe ist X?'))+'<h2>Forschungsauftrag</h2><p class="intro-note">'+T('Dir stehen drei bekannte Referenzproben und eine unbekannte reine Probe zur Verfügung.','Drei Proben sind bekannt. Eine Probe ist unbekannt.')+'</p><label for="frage">Deine Forscherfrage</label><textarea id="frage" maxlength="600" placeholder="Welche …?"></textarea><label for="hypothese">Deine Hypothese</label><textarea id="hypothese" maxlength="600" placeholder="Ich vermute, dass …, weil …"></textarea><label for="variable">Was veränderst du beim Vergleich?</label><select id="variable"><option value="">Wähle</option><option value="probe">Die Probe</option><option value="brenner">Die Wärmequelle</option><option value="alles">Probe und Bedingungen gleichzeitig</option></select><p class="muted">Keine Namen in die Texte schreiben.</p><button id="plan-save" class="big">Auftrag annehmen</button>');
 draftText('frage',planDraft.frage,v=>planDraft.frage=v);draftText('hypothese',planDraft.hypothese,v=>planDraft.hypothese=v);$('variable').value=planDraft.variable;$('variable').onchange=()=>planDraft.variable=$('variable').value;
 $('plan-save').onclick=()=>{let r=act({type:'plan',...planDraft});if(r.ok){hintLevel=0;render()}};
}
function atStore(station){
 const ids=Object.keys(L.ITEMS).filter(k=>L.ITEMS[k].station===station);
 const heading={sicherheit:'Sicherheitsplatz',material:'Gerätelager',proben:'Probenlager'}[station];
 let desc={sicherheit:T('Nimm die Schutzbrille und zieh sie deiner Figur an.','Hole die Brille. Setz sie auf.'),material:T('Wähle Geräte für einen Flammenvergleich. Nicht alles im Regal ist sinnvoll.','Was brauchst du für den Versuch?'),proben:T('Hole die bekannten Proben, die Blindprobe und X.','Hole alle fünf Proben.') }[station];
 paint(speaker(desc)+'<h2>'+heading+'</h2><div class="actions">'+ids.map(k=>{const have=state.inventory.includes(k)||state.used.includes(k);return '<button data-take="'+k+'" '+(have?'disabled class="done-item"':'')+'>'+ (have?'✓ ':'＋ ')+esc(L.ITEMS[k].name)+'</button>'}).join('')+'</div>'+(station==='sicherheit'&&!state.protected&&state.inventory.includes('brille')?'<button id="equip" class="big">Schutzbrille aufsetzen</button>':'')+'<p class="muted">Nächster Ort: tippe auf die Labor-Karte.</p>');
 $('panel').querySelectorAll('[data-take]').forEach(b=>b.onclick=()=>{act({type:'take',item:b.dataset.take});render()});if($('equip'))$('equip').onclick=()=>{act({type:'equip'});render()};
}
function build(){
 const b=state.setup,placed=L.REQUIRED.filter(x=>state.used.includes(x)).length;
 const options=state.inventory.filter(x=>x!=='brille');
 paint(speaker(T('Wähle einen Gegenstand und den passenden Platz.','Tippe auf ein Gerät. Tippe auf seinen Platz.'))+'<h2>Experiment aufbauen</h2><p class="intro-note">'+placed+' von '+L.REQUIRED.length+' nötigen Objekten bereit</p><div class="pick">'+(options.length?options.map(k=>'<button data-select="'+k+'" class="'+(k===selected?'selected':'')+'" aria-pressed="'+(k===selected)+'">'+esc(L.ITEMS[k].name)+'</button>').join(''):'<p class="muted">Rucksack leer – hole Geräte oder Proben.</p>')+'</div><h3>Arbeitsplätze</h3><div class="build-grid">'+Object.entries(L.SLOTS).map(([k,n])=>{let v=Array.isArray(b[k])?b[k].map(x=>L.ITEMS[x].name).join(', '):b[k]?L.ITEMS[b[k]].name:'';return '<button data-slot="'+k+'" class="'+(v?'filled':'')+'"><span>'+n+'</span><small>'+esc(v||'frei')+'</small></button>'}).join('')+'</div><button id="ready" class="big">Aufbau prüfen</button>');
 $('panel').querySelectorAll('[data-select]').forEach(x=>x.onclick=()=>{selected=x.dataset.select;render()});
 $('panel').querySelectorAll('[data-slot]').forEach(x=>x.onclick=()=>{if(!selected){toast('Wähle erst etwas aus dem Rucksack.');return}const r=act({type:'place',item:selected,slot:x.dataset.slot});if(r.ok)selected=null;render()});
 $('ready').onclick=()=>{if(act({type:'ready'}).ok){hintLevel=0;render()}};
}
function observe(){
 let current=state.running;
 if(current){
  const w=L.wahrnehmung(state);
  paint(speaker('Beobachte das Signal. Schreibe auf, was du wahrnimmst.')+'<h2>'+esc(L.ITEMS[current].name)+'</h2><div class="observation" aria-label="Simulierte Flammenfärbung"><span class="sim-label">SIMULATION</span><div class="flame" style="--flame:'+w.farbe+'"></div><div class="flame-base"></div></div><button class="perception" id="perception" aria-pressed="'+!!seen[current]+'">Farbe als Text beschreiben</button><p id="perception-text" '+(seen[current]?'':'hidden')+'>'+esc(w.sicht)+'</p><label for="observation">Deine Beobachtung</label><textarea id="observation" maxlength="450" placeholder="Ich sehe …"></textarea><button id="record" class="big">Beobachtung notieren</button>');
  $('perception').onclick=()=>{seen[current]=!seen[current];$('perception').setAttribute('aria-pressed',String(seen[current]));$('perception-text').hidden=!seen[current]};draftText('observation',obsDraft,v=>obsDraft=v);$('record').onclick=()=>{if(act({type:'observe',text:obsDraft}).ok){obsDraft='';hintLevel=0;render()}};
 }else{
  let next=L.RUNS.find(x=>!own(state.observations,x));
  paint(speaker(next==='leer'?'Beginne ohne Metallsalz. So erkennst du das Grundsignal.':'Vergleiche die Farbe mit deinem bisherigen Ergebnis.')+'<h2>'+Object.keys(state.observations).length+' / 5 Beobachtungen</h2><div class="actions">'+L.RUNS.map(k=>'<button data-run="'+k+'" '+(k===next?'':'disabled')+'>'+ (own(state.observations,k)?'✓ ':k===next?'▶ ':'')+esc(L.ITEMS[k].name)+'</button>').join('')+'</div><p class="intro-note">Gleiche simulierte Bedingungen bei jeder Probe.</p>');
  $('panel').querySelectorAll('[data-run]').forEach(b=>b.onclick=()=>{if(act({type:'run',sample:b.dataset.run}).ok)render()});
 }
}
function evidence(){return '<table class="evidence-table"><thead><tr><th>Probe</th><th>Deine Beobachtung</th></tr></thead><tbody>'+L.RUNS.map(k=>'<tr><td>'+esc(L.ITEMS[k].name)+'</td><td>'+esc(state.observations[k]||'–')+'</td></tr>').join('')+'</tbody></table>'}
function analysis(){
 paint(speaker(T('Die Proben sind untersucht. Welche bekannte Probe passt zu X?','Vergleiche die Farben. Was passt zu X?'))+'<h2>Den Fall lösen</h2>'+evidence()+'<label for="result">In Probe X steckt ein Salz von …</label><select id="result"><option value="">Wähle</option><option value="li">Lithium</option><option value="na">Natrium</option><option value="k">Kalium</option></select><label for="grund">Begründe mit deiner Beobachtung</label><textarea id="grund" maxlength="600" placeholder="Ich schließe daraus …"></textarea><label for="hypstatus">Meine Hypothese</label><select id="hypstatus"><option value="">Wähle</option><option value="gestuetzt">wird gestützt</option><option value="nicht-gestuetzt">wird nicht gestützt</option><option value="offen">bleibt offen</option></select><button id="conclude" class="big">Auswertung festhalten</button>');
 $('result').value=outDraft.result;$('result').onchange=()=>outDraft.result=$('result').value;draftText('grund',outDraft.grund,v=>outDraft.grund=v);$('hypstatus').value=outDraft.hypStatus;$('hypstatus').onchange=()=>outDraft.hypStatus=$('hypstatus').value;
 $('conclude').onclick=()=>{if(act({type:'conclude',...outDraft}).ok){hintLevel=0;render()}};
}
function quiz(){
 if(quizFeedback){paint(speaker(quizFeedback.correct?'Gut gemacht!':'Das war noch nicht richtig.')+'<h2>'+ (quizFeedback.correct?'✓ Richtig':'↻ Weiterlernen')+'</h2><p class="quiz-feedback">'+esc(quizFeedback.message)+'</p><button id="quiz-next" class="big">Weiter</button>',false);$('quiz-next').onclick=()=>{quizFeedback=null;render()};return}
 const q=L.QUESTIONS[state.quiz.length];if(!q){finish();return}
 if(!q.order){q.order=q.a.map((_,i)=>i);for(let i=q.order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[q.order[i],q.order[j]]=[q.order[j],q.order[i]]}}
 const intro=state.quiz.length===0?'<p class="intro-note">'+esc(state.result===state.unknown?'Dein Ergebnis passt.':'Die Simulation zeigt: X entspricht '+L.ITEMS[state.unknown].name+'. Vergleiche noch einmal.')+'</p><p>'+T('Lithium, Natrium und Kalium gehören zur ersten Hauptgruppe. Ihre neutralen Atome haben je ein Außenelektron. Die Flammenfarbe ist dagegen für jedes Element charakteristisch.','Li, Na und K sind eine Familie. Ihre neutralen Atome haben außen je ein Elektron. Die Flammenfarben sind verschieden.')+'</p>':'';
 paint(speaker('Forschung abgeschlossen. Zwei kurze Fragen sichern dein Wissen.')+'<h2>Labor-Check · '+(state.quiz.length+1)+'/2</h2>'+intro+'<h3>'+esc(q.q)+'</h3>'+q.order.map(i=>'<button class="quiz-button" data-ans="'+i+'">'+esc(q.a[i])+'</button>').join(''));
 $('panel').querySelectorAll('[data-ans]').forEach(b=>b.onclick=()=>{const r=act({type:'quiz',id:q.id,answer:+b.dataset.ans});if(r.ok){quizFeedback=r;hintLevel=0;render()}});
}
function finish(){
 const p=L.protokoll(state);logo.src=fullLogo;document.querySelector('.lab-header').classList.remove('live');
 paint('<div class="finish"><img src="'+esc(circle)+'" alt=""><h2>Labor-Fall abgeschlossen</h2><p>Fünf Beobachtungen, ein eigener Forschungsbericht.</p><p>'+esc(p.auswertung?.abgleich||'')+'</p><button id="show-protocol" class="big">Mein Versuchsprotokoll</button><button id="download" class="big">Protokoll als Datei sichern</button><p class="muted">Die Datei enthält nur deinen Bericht. Kein Leistungsnachweis.</p><button id="again">Neuer Fall</button></div>',false);
 $('show-protocol').onclick=showProtocol;$('download').onclick=save;$('again').onclick=()=>{if(confirm('Neuer Fall? Sichere dein Protokoll vorher als Datei.'))reset()};
}
function render(){
 progress();markSpots();inventory();placeAvatar(state.station);
 if(quizFeedback){quiz();return}
 if(state.phase==='planung'){plan();return}
 if(state.phase==='aufbau'){
  if(['sicherheit','material','proben'].includes(state.station)){atStore(state.station);return}
  if(state.station==='bank'){build();return}
 }
 if(state.phase==='untersuchung'&&state.station==='bank'){observe();return}
 if(state.phase==='auswertung'&&state.station==='protokoll'){analysis();return}
 if(state.phase==='quiz'&&state.station==='protokoll'){quiz();return}
 if(state.phase==='fertig'){finish();return}
 const suggest=nextSuggested();
 paint(speaker('Dein nächster Auftrag wartet.')+'<h2>'+esc(names[state.station])+'</h2><p>Gehe zum markierten Ort: <b>'+esc(names[suggest])+'</b>.</p><button id="next-place" class="big">Dorthin laufen</button>');
 $('next-place').onclick=()=>go(suggest);
}
function showProtocol(){
 const m=$('modalcontent');m.innerHTML='<h2>Versuchsprotokoll</h2><p class="muted">Nur deine Einträge und deine tatsächlichen Spielaktionen. Keine Namen sammeln.</p><pre class="lab-protocol"></pre><div class="row"><button id="save-modal" class="big">Datei sichern</button><button id="print-modal">Drucken</button></div>';m.querySelector('pre').textContent=L.alsText(state);$('save-modal').onclick=save;$('print-modal').onclick=()=>window.print();openModal();
}
function save(){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([L.alsText(state)],{type:'text/plain;charset=utf-8'}));a.href=u;a.download='pug-versuchsprotokoll.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000);toast('Datei zum Speichern angeboten. Prüfe den Speicherort in „Dateien“.')}
function openModal(){const m=$('modal');if(!m.open){if(typeof m.showModal==='function')m.showModal();else m.setAttribute('open','')}}
$('modalclose').onclick=()=>{if(typeof $('modal').close==='function')$('modal').close();else $('modal').removeAttribute('open')};
$('journal').onclick=showProtocol;
$('pause').onclick=()=>{$('modalcontent').innerHTML='<h2>Pause</h2><p>Deine Handlungen bleiben auf dieser Seite. Du kannst einen Zwischenstand sichern.</p><button id="pause-save" class="big">Zwischenstand sichern</button>'; $('pause-save').onclick=save;openModal()};
$('lang').onclick=()=>{light=!light;$('lang').setAttribute('aria-pressed',String(light));document.body.classList.toggle('leicht',light);if(!$('play').hidden)render()};
$('map').onkeydown=e=>{const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!dir)return;e.preventDefault();const p=coords[state.station],best=(graph[state.station]||[]).map(k=>{let q=coords[k],x=q[0]-p[0],y=q[1]-p[1];return {k,score:(x*dir[0]+y*dir[1])/Math.hypot(x,y)}}).filter(k=>k.score>.25).sort((a,b)=>b.score-a.score)[0];if(best)go(best.k)};
function reset(){state=L.neuer(['li','na','k'][Math.floor(Math.random()*3)]);L.QUESTIONS.forEach(q=>delete q.order);selected=null;quizFeedback=null;seen={};planDraft={frage:'',hypothese:'',variable:''};outDraft={result:'',grund:'',hypStatus:''};obsDraft='';hintLevel=0;logo.src=circle;document.querySelector('.lab-header').classList.add('live');render()}
$('start').onclick=()=>{$('welcome').hidden=true;$('play').hidden=false;$('journal').hidden=$('pause').hidden=false;reset()};
})();
