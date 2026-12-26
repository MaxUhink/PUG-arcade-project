// Modellstudio auf der Tafel und dem iPad der Lehrkraft (R-28), Claude, 26.12.2026. Zeigt Teams, keine einzelnen Antworten.
'use strict';
const MS_BILD=[['Kugelmodell','um 1805'],['Rosinenkuchen','1904'],['Kern und Hülle','1911'],['Schalenmodell','1913']];
const msMini=i=>'<svg viewBox="0 0 64 64" aria-hidden="true">'+(i===0?'<circle cx="32" cy="32" r="26" fill="#94a3b8"/><circle cx="24" cy="23" r="7" fill="#dbe3ec"/>':i===1?'<circle cx="32" cy="32" r="26" fill="#F3A98E" stroke="#A83412" stroke-width="2"/>'+[[20,24],[40,20],[30,38],[45,40],[20,44]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#1B5F8C"/>`).join(''):'<circle cx="32" cy="32" r="28" fill="#E6F5F8"/>'+(i===3?[10,18,27].map(r=>`<circle cx="32" cy="32" r="${r}" fill="none" stroke="#4F90B0" stroke-width="1.5"/>`).join('')+[[22,32],[42,32],[32,14],[32,50],[59,32]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#1B5F8C"/>`).join(''):[[18,20],[46,22],[40,48],[14,40]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#1B5F8C"/>`).join(''))+'<circle cx="32" cy="32" r="4" fill="#D64317"/>')+'</svg>';
function studioBild(g,{start,schenke,halt}){
 const e=(t,x,c)=>{const n=document.createElement(t);if(x!=null)n.textContent=x;if(c)n.className=c;return n},d=e('div',null,'studio');
 if(g.phase==='sammeln')d.append(e('h2','Setzt euch als Team zusammen'));
 else{
  const n=g.crews.length;d.append(e('h2',g.phase==='ende'?(g.endgrund==='zeit'?'Zeit um · Zwischenstand':'Die Ausstellung ist eröffnet!'):g.modus==='besuch'?'Besuchertag im Museum':'Unsere Ausstellung entsteht'));
  if(g.modus!=='besuch'){const v=e('div',null,'vitrinen');MS_BILD.forEach((m,i)=>{const k=i?g.ausgestellt[i-1]:n,x=e('div',null,'vitrine'+(k?' hell':''));
   const b=e('div');b.innerHTML=k?msMini(i):'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="#4a5578"/><text x="32" y="43" text-anchor="middle" font-size="30" fill="#fff">?</text></svg>';
   x.append(b,e('b',k?m[0]:'Noch unbekannt'),e('span',k?m[1]:''),e('small',i?`${k} von ${n} Teams`:'steht seit Beginn'));v.append(x)});d.append(v)}
  d.append(e('p',`${g.besucher} ${g.besucher===1?'Besuch':'Besuche'} beraten · ${g.minuten} min${g.knapp?' · die letzten zwei Minuten laufen':''}`,'gross'))}
 const SCHRITT={warten:'bereit',test:'wählt einen Versuch',pruefen:'wertet aus',bauen:'baut ein Modell',schau:'stellt aus',besuch:'berät Besuch',antwort:'berät Besuch',fertig:'fertig ✓',teilstand:'Zwischenstand'};
 const c=e('div',null,'crews');for(const x of g.crews){const k=e('div',null,'crew');k.style.borderColor=['#D64317','#84A717','#4F90B0','#00809A','#EA9300','#AA2A8A'][(x.nr-1)%6];k.append(e('b','Team '+x.nr));
  if(g.phase==='sammeln')k.append(e('span',x.leute.join(', ')));
  else{k.append(e('span',(['test','pruefen','bauen','schau'].includes(x.schritt)?`Saal ${x.saal+1}: `:'')+SCHRITT[x.schritt]));if(g.modus!=='besuch')k.append(e('span',`${x.saele} von 3 Sälen · ★ ${x.sterne}`));if(x.besucher)k.append(e('span',`${x.besucher} Besuche, ${x.sofort} sofort gelöst`))}
  c.append(k)}d.append(c);
 if(!document.body.classList.contains('tafel')){const r=e('div',null,'row');
  if(g.phase==='spiel'){const b=e('button','Neue Beobachtung: ein Tipp für alle');b.disabled=halt;b.onclick=schenke;r.append(b)}
  else{const b=e('button',g.phase==='ende'?'Neue Ausstellung beginnen':'Ausstellung starten','big');b.disabled=halt||!g.crews.length;b.onclick=start;r.append(b)}
  d.append(r)}
 return d}
