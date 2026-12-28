// NACHWEIS-ANFANG
// Ergebnisnachweis (R-51): Am Spielende erzeugt das Gerät selbst ein PDF mit Name, Klasse, Datum und Ergebnis.
// Name und Klasse bleiben im Arbeitsspeicher dieses Tabs. Sie werden weder gespeichert noch übertragen.
// Aufruf im Spiel: Nachweis.knopf({zeilen:[['Punkte',120]]}) liefert den Knopf, Nachweis.antwort('Lernziel',true) zählt Quizfragen.
const Nachweis=(()=>{
 const runden={spiel:[],stein:[],klasse:[]},wer={vorname:'',nachname:'',klasse:''},B=1240,H=1754,RAND=96;
 let daten={zeilen:[],quiz:[]},logo='',fenster=null,pdf=null;
 const spielName=()=>daten.spiel||document.title.split(/\s*[·|]\s*/)[0].trim();
 // Spieltexte enthalten teils HTML in zwei Sprachfassungen. Ins PDF kommt nur die sichtbare.
 function klartext(x){const d=new DOMParser().parseFromString(String(x??''),'text/html');d.querySelectorAll(document.body.classList.contains('leicht')?'.n':'.e').forEach(e=>e.remove());return d.body.textContent.replace(/\s+/g,' ').trim()}
 const teil=s=>s.normalize('NFC').trim().replace(/\s+/g,'-').replace(/[^\p{L}\p{N}-]/gu,'');
 const dateiname=()=>['PUG',teil(spielName()),teil(wer.nachname),teil(wer.vorname)].join('_')+'.pdf';
 // Getrennte Listen für parallele Übungen. Der Knopf hält seinen eigenen Stand fest.
 const start=(art='spiel')=>{runden[art]=[]};
 const antwort=(ziel,ok,frage='',wahl='',art='spiel')=>{runden[art].push({ziel,ok:!!ok,frage,wahl})};
 function knopf(d,art='spiel'){
  const stand=JSON.stringify({...d,quiz:runden[art]}).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
  return '<button type="button" class="big nw-knopf" data-nachweis="'+stand+'">Ergebnis als PDF sichern</button>'}

 // ---------- Blatt zeichnen ----------
 const FARBEN=['#2D6F9D','#00809A','#4F90B0','#84A717','#F2B409','#EA9300','#D64317','#AA2A8A'];
 const serif=g=>`700 ${g}px Bitter, Georgia, serif`,sans=(g,f=400)=>`${f} ${g}px "Atkinson Hyperlegible", system-ui, sans-serif`;
 function umbrechen(g,text,breite){const zeilen=[];let z='';for(let w of text.split(' ')){while(g.measureText(w).width>breite){let n=w.length;while(n>1&&g.measureText(w.slice(0,n)).width>breite)n--;if(z){zeilen.push(z);z=''}zeilen.push(w.slice(0,n));w=w.slice(n)}const t=z?z+' '+w:w;if(g.measureText(t).width>breite){zeilen.push(z);z=w}else z=t}if(z)zeilen.push(z);return zeilen}
 function blaetter(bild,jetzt){
  const seiten=[],quiz=daten.quiz;let g,y;
  const datum=jetzt.toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric'}),zeit=jetzt.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});
  const schreib=(t,x,yy,font,farbe='#1E293B',aus='left')=>{g.font=font;g.fillStyle=farbe;g.textAlign=aus;g.fillText(t,x,yy,B-2*RAND)};
  const neu=()=>{const c=document.createElement('canvas');c.width=B;c.height=H;g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,B,H);FARBEN.forEach((f,i)=>{g.fillStyle=f;g.fillRect(i*B/8,0,B/8+1,26);g.fillRect(i*B/8,H-26,B/8+1,26)});
   schreib(`${wer.vorname} ${wer.nachname} · Klasse ${wer.klasse} · ${spielName()}`,RAND,H-92,sans(22),'#475569');schreib('Auf dem Gerät erstellt. Name und Klasse selbst eingetragen. Kein benoteter Leistungsnachweis.',RAND,H-58,sans(22),'#475569');seiten.push(c);y=110};
  const platz=h=>{if(y+h>H-150){neu();y+=20}};
  const absatz=(text,font,farbe,hoehe,x=RAND,breite=B-2*RAND)=>{g.font=font;for(const z of umbrechen(g,text,breite)){platz(hoehe);y+=hoehe;schreib(z,x,y,font,farbe)}};
  const ueberschrift=t=>{platz(150);y+=78;schreib(t,RAND,y,serif(36),'#00809A');y+=18;g.fillStyle='#E2E6EC';g.fillRect(RAND,y,B-2*RAND,3);y+=8};
  neu();
  if(bild){const b=Math.min(560,bild.naturalWidth||560),h=b*(bild.naturalHeight||1)/(bild.naturalWidth||1),f=h>150?150/h:1;g.drawImage(bild,(B-b*f)/2,y,b*f,h*f);y+=h*f}
  y+=84;schreib('Lernnachweis',B/2,y,serif(72),'#2D6F9D','center');
  y+=58;schreib(spielName(),B/2,y,serif(40),'#1E293B','center');
  // Siegel als kleiner Preis
  y+=92;g.save();g.translate(B/2,y);g.scale(.8,.8);g.translate(-B/2,-y);g.fillStyle='#F2B409';g.beginPath();for(let i=0;i<20;i++){const r=i%2?62:80,w=i*Math.PI/10;g[i?'lineTo':'moveTo'](B/2+r*Math.sin(w),y-r*Math.cos(w))}g.fill();
  g.fillStyle='#fff';g.beginPath();g.arc(B/2,y,52,0,7);g.fill();g.fillStyle='#EA9300';g.beginPath();for(let i=0;i<10;i++){const r=i%2?17:40,w=i*Math.PI/5;g[i?'lineTo':'moveTo'](B/2+r*Math.sin(w),y-r*Math.cos(w))}g.fill();g.restore();
  y+=128;const name=`${wer.vorname} ${wer.nachname}`;let gr=68;g.font=serif(gr);while(gr>30&&g.measureText(name).width>B-2*RAND){g.font=serif(--gr)}schreib(name,B/2,y,serif(gr),'#1E293B','center');
  y+=56;schreib(`Klasse ${wer.klasse} · ${datum}, ${zeit} Uhr`,B/2,y,sans(32),'#475569','center');
  if(daten.zeilen.length){ueberschrift('Ergebnis dieser Runde');
   // Bezeichnung links, Wert daneben. So passt der Nachweis meist auf eine Seite.
   for(const [was,wert] of daten.zeilen){const w=klartext(wert);if(!w)continue;const links=(g.font=sans(26,700),umbrechen(g,klartext(was),360)),rechts=(g.font=sans(29),umbrechen(g,w,B-2*RAND-390)),n=Math.max(links.length,rechts.length);
    platz(Math.min(n,3)*40+10);y+=10;for(let i=0;i<n;i++){platz(40);y+=40;if(links[i])schreib(links[i],RAND,y,sans(26,700),'#475569');if(rechts[i])schreib(rechts[i],RAND+390,y,sans(29))}}}
  if(quiz.length){
   ueberschrift('Meine Antworten in dieser Runde');
   const summe=`${quiz.filter(q=>q.ok).length} von ${quiz.length} richtig`;
   absatz('Gezählt wird jeweils die erste Antwort.',sans(26),'#475569',38);
   if(!daten.zeilen.some(([,wert])=>String(wert).endsWith(summe)))absatz(summe,sans(34,700),'#1E293B',46);
   quiz.forEach(({ziel,ok,frage,wahl},i)=>{
    const text=klartext(frage),antworttext=wahl?'Gewählt · '+klartext(wahl):'';
    g.font=sans(27);
    platz(56+37*(umbrechen(g,text,B-2*RAND).length+umbrechen(g,antworttext,B-2*RAND).length));
    y+=12;absatz(`${i+1}. ${klartext(ziel)} · ${ok?'Richtig':'Noch üben'}`,sans(28,700),ok?'#4B6408':'#8A5300',40);
    if(text)absatz(text,sans(27),'#1E293B',37);
    if(antworttext)absatz(antworttext,sans(27),'#475569',37);
   });
  }
  return seiten;
 }

 // ---------- PDF: je Seite ein JPEG-Bild auf A4 ----------
 function alsPdf(seiten){
  const teile=[],lage=[];let laenge=0;
  const roh=b=>{teile.push(b);laenge+=b.length},txt=s=>roh(Uint8Array.from(s,c=>c.charCodeAt(0)));
  const objekt=(nr,kopf,strom)=>{lage[nr]=laenge;txt(`${nr} 0 obj\n${kopf}\n`);if(strom){txt('stream\n');roh(strom);txt('\nendstream\n')}txt('endobj\n')};
  txt('%PDF-1.4\n');objekt(1,'<</Type/Catalog/Pages 2 0 R>>');
  objekt(2,`<</Type/Pages/Count ${seiten.length}/Kids[${seiten.map((_,i)=>`${3+i*3} 0 R`).join(' ')}]>>`);
  seiten.forEach((c,i)=>{const n=3+i*3,jpg=Uint8Array.from(atob(c.toDataURL('image/jpeg',.9).split(',')[1]),x=>x.charCodeAt(0)),inhalt=Uint8Array.from('q 595.28 0 0 841.89 0 0 cm /B Do Q',x=>x.charCodeAt(0));
   objekt(n,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</B ${n+2} 0 R>>>>/Contents ${n+1} 0 R>>`);
   objekt(n+1,`<</Length ${inhalt.length}>>`,inhalt);
   objekt(n+2,`<</Type/XObject/Subtype/Image/Width ${B}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>`,jpg)});
  const x=laenge,anzahl=lage.length;txt(`xref\n0 ${anzahl}\n0000000000 65535 f \n`);for(let i=1;i<anzahl;i++)txt(String(lage[i]).padStart(10,'0')+' 00000 n \n');
  txt(`trailer\n<</Size ${anzahl}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF\n`);
  return new Blob(teile,{type:'application/pdf'});
 }
 const laden=src=>new Promise(r=>{if(!src)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
 async function erzeugen(){
  try{await Promise.all([document.fonts.load(serif(40),'Aä'),document.fonts.load(sans(30),'Aä'),document.fonts.load(sans(30,700),'Aä')])}catch{}
  const jetzt=new Date(),bild=await laden(logo||(typeof LOGO!=='undefined'?LOGO:''));
  let seiten=blaetter(bild,jetzt),blob;
  try{blob=alsPdf(seiten)}catch{seiten=blaetter(null,jetzt);blob=alsPdf(seiten)}// manche Browser sperren Bilder mit Vektorlogo
  return{seiten,blob,name:dateiname()};
 }

 // ---------- Fenster ----------
 const STIL='.nw{box-sizing:border-box;width:min(560px,94vw);max-height:92vh;overflow:auto;border:0;border-radius:22px;padding:22px;background:#fff;color:#1E293B;font:400 18px/1.5 "Atkinson Hyperlegible",system-ui,sans-serif;text-align:left;box-shadow:0 24px 60px #0007}.nw::backdrop{background:#0b1726b3}.nw h2{margin:0 0 8px;font:700 26px/1.25 Bitter,Georgia,serif;color:#2D6F9D}.nw p{margin:8px 0}.nw label{display:block;margin:12px 0 4px;font-weight:700}.nw input{box-sizing:border-box;width:100%;min-height:52px;padding:10px 14px;border:2px solid #94A3B8;border-radius:12px;background:#fff;color:#1E293B;font:inherit;font-size:19px;-webkit-user-select:text;user-select:text}.nw img{display:block;width:100%;margin:0 0 10px;border:1px solid #CBD5E1}.nw .nw-b{display:block;box-sizing:border-box;width:100%;min-height:52px;margin:10px 0 0;padding:12px;border:2px solid #006276;border-radius:14px;background:#fff;color:#006276;font:700 19px/1.3 "Atkinson Hyperlegible",system-ui,sans-serif;text-align:center;text-decoration:none;text-transform:none;cursor:pointer;box-shadow:none}.nw .nw-haupt{background:#006276;color:#fff}.nw .nw-datei{font-size:17px;color:#475569;overflow-wrap:anywhere}.nw .nw-fehler{color:#A83412;font-weight:700}';
 function zu(){if(!fenster)return;fenster.close();fenster.remove();fenster=null;wer.vorname=wer.nachname=wer.klasse='';daten={zeilen:[],quiz:[]};if(pdf?.url)URL.revokeObjectURL(pdf.url);pdf=null}
 const el=(tag,attr,text)=>{const e=Object.assign(document.createElement(tag),attr);if(text)e.textContent=text;return e};
 const taste=(text,tun,haupt)=>el('button',{type:'button',className:'nw-b'+(haupt?' nw-haupt':''),onclick:tun},text);
 function formular(){
  const f=el('div',{}),fehler=el('p',{className:'nw-fehler'});fehler.setAttribute('role','alert');
  f.append(el('h2',{},'Dein Lernnachweis'),el('p',{},'Name und Klasse stehen im PDF. Das Spiel sendet sie nicht. Beim Schließen werden die Eingaben gelöscht.'));
  for(const [id,text,max] of [['vorname','Vorname',30],['nachname','Nachname',30],['klasse','Klasse (zum Beispiel 8b)',6]]){const i=el('input',{id:'nw-'+id,name:id,type:'text',enterKeyHint:id==='klasse'?'done':'next',value:wer[id],maxLength:max,autocomplete:'off'});i.oninput=()=>{wer[id]=i.value};f.append(el('label',{htmlFor:'nw-'+id},text),i)}
  // kein <form>: in eingebetteten Seiten ohne Rechte wäre das Absenden gesperrt
  const los=taste('Nachweis erstellen',()=>weiter(),true);los.dataset.weiter='';
  f.append(fehler,los,taste('Zurück',zu));
  f.onkeydown=e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();weiter()}};
  const weiter=async()=>{if(los.disabled)return;for(const i of f.querySelectorAll('input'))wer[i.name]=i.value.trim().replace(/\s+/g,' ');
   if(!teil(wer.vorname)||!teil(wer.nachname)||!teil(wer.klasse)){fehler.textContent='Fülle alle drei Felder aus.';return}
   los.disabled=true;const hier=fenster;try{const p=await erzeugen();if(fenster===hier)fertig(p)}catch{fehler.textContent='Das hat nicht geklappt. Mach ein Bildschirmfoto von deinem Ergebnis.';los.disabled=false}};
  fenster.replaceChildren(f);
  if(parent!==window&&!wer.vorname)try{parent.postMessage({pug:'schatz?'},location.origin)}catch{}
 }
 function fertig(p){
  pdf=p;const gesperrt=self.origin==='null'&&parent!==window;// eingebettet ohne Rechte, z. B. als Anhang einer Lernplattform: Herunterladen ist gesperrt
  const teile=[el('h2',{},'Fertig!')];
  if(gesperrt)teile.push(el('p',{},'Hier kann nichts gespeichert werden. Mach ein Bildschirmfoto von deinem Nachweis.'));
  else{p.url=URL.createObjectURL(p.blob);teile.push(el('a',{className:'nw-b nw-haupt',href:p.url,download:p.name},'PDF speichern'));
   const datei=typeof File==='function'?new File([p.blob],p.name,{type:'application/pdf'}):null;
   if(datei&&navigator.canShare?.({files:[datei]}))teile.push(taste('Teilen oder in „Dateien“ sichern',()=>navigator.share({files:[datei]}).catch(()=>{})));
   teile.push(el('p',{className:'nw-datei'},'Dateiname: '+p.name))}
  p.seiten.forEach((c,i)=>teile.push(el('img',{src:c.toDataURL('image/jpeg',.7),alt:`Vorschau deines Nachweises, Seite ${i+1}`})));
  teile.push(taste('Name ändern',()=>{if(p.url)URL.revokeObjectURL(p.url);formular()}),taste('Zurück zum Spiel',zu));
  fenster.replaceChildren(...teile);fenster.scrollTop=0;
 }
 function oeffne(stand){
  if(fenster)return;
  daten=stand||{zeilen:[],quiz:runden.spiel.slice()};
  if(!document.getElementById('nw-stil'))document.head.append(el('style',{id:'nw-stil'},STIL));
  fenster=el('dialog',{className:'nw'});fenster.setAttribute('aria-label','Lernnachweis');fenster.setAttribute('data-leise','');
  // Tasten im Fenster steuern nicht das Spiel darunter
  for(const t of ['keydown','keyup','keypress','pointerdown','click'])fenster.addEventListener(t,e=>e.stopPropagation());
  fenster.addEventListener('cancel',e=>{e.preventDefault();zu()});
  document.body.append(fenster);formular();fenster.showModal();
 }
 document.addEventListener('click',e=>{const k=e.target.closest?.('[data-nachweis]');if(k){e.preventDefault();e.stopPropagation();oeffne(JSON.parse(k.dataset.nachweis))}},true);
 addEventListener('message',e=>{if(!fenster||e.source!==parent||parent===window||e.origin!==location.origin||e.data?.pug!=='schatz'||!e.data.name||wer.vorname)return;wer.vorname=String(e.data.name).slice(0,30);const i=document.getElementById('nw-vorname');if(i&&!i.value)i.value=wer.vorname});
 return{start,knopf,antwort,oeffne,set logo(v){logo=v}};
})();
// NACHWEIS-ENDE
