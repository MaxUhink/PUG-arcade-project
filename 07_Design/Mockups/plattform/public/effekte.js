// Effekte, die die Lehrkraft für alle auslöst
'use strict';
function effekt(m){
 if(typeof Ton!=='undefined')Ton.eff({jubel:'ziel',text:'gut',halt:'gong',weiter:'bereit'}[m.art]);
 if(m.art==='jubel'){const f=['#D64317','#84A717','#4F90B0','#00809A','#EA9300','#AA2A8A'];
  for(let i=0;i<70;i++){const k=document.createElement('i');k.className='konfetti';k.style.cssText=`left:${Math.random()*100}%;background:${f[i%6]};animation-delay:${Math.random()}s`;document.body.append(k);setTimeout(()=>k.remove(),4000)}
  melden('Stark gemacht!')}
 if(m.art==='text')melden(m.text);
}
function melden(text){document.querySelector('.meldung')?.remove();const d=document.createElement('p');d.className='meldung';d.setAttribute('role','status');d.textContent=text;document.body.append(d);setTimeout(()=>d.remove(),4000)}
