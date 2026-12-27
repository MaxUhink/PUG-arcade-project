// TON-ANFANG
// Geräusche und Musik aller Spiele (R-34, Auftrag Max, 27.12.2026), Claude. Änderungen nur in 07_Design/Mockups/gemeinsam/ton.js.
// Alles wird im Gerät mit der Web Audio API erzeugt: keine Tondateien, keine Netzanfrage, eigens für PUG arcade geschriebene Stücke.
// Ton ist nur Zugabe. Jede Rückmeldung steht auch im Bild oder im Text (AGENTS.md Nr. 28).
const Ton=(()=>{
const hz=m=>440*2**((m-69)/12),STUFEN={c:0,d:2,e:4,f:5,g:7,a:9,b:11};
// Notennamen englisch: b4 = h1, bb4 = b1
const midi=s=>{const m=/^([a-g])([#b]?)(\d)$/.exec(s);return 12*(+m[3]+1)+STUFEN[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)};
const ART={'':[0,4,7],m:[0,3,7],7:[0,4,7,10],maj7:[0,4,7,11],m7:[0,3,7,10],add9:[0,4,7,14],m9:[0,3,10,14]};
const akkord=s=>{const m=/^([A-G])([#b]?)(.*)$/.exec(s),g=48+STUFEN[m[1].toLowerCase()]+(m[2]==='#'?1:m[2]==='b'?-1:0);return{g,n:ART[m[3]].map(x=>g+x)}};

// ---------- Klangerzeuger: läuft im Spiel und zum Messen auch im OfflineAudioContext ----------
function werk(c){
 const G=(v,z)=>{const g=c.createGain();g.gain.value=v;if(z)g.connect(z);return g};
 const aus=c.createDynamicsCompressor();aus.threshold.value=-12;aus.ratio.value=5;aus.attack.value=.004;aus.release.value=.22;aus.connect(G(.9,c.destination));
 // Raumklang aus abklingendem Rauschen
 const hall=c.createConvolver(),n=Math.floor(c.sampleRate*1.7),b=c.createBuffer(2,n,c.sampleRate);
 for(let k=0;k<2;k++){const d=b.getChannelData(k);let v=0;for(let i=0;i<n;i++){v+=.35*((Math.random()*2-1)-v);d[i]=v*(1-i/n)**2.6}}
 hall.buffer=b;hall.connect(G(.8,aus));
 const filter=c.createBiquadFilter();filter.type='lowpass';filter.frequency.value=16000;filter.Q.value=.3;
 const musik=G(1,filter),pegel=G(0,aus),raum=G(.25,hall);filter.connect(pegel);pegel.connect(raum);
 const eff=G(.8,aus);eff.connect(G(.16,hall));
 const rb=c.createBuffer(1,c.sampleRate*2,c.sampleRate);{const d=rb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 function huelle(v,t,d,g,o){const a=o.a||.004;v.setValueAtTime(0,t);v.linearRampToValueAtTime(g,t+a);if(o.halt){const e=t+Math.max(a,d);v.setValueAtTime(g,e);v.exponentialRampToValueAtTime(.0001,e+o.halt);return e+o.halt}const e=t+Math.max(d,a+.02);v.exponentialRampToValueAtTime(.0001,e);return e}
 function stimme(z,t,f,d,g,o={}){const s=c.createOscillator(),v=c.createGain();s.type=o.w||'sine';s.frequency.setValueAtTime(f,t);if(o.nach)s.frequency.exponentialRampToValueAtTime(o.nach,t+(o.in||d));if(o.det)s.detune.value=o.det;
  const e=huelle(v.gain,t,d,g,o);let x=v;if(o.cut){x=c.createBiquadFilter();x.type='lowpass';x.Q.value=o.q||.6;x.frequency.setValueAtTime(o.cut,t);if(o.cutNach)x.frequency.exponentialRampToValueAtTime(o.cutNach,t+d);v.connect(x)}
  s.connect(v);x.connect(z);s.start(t);s.stop(e+.03);s.onended=()=>{x.disconnect();v.disconnect()}}
 function rausch(z,t,d,g,o={}){const s=c.createBufferSource(),v=c.createGain(),x=c.createBiquadFilter();s.buffer=rb;x.type=o.typ||'bandpass';x.Q.value=o.q||.8;x.frequency.setValueAtTime(o.f||2000,t);if(o.nach)x.frequency.exponentialRampToValueAtTime(o.nach,t+d);
  const e=huelle(v.gain,t,d,g,o);s.connect(x);x.connect(v);v.connect(z);s.start(t,Math.random(),e-t+.05);s.onended=()=>{v.disconnect();x.disconnect()}}
 const I={
  flaeche(z,t,m,d,g,hell=1100){for(const x of m)for(const q of[-7,6])stimme(z,t,hz(x),d,g/m.length,{w:'triangle',det:q,a:Math.min(.7,d*.35),halt:.9,cut:hell})},
  saege(z,t,m,d,g,hell=900){for(const x of m)for(const q of[-9,8])stimme(z,t,hz(x),d,g*.6/m.length,{w:'sawtooth',det:q,a:.05,halt:.5,cut:hell})},
  bass(z,t,m,d,g){stimme(z,t,hz(m),d,g,{w:'triangle',halt:.06,cut:900});stimme(z,t,hz(m),d,g*.3,{w:'sawtooth',halt:.05,cut:650})},
  zupf(z,t,m,d,g){const f=hz(m);stimme(z,t,f,d,g,{w:'triangle',cut:f*7,cutNach:f*1.5});stimme(z,t,f*2,d*.4,g*.2)},
  celesta(z,t,m,d,g){const f=hz(m);stimme(z,t,f,d,g);stimme(z,t,f*4,d*.25,g*.22)},
  glocke(z,t,m,d,g){const f=hz(m);stimme(z,t,f,d,g);stimme(z,t,f*2.76,d*.5,g*.22);stimme(z,t,f*5.4,d*.2,g*.07)},
  marimba(z,t,m,d,g){const f=hz(m);stimme(z,t,f,d,g);stimme(z,t,f*3.93,.07,g*.35)},
  vibra(z,t,m,d,g){const f=hz(m);stimme(z,t,f,d,g);stimme(z,t,f*1.004,d,g*.5);stimme(z,t,f*4,d*.2,g*.12)},
  piano(z,t,m,d,g){for(const x of m){const f=hz(x),h=g/m.length;stimme(z,t,f,d,h,{a:.008});stimme(z,t,f*2,d*.6,h*.3);stimme(z,t,f*7,.09,h*.12)}},
  stimmeA(z,t,m,d,g){const f=hz(m);stimme(z,t,f,d*.85,g,{w:'triangle',a:.02,halt:.18});stimme(z,t,f,d*.85,g*.28,{w:'square',a:.02,halt:.14,cut:1900,det:5})},
  horn(z,t,m,d,g){const f=hz(m);stimme(z,t,f,d*.85,g*.6,{w:'sawtooth',a:.09,halt:.3,cut:950});stimme(z,t,f,d*.85,g*.7,{w:'triangle',a:.07,halt:.35})},
  bumm(z,t,g){stimme(z,t,135,.2,g,{nach:48,in:.11});stimme(z,t,320,.03,g*.25,{nach:120})},
  hat(z,t,g,d=.04){rausch(z,t,d,g,{typ:'highpass',f:7500})},
  snare(z,t,g){rausch(z,t,.13,g,{f:2100,q:.6});stimme(z,t,190,.07,g*.5,{nach:140})},
  schnips(z,t,g){rausch(z,t,.06,g,{f:2300,q:3});rausch(z,t+.012,.05,g*.7,{f:1500,q:3})},
  klank(z,t,g){for(const f of[523,787,1180])stimme(z,t,f,.13,g*.3,{w:'square',cut:2600})}};
 // ---------- Musik ----------
 // Ein Stück läuft in Takten. teile: welche Lagen je acht Takte spielen, damit es sich lange nicht wiederholt.
 // p Fläche, b Bass, a Begleitmuster, m Melodie, d Schlagzeug, l nur leises Schlagzeug
 function schritt(S,takt,i,t){const len=S.akk.length,k=takt%len,run=Math.floor(takt/len),teil=S.teile[run%S.teile.length],hat=x=>teil.includes(x),sek=60/S.bpm/S.st,A=S.a[k];
  S.los({z:musik,t:S.swing&&i%2?t+sek*S.swing:t,i,k,takt,run,sek,A,hat,takte:S.st*S.beat*sek,I,stimme,rausch});
  if(hat('m')&&S.melo){const zeile=S.m[k],n=zeile[i];if(n&&n!=='-'&&n!=='.'){let l=1;while(zeile[i+l]==='-')l++;S.sing({z:musik,t:S.swing&&i%2?t+sek*S.swing:t,m:midi(n),d:l*sek,I,run,sek})}}}
 // ---------- Geräusche: p(n) ist die n-te Stufe der Tonleiter des laufenden Stücks, darum passt jedes Geräusch zur Musik ----------
 const E={
  tipp:(t,z)=>{stimme(z,t,760,.05,.09,{nach:520});rausch(z,t,.012,.05,{f:3500})},
  wisch:(t,z)=>rausch(z,t,.16,.13,{f:600,nach:2200,q:1.2,a:.04}),
  auf:(t,z,p)=>{I.celesta(z,t,p(2),.3,.11);I.celesta(z,t+.07,p(4),.4,.11)},
  start:(t,z,p)=>[0,2,4,5].forEach((n,i)=>I.marimba(z,t+i*.075,p(n),.4,.2)),
  richtig:(t,z,p)=>{[0,2,4].forEach((n,i)=>I.marimba(z,t+i*.085,p(n),.45,.22));I.glocke(z,t+.255,p(5),1,.13)},
  gut:(t,z,p)=>{I.marimba(z,t,p(2),.3,.17);I.glocke(z,t+.08,p(4),.6,.1)},
  // Fehler klingt weich und freundlich, nicht nach Strafe
  falsch:(t,z,p)=>{I.marimba(z,t,p(-4),.3,.24);I.marimba(z,t+.15,p(-6),.42,.24)},
  halt:(t,z,p)=>{stimme(z,t,330,.15,.3,{nach:190,w:'triangle'});I.marimba(z,t+.02,p(-5),.22,.2);rausch(z,t,.05,.16,{f:900})},
  treffer:(t,z,p,n=0)=>{I.glocke(z,t,p(n),.7,.17);rausch(z,t,.015,.06,{f:4000})},
  proton:(t,z,p)=>{I.marimba(z,t,p(3),.35,.26);stimme(z,t,hz(p(3))*2,.14,.05,{w:'triangle'})},
  neutron:(t,z,p)=>{I.marimba(z,t,p(0),.35,.28);stimme(z,t,150,.09,.14,{nach:95})},
  elektron:(t,z,p)=>{I.celesta(z,t,p(7),.4,.16);stimme(z,t,hz(p(7))*1.5,.1,.03)},
  minus:(t,z,p)=>{I.marimba(z,t,p(4),.2,.18);I.marimba(z,t+.07,p(1),.3,.18)},
  ziel:(t,z,p)=>{[[0,2,4],[2,4,5],[4,5,7]].forEach((a,i)=>a.forEach(n=>I.stimmeA(z,t+[0,.16,.32][i],p(n),i===2?.55:.12,.075)));for(let i=0;i<6;i++)I.celesta(z,t+.4+i*.06,p(5+i),.5,.07);rausch(z,t+.3,.5,.05,{typ:'highpass',f:6000})},
  jubel:(t,z,p)=>{for(let i=0;i<8;i++)I.celesta(z,t+i*.055+Math.random()*.03,p(4+Math.floor(Math.random()*7)),.45,.075)},
  truhe:(t,z,p)=>{rausch(z,t,.22,.1,{f:420,nach:900,q:4,a:.08});for(let i=0;i<11;i++)I.zupf(z,t+.18+i*.045,p(i-3),.6,.11);[4,7,9].forEach(n=>I.glocke(z,t+.72,p(n),1.7,.1))},
  stein:(t,z,p,n=0)=>I.glocke(z,t,p(5+n%6),1.1,.13),
  schuss:(t,z)=>{stimme(z,t,420,.13,.14,{nach:1350,w:'triangle'});rausch(z,t,.09,.07,{f:1200,nach:4200})},
  strahl:(t,z)=>{stimme(z,t,1450,.17,.09,{nach:380,w:'sawtooth',cut:2600});rausch(z,t,.12,.05,{f:3500})},
  // Je stärker abgelenkt, desto höher; Rückpraller springen zurück
  ablenkung:(t,z,p,w=0)=>{if(w>90){stimme(z,t,900,.13,.16,{nach:420,w:'triangle'});stimme(z,t+.13,420,.22,.16,{nach:1150,w:'triangle'})}else I.marimba(z,t,p(Math.min(8,Math.round(w/8))),.4,.2)},
  marke:(t,z,p)=>{I.celesta(z,t,p(5),.16,.12);I.celesta(z,t+.09,p(5),.25,.1)},
  schale:(t,z,p)=>{stimme(z,t,180,.55,.1,{nach:720,w:'triangle',a:.15});for(let i=0;i<5;i++)I.glocke(z,t+.1+i*.07,p(i),.8,.09)},
  zeitlupe:(t,z)=>stimme(z,t,880,.8,.11,{nach:165,w:'triangle',a:.03}),
  turbo:(t,z)=>{rausch(z,t,1.1,.2,{f:380,nach:3600,q:.9,a:.12});stimme(z,t,110,.8,.12,{nach:330,w:'sawtooth',cut:900,a:.08})},
  flug:(t,z)=>{rausch(z,t,1.3,.24,{typ:'lowpass',f:500,nach:2600,a:.1});stimme(z,t,90,1,.1,{nach:260,w:'triangle',a:.1})},
  karte:(t,z,p)=>{rausch(z,t,.05,.14,{f:2600,q:1.5});I.marimba(z,t+.03,p(1),.12,.09)},
  paar:(t,z,p)=>{I.glocke(z,t,p(2),.8,.14);I.glocke(z,t+.12,p(7),1,.14)},
  legen:(t,z,p)=>{stimme(z,t,180,.1,.24,{nach:90});I.klank(z,t+.01,.05);I.marimba(z,t+.02,p(1),.2,.1)},
  klick:(t,z)=>rausch(z,t,.012,.12,{f:2600+Math.random()*900,q:2}),
  hebel:(t,z,p,n=0)=>{rausch(z,t,.02,.1,{f:1700,q:2});I.zupf(z,t,p(n),.22,.15)},
  bereit:(t,z,p)=>{I.zupf(z,t,p(2),.3,.16);I.zupf(z,t+.1,p(5),.4,.16)},
  zuend:(t,z,p)=>{stimme(z,t,95,.55,.17,{nach:520,w:'sawtooth',cut:1500,a:.25});stimme(z,t+.52,150,.5,.42,{nach:42});rausch(z,t+.52,.8,.24,{typ:'lowpass',f:3800,nach:280});[0,2,4,7].forEach(n=>I.glocke(z,t+.62,p(n),1.5,.09))},
  // Alarm weckt auf, erschreckt aber nicht
  alarm:(t,z)=>[0,.3].forEach(q=>{stimme(z,t+q,587,.13,.13,{w:'triangle'});stimme(z,t+q+.14,440,.13,.13,{w:'triangle'})}),
  gong:(t,z)=>{[196,293,417,560].forEach((f,i)=>stimme(z,t,f,2.4-i*.4,.17/(i+1),{a:.006}));rausch(z,t,.05,.08,{typ:'lowpass',f:1200})},
  da:(t,z,p)=>I.zupf(z,t,p(3+Math.floor(Math.random()*5)),.35,.17),
  blubb:(t,z)=>[0,.09,.15].forEach((q,i)=>stimme(z,t+q,260+i*110,.08,.13,{nach:620+i*190})),
  flamme:(t,z)=>{rausch(z,t,.75,.24,{typ:'lowpass',f:260,nach:1700,a:.09});rausch(z,t+.25,.9,.07,{typ:'lowpass',f:900,a:.2})},
  schritte:(t,z)=>[0,.17,.34].forEach((q,i)=>rausch(z,t+q,.035,.1,{typ:'lowpass',f:i%2?700:900})),
  stempel:(t,z,p)=>{stimme(z,t,170,.09,.34,{nach:70});rausch(z,t,.05,.16,{f:1300});I.celesta(z,t+.12,p(4),.4,.1)},
  strom:(t,z)=>{for(let i=0;i<7;i++)rausch(z,t+i*.05+Math.random()*.03,.03,.09,{f:2500+Math.random()*2500,q:3});stimme(z,t,120,.45,.07,{w:'sawtooth',cut:900,nach:240})},
  ende:(t,z,p)=>{[0,2,4,5,7].forEach((n,i)=>I.stimmeA(z,t+i*.11,p(n),i===4?.7:.1,.1));[0,4,7].forEach(n=>I.glocke(z,t+.46,p(n),1.8,.1))}};
 // Nachgemessen über 280 Hz, weil iPad-Lautsprecher kaum Bass haben: Ereignisse liegen über der Musik, häufige Tippgeräusche darunter
 const MEHR={tipp:2,wisch:2.4,schuss:3.2,strahl:3.2,karte:2.4,legen:1.9,klick:4,hebel:2.4,flug:2.2,turbo:1.8,flamme:3,halt:1.5,schritte:4,strom:3,falsch:1.4,da:1.7,blubb:1.5,elektron:1.4,ablenkung:1.4,gut:1.25,marke:1.3,ziel:.85,ende:.85},wege={};
 const spiele=(name,t,p,wert)=>E[name]?.(t,wege[name]||=G(MEHR[name]||1,eff),p,wert);
 return{c,musik,pegel,filter,raum,spiele,schritt}}

// ---------- Die Stücke. Jedes Spiel hat Tempo, Takt, Tonart und Instrumente für sich ----------
const z8=t=>t.trim().split(/\s+/);
const STUECK={
 // Schnelle Fahrt mit Neonlicht
 Elementrennen:{bpm:118,beat:4,st:4,ton:57,moll:1,hall:.16,laut:.68,akk:['Am','F','C','G','Am','F','Dm','G'],teile:['bdp','bdpa','bdpm','bdpam','bpa','bdpam'],
  melo:['e5 - - - - - c5 - d5 - e5 - a4 - - -','c5 - - - a4 - c5 - f5 - - - e5 - d5 -','e5 - - - g5 - e5 - c5 - - - d5 - e5 -','d5 - - - - - b4 - g4 - - - . . . .','e5 - - - - - c5 - d5 - e5 - a5 - - -','g5 - f5 - e5 - c5 - a4 - - - c5 - - -','d5 - - - f5 - e5 - d5 - - - c5 - b4 -','b4 - - - d5 - - - g4 - - - . . . .'],
  sing:({z,t,m,d,I})=>I.stimmeA(z,t,m,d,.13),
  los:({z,t,i,sek,A,hat,I,takte})=>{if(hat('p')&&!i)I.saege(z,t,A.n,takte*.92,.26,850);if(hat('b')&&i%2===0)I.bass(z,t,A.g-12+(i%8===6?12:0),sek*1.4,.2);
   if(hat('d')){if(i%4===0)I.bumm(z,t,.34);if(i%4===2)I.hat(z,t,.05);if(i%8===4)I.snare(z,t,.1)}
   if(hat('a')&&i%2===0)I.zupf(z,t,A.n[[0,1,2,1,2,0,1,2][i/2]]+12,.2,.15)}},
 // Karussell im Dreivierteltakt
 Schalendreher:{bpm:126,beat:3,st:2,ton:53,hall:.38,laut:.85,akk:['F','Dm','Bb','C','F','Am','Bb','C7'],teile:['pa','pba','pbam','pbaml','pa','pbaml'],
  melo:['c5 - - - a4 -','d5 - - - f5 -','f5 - d5 - bb4 -','g4 - - - c5 -','a5 - - - f5 -','e5 - - - c5 -','d5 - f5 - d5 -','c5 - - - . .'],
  sing:({z,t,m,d,I})=>I.vibra(z,t,m,Math.max(.9,d*1.6),.15),
  los:({z,t,i,A,hat,I,takte})=>{if(hat('p')&&!i)I.flaeche(z,t,A.n,takte,.24);if(hat('b')&&!i)I.zupf(z,t,A.g-12,.8,.26);if(hat('l')&&(i===2||i===4))I.hat(z,t,.028,.05);
   if(hat('a'))I.celesta(z,t,A.n[[0,1,2,2,1,0][i]%A.n.length]+12+(i===3?12:0),.5,.075)}},
 // Stille Suche mit Sonar, viel Luft zum Nachdenken
 Kernradar:{bpm:72,beat:4,st:2,ton:50,moll:1,hall:.6,laut:.85,akk:['Dm9','Dm9','G','G','Bb','C','Dm9','Dm9'],teile:['p','pb','pba','pa','pb'],
  los:({z,t,i,k,A,hat,I,stimme,takte})=>{if(hat('p')&&!i)I.flaeche(z,t,A.n.map(x=>x-(x>60?12:0)),takte,.32,700);if(!i&&k%2===0){stimme(z,t,hz(86),1.5,.045);stimme(z,t+.42,hz(86),1.2,.018)}
   if(hat('b')&&(i===0||i===3))I.zupf(z,t,A.g-12,.7,.22);if(hat('a')&&Math.random()<.22)I.celesta(z,t,A.n[Math.floor(Math.random()*A.n.length)]+24,.9,.075)}},
 // Werkstatt mit Marimba und klingendem Metall
 Atomwerft:{bpm:104,beat:4,st:4,ton:55,hall:.16,laut:.8,akk:['G','F','C','G','G','F','C','D'],teile:['ba','bad','badp','badpm','bd','badm'],
  melo:['d5 - - - - - b4 - g4 - - - - - - -','c5 - - - - - a4 - f4 - - - a4 - - -','g4 - - - c5 - - - e5 - - - - - - -','d5 - - - b4 - - - . . . . . . . .','g5 - - - - - d5 - b4 - - - d5 - - -','c5 - - - f5 - - - a4 - - - c5 - - -','e5 - - - - - c5 - g4 - - - e5 - - -','d5 - - - - - f#5 - a5 - - - . . . .'],
  sing:({z,t,m,d,I})=>I.vibra(z,t,m,Math.max(.7,d*1.3),.12),
  los:({z,t,i,sek,A,hat,I,rausch,takte})=>{if(hat('p')&&!i)I.flaeche(z,t,A.n,takte,.16);if(hat('b')&&[0,3,8,11,14].includes(i))I.bass(z,t,A.g-12+(i===14?7:0),sek*1.5,.21);
   if(hat('a')){const x=[0,,,1,,,2,,1,,,0,,,3,][i];if(x!==undefined)I.marimba(z,t,(A.n[x]??A.g+12)+12,.32,.23)}
   if(hat('d')){if(i===0||i===8||i===10)I.bumm(z,t,.26);if(i===4||i===12)I.klank(z,t,.1);if(i%2===0)rausch(z,t,.03,i%4?.03:.018,{typ:'highpass',f:6000})}}},
 // Nachts im Museum: gezupfte Saiten und Celesta
 Modellstudio:{bpm:88,beat:4,st:2,ton:48,hall:.42,laut:.9,akk:['C','G','Am','Em','F','C','F','G'],teile:['pb','pba','pbam','pam','pba'],
  melo:['e5 - - d5 c5 - - -','d5 - - c5 b4 - - -','c5 - - b4 a4 - c5 -','b4 - - - g4 - - -','a4 - c5 - f5 - e5 d5','e5 - - - c5 - - -','d5 - c5 - a4 - f4 -','g4 - - - . . . .'],
  sing:({z,t,m,d,I})=>I.celesta(z,t,m,Math.max(.8,d*1.5),.14),
  los:({z,t,i,A,hat,I,takte})=>{if(hat('p')&&!i)I.flaeche(z,t,A.n,takte,.22,900);if(hat('b')&&i%2===0)I.zupf(z,t,A.g-12+[0,7,12,7][i/2],.4,.2);if(hat('a')&&i%2)I.zupf(z,t,A.n[(i>>1)%A.n.length]+12,.3,.12)}},
 // Weite des Alls, die Crew arbeitet auf die Zündung hin
 Sternenschmiede:{bpm:92,beat:4,st:4,ton:52,moll:1,hall:.45,laut:.72,akk:['Em','C','G','D','Em','C','Am','D'],teile:['pb','pba','pbad','pbadm','pa','pbadm'],
  melo:['b4 - - - - - - - e5 - - - - - - -','g5 - - - - - - - e5 - - - - - - -','d5 - - - - - - - b4 - - - - - - -','a4 - - - - - - - - - - - . . . .','b4 - - - - - - - e5 - - - f#5 - - -','g5 - - - - - - - c5 - - - - - - -','e5 - - - d5 - - - c5 - - - - - - -','a4 - - - - - - - d5 - - - . . . .'],
  sing:({z,t,m,d,I})=>I.horn(z,t,m,d,.12),
  los:({z,t,i,sek,A,hat,I,takte})=>{if(hat('p')&&!i)I.flaeche(z,t,A.n,takte,.3,1000);if(hat('b')&&i%2===0)I.bass(z,t,A.g-12,sek*.9,i%8?.1:.17);if(hat('d')){if(i===0||i===3||i===8)I.bumm(z,t,.28);if(i===12)I.snare(z,t,.06)}
   if(hat('a')&&i%2===0)I.celesta(z,t,A.n[[0,2,1,2,0,1,2,1][i/2]]+(i<8?12:24),.35,.09)}},
 // Detektiv auf leisen Sohlen: laufender Bass, Schnipsen, Vibrafon
 Periodensystem:{bpm:104,beat:4,st:2,swing:.33,ton:48,moll:1,hall:.24,laut:.85,akk:['Cm7','Cm7','Fm7','Cm7','Ab7','G7','Cm7','G7'],teile:['bd','bda','bdam','bdm','ba'],
  lauf:['c3 eb3 g3 a3','bb3 a3 g3 eb3','f3 ab3 c4 b3','c4 bb3 g3 eb3','ab3 c4 bb3 ab3','g3 f3 d3 b2','c3 g3 eb3 c3','g3 f3 eb3 d3'],
  melo:['. . g4 ab4 g4 - eb4 -','. . . g4 bb4 - g4 -','. . c5 - ab4 bb4 ab4 -','g4 - - - . . . .','. . c5 bb4 ab4 - eb4 -','. . b4 - d5 - b4 -','c5 - g4 - eb4 - - -','. . . . . . . .'],
  sing:({z,t,m,d,I})=>I.vibra(z,t,m,Math.max(.6,d*1.2),.15),
  los:({z,t,i,k,A,hat,I,rausch})=>{if(hat('b')&&i%2===0)I.bass(z,t,midi(z8(STUECK.Periodensystem.lauf[k])[i/2]),.28,.24);if(hat('d')){if(i===2||i===6)I.schnips(z,t,.16);rausch(z,t,.05,i%2?.018:.03,{typ:'highpass',f:5200})}
   if(hat('a')&&(i===3||(i===6&&k%2)))I.vibra(z,t,A.n[1]+12,.5,.06),I.vibra(z,t,A.n[3]+12,.5,.06)}},
 // Funkelnde Höhle
 Schatzkammer:{bpm:76,beat:4,st:4,ton:50,hall:.6,laut:.95,akk:['D','Bm','G','A','D','F#m','G','A'],teile:['pa','pam','pa','pbm'],
  melo:['f#5 - - - - - - - a5 - - - - - - -','f#5 - - - - - - - d5 - - - - - - -','b4 - - - - - - - d5 - - - g5 - - -','e5 - - - - - - - - - - - . . . .','d5 - - - - - - - f#5 - - - - - - -','e5 - - - - - - - c#5 - - - - - - -','d5 - - - - - - - b4 - - - - - - -','c#5 - - - - - - - . . . . . . . .'],
  sing:({z,t,m,d,I})=>I.glocke(z,t,m,Math.max(1.3,d),.1),
  los:({z,t,i,A,hat,I,takte})=>{if(hat('p')&&!i)I.flaeche(z,t,A.n,takte,.24);if(hat('b')&&(i===0||i===8))I.zupf(z,t,A.g-12,.9,.18);if(hat('a')&&i<8)I.zupf(z,t,A.n[i%3]+12*Math.floor(i/3),.8,.085-.004*i)}},
 // Neugieriges Tüfteln mit Blubbern
 Labor:{bpm:108,beat:4,st:2,ton:48,hall:.2,laut:1.75,akk:['C','D','Am','G','C','D','F','G'],teile:['ba','bam','bald','baldm','bl'],
  melo:['c5 . e5 . g5 . f#5 e5','f#5 . a5 . f#5 . d5 .','e5 . c5 . a4 . b4 c5','d5 . b4 . g4 . . .','g5 . e5 . c5 . e5 g5','a5 . f#5 . d5 . f#5 .','f5 . a4 . c5 . f5 e5','d5 . g4 . . . . .'],
  sing:({z,t,m,I})=>I.zupf(z,t,m,.3,.16),
  los:({z,t,i,A,hat,I,stimme})=>{if(hat('b')&&(i===0||i===3||i===6))I.zupf(z,t,A.g-12+(i===3?7:0),.4,.34);if(hat('a')&&(i===2||i===5||i===7))for(const x of A.n)I.zupf(z,t,x+12,.2,.12);
   if(hat('d')&&(i===2||i===6))I.schnips(z,t,.08);if(hat('l')&&Math.random()<.16){const f=280+Math.random()*320;stimme(z,t,f,.08,.09,{nach:f*2.3})}}},
 // Entspannter Warteraum
 Lobby:{bpm:86,beat:4,st:4,swing:.12,ton:48,hall:.22,laut:1.15,akk:['Fmaj7','Em7','Dm7','Cmaj7','Fmaj7','Em7','Am7','G7'],teile:['p','pd','pbd','pbdm','pbm'],
  melo:['e5 - - - c5 - - - a4 - - - - - - -','b4 - - - g4 - - - - - - - . . . .','a4 - - - c5 - - - f5 - - - e5 - - -','g4 - - - - - - - . . . . . . . .','a5 - - - g5 - - - e5 - - - - - - -','d5 - - - b4 - - - - - - - . . . .','c5 - - - e5 - - - a4 - - - - - - -','b4 - - - d5 - - - . . . . . . . .'],
  sing:({z,t,m,d,I})=>I.vibra(z,t,m,Math.max(.9,d),.11),
  los:({z,t,i,sek,A,hat,I})=>{if(i===0||i===10)I.piano(z,t,A.n.map(x=>x+(x<55?12:0)),i?sek*5:sek*9,.6);if(hat('b')&&(i===0||i===7))I.bass(z,t,A.g-12,sek*4,.18);
   if(hat('d')){if(i===0||i===7||i===8)I.bumm(z,t,i===7?.13:.24);if(i===4||i===12)I.snare(z,t,.05);if(i%2===0)I.hat(z,t,i%4?.022:.012)}}}};
for(const S of Object.values(STUECK)){S.a=S.akk.map(akkord);S.m=S.melo?.map(z8)}
const LEITER=[[0,2,4,7,9],[0,3,5,7,10]];
const stufeVon=S=>n=>{const l=LEITER[S.moll?1:0],o=Math.floor(n/5);return (S.ton%12)+72+12*o+l[n-o*5]-((S.ton%12)>7?12:0)};

// ---------- Betrieb ----------
// 2 = Musik und Geräusche, 1 = nur Geräusche, 0 = aus. grenze setzt in der Plattform die Lehrkraft.
// Seiten mit TON_FLUECHTIG (Plattform, Labor) merken sich die Wahl nur, solange sie offen sind.
const fluechtig=!!globalThis.TON_FLUECHTIG||globalThis.parent!==globalThis.window;let stufe=2,grenze=2,sperre='Deine Lehrkraft hat den Ton ausgeschaltet.',beiWahl=null,k=null,w=null,S=null,takt=0,i=0,naechster=0,uhr=0,leise=false,schreiben=false,zaehl=0;const zuletzt={};
if(!fluechtig)try{const v=localStorage.getItem('pug-arcade.ton');if(v==='0'||v==='1'||v==='2')stufe=+v}catch{}
const jetzt=()=>Math.min(stufe,grenze),knoepfe=new Set();
const TEXT=['Ton ist aus','Nur Geräusche','Musik und Geräusche'];
const BILD_TON=['<path d="M16.5 9.5l5 5m0-5l-5 5"/>','<path d="M16.5 9a4.5 4.5 0 0 1 0 6"/>','<path d="M16.5 9a4.5 4.5 0 0 1 0 6M19.2 6.4a8 8 0 0 1 0 11.2"/>'];
function malen(){for(const b of knoepfe){b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path class="box" d="M3.5 9.5v5h3.7l4.8 4V5.5l-4.8 4z"/>${BILD_TON[jetzt()]}</svg>`;b.dataset.stufe=jetzt();b.setAttribute('aria-label','Ton: '+TEXT[jetzt()]+'. Tippen zum Ändern.');b.title=TEXT[jetzt()]}}
function sagen(t){document.querySelector('.tonhinweis')?.remove();const d=document.createElement('p');d.className='tonhinweis';d.setAttribute('role','status');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),1700)}
function wecken(){if(!jetzt()||document.hidden)return;if(!k){const A=globalThis.AudioContext||globalThis.webkitAudioContext;if(!A)return;
  // Stummschalter des iPads achten und andere Töne nicht unterbrechen
  try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch{}
  try{k=new A({latencyHint:'interactive'});w=werk(k)}catch{k=null;return}pegeln()}
 if(k.state!=='running'){geweckt=performance.now();k.resume?.().catch(()=>{})}if(!uhr)uhr=setInterval(ticken,120)}
function pegeln(sofort){if(!k)return;const an=jetzt()===2&&S&&!schreiben,t=k.currentTime,z=an?S.laut*.5*(leise?.38:1):0;w.pegel.gain.cancelScheduledValues(t);w.pegel.gain.setTargetAtTime(z,t,sofort||schreiben?.02:.35);w.filter.frequency.setTargetAtTime(leise?750:16000,t,.3);if(S)w.raum.gain.setTargetAtTime(S.hall,t,.2)}
// Beim Lesen und Nachdenken tritt die Musik zurück
const LESEN='.quiz,.popup,dialog[open],[data-leise],details.ps[open],details.lab-hilfe[open]';
// Freitext braucht Ruhe. Die Wirkung von Geräuschen bleibt unabhängig von der Musik.
function fokus(){
 const aktiv=document.activeElement;
 const ruhig=!!aktiv?.matches('textarea,[contenteditable="true"],input:not([type]),input[type=text],input[type=search]');
 const lesen=[...document.querySelectorAll(LESEN)].some(e=>e.getClientRects().length>0);
 if(ruhig!==schreiben||lesen!==leise){schreiben=ruhig;leise=lesen;pegeln()}
}
function ticken(){if(!k||k.state!=='running')return;if(++zaehl%3===0)fokus()
 if(!S||jetzt()<2||schreiben)return;if(naechster<k.currentTime-.3)naechster=k.currentTime+.08;
 while(naechster<k.currentTime+.35){w.schritt(S,takt,i,naechster);naechster+=60/S.bpm/S.st;if(++i>=S.st*S.beat){i=0;takt++}}}
function musik(name){const n=STUECK[name]||null;if(n===S)return;S=n;takt=i=0;naechster=0;if(k){wecken();pegeln()}}
// Allgemeine Geräusche schweigen, wenn im selben Augenblick schon ein eigenes Geräusch des Spiels erklingt
const NACHRANG=['tipp','auf','gut','halt','jubel'];let geweckt=0,letzter=-1;
function eff(name,wert){if(!jetzt()||!k||document.hidden||(k.state!=='running'&&performance.now()-geweckt>400))return;const t=k.currentTime;if(t-(zuletzt[name]??-1)<.045||NACHRANG.includes(name)&&t-letzter<.09)return;zuletzt[name]=t;if(name!=='tipp'&&name!=='wisch'&&name!=='klick')letzter=t;laut++;w.spiele(name,t+.005,stufeVon(S||STUECK.Lobby),wert)}
let laut=0;
function setze(n){if(![0,1,2].includes(n))return;const vor=jetzt();stufe=n;if(!fluechtig)try{localStorage.setItem('pug-arcade.ton',String(n))}catch{}if(vor!==jetzt())anwenden()}
function anwenden(){
 malen();
 if(!jetzt()){if(k){pegeln(true);k.suspend?.().catch(()=>{})}clearInterval(uhr);uhr=0;return}
 // Ein Empfang vom Elternfenster allein startet noch keine Wiedergabe.
 if(k)wecken();
 if(naechster&&k)naechster=0;pegeln(true)
}
// Ein Tipp auf den Knopf wechselt: Musik und Geräusche, nur Geräusche, aus
function knopf(){const b=document.createElement('button');b.type='button';b.className='tonknopf';b.addEventListener('click',e=>{e.stopPropagation();if(!grenze){sagen(sperre);return}const n=jetzt()?jetzt()-1:grenze;setze(n);wecken();beiWahl?.(n);sagen(TEXT[jetzt()]);eff('gut')});knoepfe.add(b);malen();return b}
function begrenzen(n,text){if(text)sperre=text;const v=Math.max(0,Math.min(2,Math.floor(+n)||0));if(v===grenze)return;grenze=v;anwenden()}
if(typeof document!=='undefined'){
 document.addEventListener('focusin',fokus);
 document.addEventListener('focusout',()=>queueMicrotask(fokus));
 for(const e of['pointerdown','pointerup','touchend','click','keydown'])document.addEventListener(e,wecken,{capture:true,passive:true});
 // Knöpfe ohne eigenes Geräusch klicken leise
 document.addEventListener('click',e=>{if(!e.target.closest?.('button,summary,select'))return;const vorher=laut;setTimeout(()=>{if(laut===vorher)eff('tipp')},25)},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){clearInterval(uhr);uhr=0;k?.suspend?.().catch(()=>{})}else if(k){fokus();wecken()}})}
return{set beiWahl(f){beiWahl=f},musik,eff,knopf,begrenzen,setze,wecken,STUECK,
 get musikmodus(){return jetzt()!==2||!S||schreiben?'still':leise?'leise':'normal'},get stufe(){return jetzt()},get stueck(){return S&&Object.keys(STUECK).find(x=>STUECK[x]===S)},get gespielt(){return laut},get zustand(){return k?.state||'noch keiner'},
 // Zum Messen und für die Klangprobe: Stück oder Geräusch ohne Lautsprecher berechnen
 async rechnen(name,sek,geraeusch,wert,ab=0){const c=new OfflineAudioContext(2,Math.ceil(44100*sek),44100),x=werk(c),St=STUECK[name];x.raum.gain.value=St.hall;x.pegel.gain.value=geraeusch?0:St.laut*.5;
  if(geraeusch)x.spiele(geraeusch,.02,stufeVon(St),wert);else{// Wie im Spiel nur kurz vorausplanen, sonst rechnen tausende wartende Klänge mit
   let t=.05,a=ab,j=0;const plane=bis=>{for(;t<bis;t+=60/St.bpm/St.st){x.schritt(St,a,j,t);if(++j>=St.st*St.beat){j=0;a++}}};plane(1);
   for(let q=.5;q<sek;q+=.5)c.suspend(q).then(()=>{plane(Math.min(sek,q+1));c.resume()})}
  return c.startRendering()}}})();
// TON-ENDE
