// Raumstation der Sternenschmiede für Tafel und Lehrkraft-iPad
'use strict';
const ST_SY=' H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar'.split(' ');
let stZeit=0,stBis=0,st3d=null,stFlach=false;
function stationLeeren(){clearInterval(stZeit);stZeit=stBis=0;st3d?.ende();st3d=null;stFlach=false}
// 3D, wo das Gerät es schafft. Die Szene bleibt beim Neuzeichnen der Seite erhalten.
function stSzene(g,neu){if(stFlach||typeof station3d==='undefined')return null;try{st3d??=station3d({weg:()=>{st3d=null;stFlach=true;neu()}})}catch(e){console.warn(e);st3d=null}if(!st3d){stFlach=true;return null}st3d.setze(g);return st3d.rahmen}
const stUhr=()=>{const e=document.getElementById('stuhr');if(!e)return;const r=Math.max(0,Math.ceil((stBis-performance.now())/1000));e.textContent=`☄ Sonnensturm in ${Math.floor(r/60)}:${String(r%60).padStart(2,'0')}`};
function stationBild(g,start,neu=()=>{}){
 const e=(t,x,c)=>{const n=document.createElement(t);if(x!=null)n.textContent=x;if(c)n.className=c;return n},d=e('div',null,'station');
 clearInterval(stZeit);
 if(g.phase==='sammeln'){d.append(e('h2','Setzt euch als Crew zusammen'));const c=e('div',null,'crews');
  for(const x of g.crews){const k=e('div',null,'crew');k.style.borderColor=x.farbe;k.append(e('b','Crew '+x.name),e('span',x.leute.join(', ')));c.append(k)}d.append(c)}
 else{
  const kopf=e('div',null,'stkopf');kopf.append(e('span',`Runde ${g.runde}: ${g.gebaut} von ${g.ziel} Atomen`));
  if(g.phase==='spiel'){if(g.rest===null)kopf.append(e('span','Ohne Zeitdruck'));else if(g.steht)kopf.append(e('span','☄ Der Sturm wartet: Quiz'));else{stBis=performance.now()+g.rest*1000;const u=e('span');u.id='stuhr';kopf.append(u);stZeit=setInterval(stUhr,500);setTimeout(stUhr)}}
  else kopf.append(e('span',g.ergebnis==='geschafft'?'Geschafft!':g.ergebnis==='zeit'?'Schichtende.':'Der Sonnensturm ist da.'));
  d.append(kopf);
  const b=e('div',null,'module');b.setAttribute('role','img');b.setAttribute('aria-label',`Raumstation: ${g.station.filter(x=>x).length} von 18 Plätzen besetzt`);
  g.station.forEach((n,i)=>{const z=i+1,m=e('div',null,'modul'+(n?' voll':'')+(g.familien.some(f=>f.includes(z))?' familie':'')),per=z<3?1:z<11?2:3,sp=z===1?1:z===2?8:(z-3)%8+1;m.style.gridRow=per;m.style.gridColumn=sp;m.append(e('small',z),e('b',ST_SY[z]),e('i',n>1?'×'+n:n?'✓':''));b.append(m)});
  const drei=stSzene(g,neu);if(drei){drei.setAttribute('role','img');drei.setAttribute('aria-label',b.getAttribute('aria-label'));d.append(drei)}else d.append(b);
  const w=e('button',stFlach?'Station in 3D':'Station als Zeichnung','nurlehrkraft');w.onclick=()=>{stFlach=!stFlach;if(stFlach){st3d?.ende();st3d=null}neu()};
  const c=e('div',null,'crews');for(const x of g.crews){const k=e('div',null,'crew');k.style.borderColor=x.farbe;k.append(e('b',x.name),e('span',`${x.atome} ${x.atome===1?'Atom':'Atome'} · ${x.sauber} beim ersten Zünden`));if(x.quiz)k.append(e('span','kühlt ab: Quiz'));if(x.hilfe)k.append(e('span','nutzt gerade Hilfe','nurlehrkraft'));c.append(k)}d.append(c,w)}
 if(g.phase!=='spiel'){const k=e('button',g.phase==='sammeln'?'Runde 1 starten':g.fertig?'Neue Station beginnen':`Runde ${g.runde+1} starten`,'big');k.onclick=start;d.append(k)}
 return d}

