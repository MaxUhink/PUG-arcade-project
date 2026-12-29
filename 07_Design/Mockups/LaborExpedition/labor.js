/* R-32 · Spieloberfläche. Keine Netzwerkverbindungen; Protokoll nur im RAM und beim expliziten Download. */
(() => {
'use strict';
const L=globalThis.LaborRegeln,coords=globalThis.LaborKarte,$=id=>document.getElementById(id);
// R-64: „Die Probe X“ ruht bis zur Überarbeitung. Nur Tests öffnen sie mit #probe-x.
if(location.hash==='#probe-x'){document.querySelectorAll('[data-probe-x]').forEach(e=>e.hidden=false);$('mission').textContent=$('fallname').textContent='Die Probe X';$('fallsatz').textContent='Ein Etikett fehlt. Erforsche die Probe und löse den Laborfall!';$('blindlos').textContent='Die gestörte Blindprobe';$('blindlos').className=$('blindteam').className=''}
const names={start:'Eingang',sicherheit:'Schutz',material:'Geräte',proben:'Proben',bank:'Experiment',protokoll:'Protokoll',mitte:'Mittelgang',links:'Gang links',rechts:'Gang rechts',linksoben:'Gang links oben',rechtsoben:'Gang rechts oben'};
const graph={start:['mitte'],mitte:['start','links','rechts','bank'],links:['mitte','sicherheit','linksoben'],rechts:['mitte','protokoll','rechtsoben'],linksoben:['links','material'],rechtsoben:['rechts','proben'],sicherheit:['links'],material:['linksoben'],proben:['rechtsoben'],bank:['mitte'],protokoll:['rechts']};
const destinations=['sicherheit','material','proben','bank','protokoll'];
let state=L.neuer(['li','na','k'][Math.floor(Math.random()*3)]),selected=null,light=false,walking=false,quizFeedback=null,toastTimer,planDraft={frage:'',hypothese:'',variable:''},outDraft={result:'',grund:'',hypStatus:''},obsDraft='',hintLevel=0,seen={},nochmal=false;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=(a,b)=>light?b:a;
const avatar=$('avatar'),logo=$('brand'),fullLogo=logo.getAttribute('src');Nachweis.logo=fullLogo;const circle=logo.getAttribute('data-circle'),sprite=avatar.getAttribute('src');
// Kleine Zeichnungen für Geräte und Proben, damit man Gegenstände statt Wörter antippt
const flasche=(f,t)=>'<path d="M17 6h14v9l7 7v17a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V22l7-7z" fill="#EEF7FB" stroke="#44637A" stroke-width="2.5"/><path d="M12 27h24v11a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3z" fill="'+f+'"/><rect x="15" y="3" width="18" height="6" rx="2" fill="#44637A"/><text x="24" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="#14293A">'+t+'</text>';
const ICON={brille:'<path d="M3 21q0-8 9-8h24q9 0 9 8v4q0 8-9 8h-3q-5 0-7-5-2-3-4 0-2 5-7 5h-3q-9 0-9-8z" fill="#BFE6F5" stroke="#00677C" stroke-width="3"/><path d="M10 20q2-3 7-3" stroke="#fff" stroke-width="3" fill="none"/>',
 brenner:'<ellipse cx="24" cy="19" rx="4" ry="2" fill="#17394F"/><rect x="20" y="20" width="8" height="19" fill="#9DB2C4" stroke="#44637A" stroke-width="2"/><path d="M10 45q0-7 14-7t14 7z" fill="#44637A"/><circle cx="31" cy="32" r="4" fill="#D64317"/>',
 unterlage:'<path d="M4 27 24 16l20 11-20 11z" fill="#F7F9FB" stroke="#44637A" stroke-width="2.5"/><path d="M4 27v5l20 11 20-11v-5L24 38z" fill="#C6D5E0" stroke="#44637A" stroke-width="2.5"/>',
 halter:'<path d="M5 41 32 14" stroke="#8A5300" stroke-width="6" stroke-linecap="round"/><path d="M30 16 40 6" stroke="#7A8FA5" stroke-width="3"/><circle cx="41" cy="6" r="4" fill="none" stroke="#7A8FA5" stroke-width="2.5"/>',
 mikroskop:'<path d="M10 43h28M24 43q14-3 12-17-1-7-8-9" stroke="#44637A" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="17" y="3" width="9" height="23" rx="3" transform="rotate(-20 21 14)" fill="#4F90B0" stroke="#17394F" stroke-width="2"/><path d="M11 33h16" stroke="#17394F" stroke-width="4"/>',
 lineal:'<rect x="3" y="17" width="42" height="14" rx="2" fill="#FFD978" stroke="#8A5300" stroke-width="2"/><path d="M10 17v6M17 17v8M24 17v6M31 17v8M38 17v6" stroke="#8A5300" stroke-width="2"/>',
 li:flasche('#fff','Li'),na:flasche('#fff','Na'),k:flasche('#fff','K'),leer:flasche('#DCEFF8','–'),x:flasche('#FFD978','?')};
const icon=k=>'<svg class="ding" viewBox="0 0 48 48" aria-hidden="true">'+ICON[k]+'</svg>';
const flamme=(f,t)=>'<figure class="mini"><div class="flame" style="--flame:'+f+'"></div><figcaption>'+t+'</figcaption></figure>';
// Satzbausteine tippen statt lange schreiben. Der Text bleibt frei änderbar.
const chips=(gruppe,liste)=>'<div class="chips" role="group" aria-label="'+gruppe+'">'+liste.map(x=>'<button type="button" data-chip="'+gruppe+'" data-wert="'+esc(x)+'">'+esc(x)+'</button>').join('')+'</div>';
// Unveränderte Satzbausteine je Feld. Bleibt beim Neuzeichnen erhalten, etwa beim Sprachwechsel.
const vorlagen={};
function chipKlick(feld,satz){const w={};$('panel').querySelectorAll('[data-chip]').forEach(b=>b.onclick=()=>{const g=b.dataset.chip;w[g]=b.dataset.wert;$('panel').querySelectorAll('[data-chip="'+g+'"]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=satz(g,w);if(t){const el=$(feld[g]||feld);if((state.phase==='planung'||el.id==='observation')&&el.value.trim()&&el.value!==vorlagen[el.id]){
 toast('Dein Text bleibt stehen. Leere das Feld für einen neuen Satzbaustein.');b.setAttribute('aria-pressed','false');el.focus();return}
 el.value=state.phase==='planung'?t.replace('…',''):t;vorlagen[el.id]=el.value;el.dispatchEvent(new Event('input'));if(state.phase==='planung'){el.focus();el.setSelectionRange(el.value.length,el.value.length)}}})}
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function toast(m){if(!m)return;$('toast').textContent=m;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').textContent='',3800)}
function placeAvatar(k){let [x,y]=coords[k];avatar.style.left=x+'%';avatar.style.top=y+'%';$('place').textContent=names[k]}
function path(from,to){const q=[[from]],v=new Set([from]);while(q.length){const p=q.shift(),last=p.at(-1);if(last===to)return p.slice(1);for(const n of graph[last]||[])if(!v.has(n)){v.add(n);q.push([...p,n])}}return []}
function nextSuggested(){
 if(state.phase==='planung')return '';
 if(state.phase==='aufbau'){
  if(!state.protected)return 'sicherheit';if(['unterlage','brenner','halter'].some(k=>!state.used.includes(k)&&!state.inventory.includes(k)))return 'material';
  if(L.RUNS.some(k=>L.eigenerVersuch(state,k)&&!state.used.includes(k)&&!state.inventory.includes(k)))return 'proben';return 'bank';
 }
 if(state.phase==='untersuchung')return 'bank';return 'protokoll';
}
async function go(k){
 if(walking)return;if(quizFeedback||state.phase==='quiz'||state.phase==='fertig'){toast('Beende zuerst den Labor-Check.');return}if(state.phase==='planung'){toast('Plane den Versuch zuerst.');return}
 if(state.running){toast('Notiere zuerst deine Beobachtung.');return}
 if(state.station===k){render();return}
 walking=true;const steps=path(state.station,k);markSpots();let dur=matchMedia('(prefers-reduced-motion: reduce)').matches?0:280;
 for(const n of steps){placeAvatar(n);Ton.eff('schritte');if(dur)await new Promise(r=>setTimeout(r,dur))}
 const r=L.act(state,{type:'walk',station:k});walking=false;if(!r.ok)toast(r.message);hintLevel=0;selected=null;render();
 // Hochkant steht die Werkbank unter der Karte. Nach der Ankunft gleich hinrollen.
 if(document.querySelector('.bench-nah'))$('panel').scrollIntoView({block:'start'});
}
function markSpots(){
 const locked=state.phase==='planung';
 $('play').classList.toggle('planning',locked);
 document.querySelector('.world-head small').textContent=locked?'Erst planen. Danach kannst du loslaufen.':'Tippe auf einen Ort, um dorthin zu laufen.';
 $('map').tabIndex=locked?-1:0;
 $('map').setAttribute('aria-label',locked?'Laborkarte. Nach der Planung verfügbar.':'Labor-Karte. Orte antippen oder mit Pfeiltasten bewegen.');
 const suggest=nextSuggested();$('spots').innerHTML=destinations.map(k=>{const [x,y]=coords[k];return '<button class="spot '+(suggest===k?'hot':'')+'" data-go="'+k+'" style="left:'+x+'%;top:'+(y+1.6)+'%" aria-current="'+(state.station===k)+'" aria-label="Zum Ort '+names[k]+'" '+(walking||locked?'disabled':'')+'>'+names[k]+'</button>'}).join('');$('spots').querySelectorAll('button').forEach(b=>b.onclick=()=>go(b.dataset.go))}
function inventory(){
 const badge=$('schutzstatus');if(badge){badge.textContent=state.protected?'✓ Schutzbrille angelegt':'Schutzbrille fehlt';badge.classList.toggle('protected',state.protected)}
 $('inventory').innerHTML=state.inventory.length?state.inventory.map(x=>'<span>'+icon(x)+esc(L.ITEMS[x].name)+'</span>').join(''):'<span class="pack-empty">Noch leer</span>';
}
function progress(){const labels=['Planen','Aufbauen','Beobachten','Auswerten','Prüfen','Fertig'],phases=['planung','aufbau','untersuchung','auswertung','quiz','fertig'],idx=phases.indexOf(state.phase);$('progress').innerHTML=labels.map((n,i)=>'<div class="lab-step '+(i===idx?'active':i<idx?'done':'')+'"><img src="'+esc(circle)+'" alt="">'+(i<idx?'✓ ': '')+n+'</div>').join('')}
function speaker(s){return '<div class="speaker"><img src="'+esc(sprite)+'" alt="">'+esc(s)+'</div>'}
function hintContent(){
 switch(state.phase){
 case 'planung':return [T('Welche Probe unterscheidet sich? Was würdest du sehen, wenn deine Vermutung stimmt?','Was willst du wissen? Was glaubst du?'),'<div class="hint-pic"><span>Probe A</span><span>Probe B</span><span>Probe X</span></div><p>Nur eine Sache ändern: die Probe.</p>',T('Satzanfang: Welche …? Wenn X … enthält, erwarte ich … .','Beginne: Welche …? Ich denke …, weil … .')];
 case 'aufbau':return ['Welche Aufgabe hat das Gerät? Schau auf die markierten Labororte.','<div class="hint-pic"><span>Schutz</span><span>Gerät</span><span>Probe</span></div><p>Schutz zuerst. Material und Proben danach.</p>','Beispiel: Ein Probenhalter gehört zur Halterung, nicht zur Wärmequelle.'];
 case 'untersuchung':return ['Beschreibe nur, was du siehst. Deute es noch nicht.','<div class="hint-pic"><span>Farbe</span><span>Helligkeit</span><span>Vergleich</span></div>','Beispiel: „Das Licht ist schwach und bläulich.“ Das ist eine Beobachtung, keine Erklärung.'];
 case 'auswertung':return ['Vergleiche deine Notiz zu X mit den bekannten Proben.','<div class="hint-pic"><span>Notiz A</span><span>↔ X ↔</span><span>Notiz B</span></div>','Beispiel: Wenn zwei reine Proben dasselbe Signal haben, kann das ein Hinweis auf dasselbe charakteristische Element sein.'];
 case 'quiz':return ['Schau auf die Beispiele der I. Hauptgruppe.','<div class="hint-pic"><span>Li<br>2 · 1</span><span>Na<br>2 · 8 · 1</span><span>K<br>2 · 8 · 8 · 1</span></div>','Die Hauptgruppe hilft dir, die Zahl der Außenelektronen neutraler Hauptgruppenatome im Grundzustand zu erkennen.'];
 default:return ['Du kannst dein Protokoll sichern.','<p>Speichern: Datei auswählen.</p>','Die Datei enthält deine eigenen Notizen und die Spielhandlungen.'];
 }
}
function hints(){return '<details class="lab-hilfe" '+(hintLevel?'open':'')+'><summary>Hilfe</summary><div><div class="actions">'+[1,2,3].map((n,i)=>'<button data-hint="'+n+'" aria-pressed="'+(hintLevel===n)+'">'+['Tipp','Bild','Beispiel'][i]+'</button>').join('')+'</div><div id="hinttext">'+(hintLevel?hintContent()[hintLevel-1]:'Wähle einen Hinweis.')+'</div></div></details>'}
function paint(content,help=true){$('panel').toggleAttribute('data-leise',['quiz','auswertung'].includes(state.phase)||!!quizFeedback);$('panel').innerHTML=content+(help?hints():'');$('panel').querySelectorAll('[data-hint]').forEach(b=>b.onclick=()=>{hintLevel=+b.dataset.hint;$('hinttext').innerHTML=hintContent()[hintLevel-1];$('panel').querySelectorAll('[data-hint]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))})}
// Jede gelungene Handlung hat ihr eigenes Geräusch
const KLANG={take:'legen',equip:'bereit',place:'legen',ready:'paar',run:'flamme',observe:'stempel',conclude:'richtig'};
function act(a){const r=L.act(state,a);toast(r.message);if(a.type==='quiz')Ton.eff(r.correct?'richtig':'falsch');else if(a.type==='conclude'&&r.ok&&state.result!==state.unknown)Ton.eff('falsch');else if(a.type==='run'&&r.ok&&!L.eigenerVersuch(state,a.sample))Ton.eff('karte');else Ton.eff(r.ok?(a.type==='take'&&L.ITEMS[a.item]?.station==='proben'?'blubb':KLANG[a.type]||'gut'):'halt');return r}
function draftText(id,value,fn){const el=$(id);if(!el)return;el.value=value;el.oninput=()=>fn(el.value)}
function plan(){
 paint(speaker(T('Vergleiche die Flammenfarbe von X mit drei bekannten Proben.','Welche Probe zeigt dieselbe Flammenfarbe wie X?'))+'<h2>Plane den Versuch</h2><label for="frage">1 · Deine Forscherfrage</label><p class="muted">Schreibe selbst oder tippe auf einen Satzanfang. Ergänze ihn.</p>'+chips('frage',['Welches Metall …?','Welche Flammenfarbe …?'])+'<textarea id="frage" maxlength="600" placeholder="Welche …?"></textarea><label for="hypothese">2 · Deine Vermutung (Hypothese)</label><p class="muted">'+T('Bei welcher Probe erwartest du dieselbe Flammenfarbe wie bei X?','Was glaubst du? Welche Probe leuchtet wie X?')+'</p>'+chips('metall',['Lithium','Natrium','Kalium'])+'<textarea id="hypothese" maxlength="600" placeholder="Wenn X … enthält, erwarte ich …"></textarea><label for="variable">3 · Was veränderst du beim Vergleich?</label><select id="variable"><option value="">Wähle</option><option value="probe">Die Probe</option><option value="brenner">Die Wärmequelle</option><option value="alles">Probe und Bedingungen gleichzeitig</option></select><p class="muted">Keine Namen in die Texte schreiben.</p><button id="plan-save" class="big">Auftrag annehmen</button>');
 draftText('frage',planDraft.frage,v=>planDraft.frage=v);draftText('hypothese',planDraft.hypothese,v=>planDraft.hypothese=v);chipKlick({frage:'frage',metall:'hypothese',weil:'hypothese'},(g,w)=>g==='frage'?w.frage.replace(' …?',' '):'Wenn X ein Salz von '+w.metall+' enthält, erwarte ich dieselbe Flammenfarbe wie bei …');$('variable').value=planDraft.variable;$('variable').onchange=()=>planDraft.variable=$('variable').value;
 $('plan-save').onclick=()=>{let r=act({type:'plan',...planDraft});if(r.ok){hintLevel=0;render()}};
}
function atStore(station){
 const ids=Object.keys(L.ITEMS).filter(k=>L.ITEMS[k].station===station&&(!L.RUNS.includes(k)||L.eigenerVersuch(state,k)));
 const heading={sicherheit:'Sicherheitsplatz',material:'Gerätelager',proben:'Probenlager'}[station];
 let desc={sicherheit:T('Nimm die Schutzbrille und zieh sie deiner Figur an.','Hole die Brille. Setz sie auf.'),material:T('Wähle Geräte für einen Flammenvergleich. Nicht alles im Regal ist sinnvoll.','Was brauchst du für den Versuch?'),proben:T('Hole die bekannten Proben, die Blindprobe und X.','Hole alle fünf Proben.') }[station];
 if(state.team&&station==='proben')desc='Nimm die Blindprobe, X und deine Referenzproben. Die anderen untersucht dein Team.';
 paint(speaker(desc)+'<h2>'+heading+'</h2><div class="actions regal">'+ids.map(k=>{const have=state.inventory.includes(k)||state.used.includes(k);return '<button data-take="'+k+'" '+(have?'disabled class="done-item"':'')+'>'+ icon(k)+'<span>'+(have?'✓ ':'')+esc(L.ITEMS[k].name)+'</span>'+'</button>'}).join('')+'</div>'+(station==='sicherheit'&&!state.protected&&state.inventory.includes('brille')?'<button id="equip" class="big">Schutzbrille aufsetzen</button>':'')+'<p class="muted">Nächster Ort: tippe auf die Labor-Karte.</p>');
 $('panel').querySelectorAll('[data-take]').forEach(b=>b.onclick=()=>{act({type:'take',item:b.dataset.take});render()});if($('equip'))$('equip').onclick=()=>{act({type:'equip'});render()};
}
const wideBench=matchMedia('(min-width:851px)');
function arrangeBench(){
 const bench=document.querySelector('.bench');if(!bench||state.station!=='bank'||state.phase!=='aufbau')return;
 if(wideBench.matches){$('map').before(bench);document.querySelector('.world').classList.add('at-bench')}
 else{$('ready').before(bench);document.querySelector('.world').classList.remove('at-bench')}
 document.querySelector('.world').classList.toggle('bench-nah',!wideBench.matches);
}
wideBench.addEventListener('change',arrangeBench);
function build(){
 const b=state.setup,placed=L.vorgaben(state).filter(x=>state.used.includes(x)).length,total=L.vorgaben(state).length;
 const options=state.inventory.filter(x=>x!=='brille');
 const sampleCount=L.RUNS.filter(x=>L.eigenerVersuch(state,x)).length;
 const h=(k)=>{const a=Array.isArray(b[k])?b[k]:b[k]?[b[k]]:[];
 const n=L.SLOTS[k],full=k==='referenzen'?a.length===sampleCount:a.length>0;
 const display=a.length?a.map(x=>'<span class="object" title="'+esc(L.ITEMS[x].name)+'">'+icon(x)+(k==='referenzen'?'<small>'+esc(({li:'LiCl',na:'NaCl',k:'KCl',leer:'Blind',x:'X'})[x])+'</small>':'')+'</span>').join(''):'<span class="socket">+</span>';
 return '<button data-slot="'+k+'" class="bench-slot '+(full?'filled':'')+'" aria-label="'+esc(n+', '+(a.length?a.map(x=>L.ITEMS[x].name).join(', '):'frei'))+'"><strong>'+n+'</strong><span class="bench-object">'+display+'</span><span class="slot-status">'+(k==='referenzen'?a.length+' / '+sampleCount+' Proben':full?'✓ bereit':'Noch leer')+'</span></button>'};
 const selectedText=selected?esc(L.ITEMS[selected].name)+' gewählt. Tippe auf den passenden Platz.':placed===total?'Alles Nötige ist bereit. Prüfe den Aufbau.':'Wähle ein Objekt aus deinem Rucksack.';
 paint(speaker(T('Richte deinen virtuellen Arbeitsplatz ein.','Tippe auf ein Gerät und dann auf seinen Platz.'))+'<h2>Experiment aufbauen</h2><div class="build-count"><progress max="'+total+'" value="'+placed+'" aria-label="Aufbaufortschritt"></progress><b>'+placed+' / '+total+' bereit</b></div><p class="selection-status" role="status">'+selectedText+'</p><div class="pick">'+(options.length?options.map(k=>'<button data-select="'+k+'" class="'+(k===selected?'selected':'')+'" aria-pressed="'+(k===selected)+'">'+icon(k)+esc(L.ITEMS[k].name)+'</button>').join(''):'<p class="muted">Rucksack leer – hole Geräte oder Proben.</p>')+'</div><div class="bench" aria-label="Virtuelle Werkbank"><div class="bench-head"><b>Werkbank</b><span>Simulation · Brenner aus</span></div><div class="build-grid">'+['platz','waerme','probe','referenzen'].map(h).join('')+'</div><div class="bench-edge"></div></div><button id="ready" class="big">Aufbau prüfen</button>');
 $('panel').querySelectorAll('[data-select]').forEach(x=>x.onclick=()=>{selected=x.dataset.select;render();$('panel').querySelector('[data-select="'+selected+'"]')?.focus({preventScroll:true});if(!wideBench.matches)document.querySelector('.bench')?.scrollIntoView({block:'nearest'})});
 document.querySelectorAll('.bench [data-slot]').forEach(x=>x.onclick=()=>{if(!selected){toast('Wähle erst etwas aus dem Rucksack.');return}const r=act({type:'place',item:selected,slot:x.dataset.slot});if(r.ok)selected=null;render();document.querySelector('.bench [data-slot="'+x.dataset.slot+'"]')?.focus({preventScroll:true})});
 $('ready').onclick=()=>{if(act({type:'ready'}).ok){hintLevel=0;render()}};arrangeBench();
}
function observe(){
 let current=state.running;
 if(current){
  if(!L.eigenerVersuch(state,current)){
   paint(speaker('Diese Probe untersucht eine andere Person.')+'<h2>'+esc(L.ITEMS[current].name)+'</h2><p class="teamnote">Vergleicht eure Fallnummern. Frage nach der Farbe, ohne eine Lösung vorzuschlagen. Gib auch deine eigene Beobachtung weiter.</p><label for="observation">Beobachtung aus dem Team</label><textarea id="observation" maxlength="450" placeholder="Mein Team beobachtet …"></textarea><div class="actions"><button id="record" class="big">Teamangabe notieren</button><button id="later">Später fragen</button></div>');
   draftText('observation',obsDraft,v=>obsDraft=v);$('record').onclick=()=>{if(act({type:'observe',text:obsDraft}).ok){obsDraft='';hintLevel=0;render()}};
   $('later').onclick=()=>{state.running=null;obsDraft='';render()};return
  }
  const w=L.wahrnehmung(state);
  paint(speaker('Beobachte das Signal. Schreibe auf, was du wahrnimmst.')+'<h2>'+esc(L.ITEMS[current].name)+'</h2><div class="observation" aria-label="Simulierte Flammenfärbung"><span class="sim-label">SIMULATION</span><div class="platz-szene" aria-hidden="true"><div class="flame" style="--flame:'+w.farbe+'"></div>'+icon('brenner')+icon('halter')+'</div><span class="sim-burner-label">Dein Brenner ist an</span></div><button class="perception" id="perception" aria-pressed="'+!!seen[current]+'">Farbe als Text beschreiben</button><p id="perception-text" '+(seen[current]?'':'hidden')+'>'+esc(w.sicht)+'</p><label for="observation">Deine Beobachtung</label>'+chips('stark',['schwach','kräftig'])+chips('farbe',['bläulich','rot','gelb','grün','violett'])+'<textarea id="observation" maxlength="450" placeholder="Ich sehe …"></textarea><button id="record" class="big">Beobachtung notieren</button>');
  $('perception').onclick=()=>{seen[current]=!seen[current];$('perception').setAttribute('aria-pressed',String(seen[current]));$('perception-text').hidden=!seen[current]};chipKlick('observation',(g,w)=>w.farbe?'Ich sehe eine '+(w.stark?w.stark+'e ':'')+w.farbe+'e Flamme.':'');draftText('observation',obsDraft,v=>obsDraft=v);$('record').onclick=()=>{if(act({type:'observe',text:obsDraft}).ok){obsDraft='';hintLevel=0;render()}};
 }else{
  let next=own(state.observations,'leer')?'':'leer';
  paint(speaker(next==='leer'?T('Beginne ohne Metallsalz. So siehst du, wie die Flamme allein aussieht.','Zuerst ohne Salz. So sieht die Flamme allein aus.'):T('Welche Probe untersuchst du als Nächstes? Du planst die Reihenfolge.','Welche Probe kommt jetzt? Du entscheidest.'))+'<h2>'+Object.keys(state.observations).length+' / 5 Beobachtungen</h2><div class="actions regal">'+L.RUNS.map(k=>'<button data-run="'+k+'" '+(own(state.observations,k)||next&&k!==next?'disabled':'')+'>'+icon(k)+'<span>'+(own(state.observations,k)?'✓ ':'')+esc(L.ITEMS[k].name)+'</span>'+'</button>').join('')+'</div><p class="intro-note">Gleiche simulierte Bedingungen bei jeder Probe.</p>');
  $('panel').querySelectorAll('[data-run]').forEach(b=>b.onclick=()=>{if(act({type:'run',sample:b.dataset.run}).ok)render()});
 }
}
function evidence(){return '<table class="evidence-table"><thead><tr><th>Probe</th><th>Deine Beobachtung</th></tr></thead><tbody>'+L.RUNS.map(k=>'<tr><td>'+(L.eigenerVersuch(state,k)?'':'Team · ')+esc(L.ITEMS[k].name)+'</td><td>'+esc(state.observations[k]||'–')+'</td></tr>').join('')+'</tbody></table>'}
function analysis(){
 paint(speaker(T('Die Proben sind untersucht. Welche bekannte Probe passt zu X?','Vergleiche die Farben. Was passt zu X?'))+'<h2>Den Fall lösen</h2>'+(nochmal?'<div class="reihe" role="img" aria-label="Flammen im Vergleich: '+['li','na','k'].map(k=>L.ITEMS[k].element+' '+L.ITEMS[k].sicht).join(', ')+', Probe X '+L.ITEMS[state.unknown].sicht+'">'+['li','na','k'].map(k=>flamme(L.ITEMS[k].farbe,L.ITEMS[k].element)).join('')+flamme(L.ITEMS[state.unknown].farbe,'<b>Probe X</b>')+'</div>':'')+evidence()+'<label for="result">In Probe X steckt ein Salz von …</label><select id="result"><option value="">Wähle</option><option value="li">Lithium</option><option value="na">Natrium</option><option value="k">Kalium</option></select><label for="grund">Begründe mit deiner Beobachtung</label><textarea id="grund" maxlength="600" placeholder="Ich schließe daraus …"></textarea><label for="hypstatus">Meine Hypothese</label><select id="hypstatus"><option value="">Wähle</option><option value="gestuetzt">wird gestützt</option><option value="nicht-gestuetzt">wird nicht gestützt</option><option value="offen">bleibt offen</option></select><button id="conclude" class="big">Auswertung festhalten</button>');
 $('result').value=outDraft.result;$('result').onchange=()=>outDraft.result=$('result').value;draftText('grund',outDraft.grund,v=>outDraft.grund=v);$('hypstatus').value=outDraft.hypStatus;$('hypstatus').onchange=()=>outDraft.hypStatus=$('hypstatus').value;
 $('conclude').onclick=()=>{const r=act({type:'conclude',...outDraft});if(r.ok){hintLevel=0;render()}else if(r.nochmal){nochmal=true;outDraft.result='';render();$('panel').scrollIntoView({block:'start'})}};
}
function quiz(){
 if(quizFeedback){
  const r=quizFeedback;
  const titel=r.correct?(r.firstCorrect?'✓ Richtig':'✓ Jetzt stimmt es'):'↻ Noch nicht ganz';
  paint(speaker(r.correct?'Gut gemacht!':T('Hier siehst du die Lösung.','Schau dir die Lösung an.'))+'<h2>'+titel+'</h2><div class="quiz-feedback '+(r.correct?'':'quiz-noch')+'" role="status">'+(!r.correct?'<b>Richtig ist: '+esc(r.solution)+'</b><br>':'')+esc(r.message)+'</div><button id="quiz-next" class="big">Weiter</button>',false);
  $('quiz-next').onclick=()=>{quizFeedback=null;render()};return
 }
 const q=L.QUESTIONS[state.quiz.length];if(!q){finish();return}
 if(!q.order){q.order=q.a.map((_,i)=>i);for(let i=q.order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[q.order[i],q.order[j]]=[q.order[j],q.order[i]]}}
 const intro=state.quiz.length===0?'<p class="intro-note">'+esc(state.result===state.unknown?'Dein Ergebnis passt.':'Die Simulation zeigt: X entspricht '+L.ITEMS[state.unknown].name+'. Ein Irrtum gehört zum Forschen, er steht ehrlich in deinem Bericht.')+'</p><p>'+T('Lithium, Natrium und Kalium gehören zur ersten Hauptgruppe. Ihre neutralen Atome haben je ein Außenelektron. Die Flammenfarbe ist dagegen für jedes Element charakteristisch.','Li, Na und K sind eine Familie. Ihre neutralen Atome haben außen je ein Elektron. Die Flammenfarben sind verschieden.')+'</p>':'';
 const retry=state.quizFirst!==null;
 const hinweis=retry?'<div id="quiz-retry" class="quiz-feedback quiz-noch" role="status" tabindex="-1"><b>↻ '+T('Noch ein Versuch.','Wähle noch einmal.')+'</b> '+T('Deine erste Antwort passt nicht. Die Hilfe gibt dir einen Tipp.','Die Hilfe gibt dir einen Tipp.')+'</div>':'';
 paint(speaker('Forschung abgeschlossen. Zwei kurze Fragen sichern dein Wissen.')+'<h2>Labor-Check · '+(state.quiz.length+1)+'/2</h2>'+intro+'<h3>'+esc(q.q)+'</h3>'+hinweis+'<div role="group" aria-label="Antworten">'+q.order.map(i=>'<button class="quiz-button" data-ans="'+i+'"'+(i===state.quizFirst?' disabled':'')+'>'+esc(q.a[i])+(i===state.quizFirst?' · ✗ '+T('Erster Versuch','Schon gewählt'):'')+'</button>').join('')+'</div>');
 $('panel').querySelectorAll('[data-ans]').forEach(b=>b.onclick=()=>{
  const gewahlt=+b.dataset.ans,r=act({type:'quiz',id:q.id,answer:gewahlt});
  if(!r.ok)return;
  if(r.first)Nachweis.antwort(q.id==='P-04a'?'Elementfamilien':'Außenelektronen und Hauptgruppe',r.correct,q.q,q.a[gewahlt]);
  if(r.retry){
   render();const info=$('quiz-retry');info.focus({preventScroll:true});info.scrollIntoView({block:'nearest'});return
  }
  quizFeedback={...r,solution:q.a[q.correct]};hintLevel=0;render()
 });
}
function nachweisKnopf(p){const a=p.auswertung;return Nachweis.knopf({spiel:'Labor-Expedition',zeilen:[['Versuch',state.team?'Simulation im Team · Rolle '+'ABC'[state.team.role]:'Simulation · Einzelspiel'],['Forschungsfrage',esc(p.frage)],['Hypothese',esc(p.hypothese)],...p.beobachtung.map(x=>['Beobachtung '+x.probe,esc(x.text)]),['Zuordnung',a?esc(a.zuordnung):''],['Begründung',a?esc(a.grund):''],['Hypothese geprüft',a?'Sie '+a.hypothesenpruefung:''],['Abgleich',a?esc(a.abgleich):'']]})}
function finish(){
 const p=L.protokoll(state);if(!state.fanfare){Ton.eff('ende');state.fanfare=true}logo.src=fullLogo;document.querySelector('.lab-header').classList.remove('live');
 paint('<div class="finish"><img src="'+esc(circle)+'" alt=""><h2>Labor-Fall abgeschlossen</h2><p>Fünf Beobachtungen, ein eigener Forschungsbericht.</p><p>'+esc(p.auswertung?.abgleich||'')+'</p>'+nachweisKnopf(p)+'<button id="show-protocol" class="big">Mein Versuchsprotokoll</button><button id="download" class="big">Protokoll als Datei sichern</button><p class="muted">Die Datei enthält nur deinen Bericht. Kein Leistungsnachweis.</p><button id="again">Neuer Fall</button></div>',false);
 $('show-protocol').onclick=showProtocol;$('download').onclick=save;$('again').onclick=()=>{$('modalcontent').innerHTML='<h2>Neuer Fall?</h2><p>Dein Protokoll verschwindet. Sichere es vorher als Datei, wenn du es behalten willst.</p><button id="neu-ja" class="big">Neuen Fall starten</button>';$('neu-ja').onclick=()=>{$('modalclose').click();$('welcome').hidden=false;$('play').hidden=true;$('journal').hidden=$('pause').hidden=true;$('mission').textContent='Die Probe X';$('fallnr').value='';state=L.neuer();};openModal()};
}
function render(){
 document.querySelector('.world .bench')?.remove();document.querySelector('.world').classList.remove('at-bench','bench-nah');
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
$('lang').before(Ton.knopf());Ton.musik('Labor');
$('lang').onclick=()=>{light=!light;$('lang').setAttribute('aria-pressed',String(light));document.body.classList.toggle('leicht',light);if(!$('play').hidden)render()};
$('map').onkeydown=e=>{const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!dir)return;e.preventDefault();const p=coords[state.station],best=(graph[state.station]||[]).map(k=>{let q=coords[k],x=q[0]-p[0],y=q[1]-p[1];return {k,score:(x*dir[0]+y*dir[1])/Math.hypot(x,y)}}).filter(k=>k.score>.25).sort((a,b)=>b.score-a.score)[0];if(best)go(best.k)};
function reset(team=null){Nachweis.start();nochmal=false;state=team||L.neuer(['li','na','k'][Math.floor(Math.random()*3)]);$('mission').textContent=team?'Fall '+team.team.code+' · Rolle '+'ABC'[team.team.role]+' / '+team.team.size:'Die Probe X';L.QUESTIONS.forEach(q=>delete q.order);selected=null;quizFeedback=null;seen={};planDraft={frage:'',hypothese:'',variable:''};outDraft={result:'',grund:'',hypStatus:''};obsDraft='';hintLevel=0;logo.src=circle;document.querySelector('.lab-header').classList.add('live');render()}
$('teamlos').onclick=()=>{const v=$('teamwahl').value,c=$('fallnr').value.trim();if(!/^[1-9][0-9]{2}$/.test(c)){toast('Wählt gemeinsam eine Zahl von 100 bis 999.');$('fallnr').focus();return}begin(L.teamfall(c,+v[0],+v[1]))};
$('start').onclick=()=>begin(null);
function begin(team){Ton.eff('start');$('welcome').hidden=true;$('play').hidden=false;$('journal').hidden=$('pause').hidden=false;reset(team)};
})();
