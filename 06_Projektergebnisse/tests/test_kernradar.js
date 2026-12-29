// Durchlauftest Kernradar, Claude, 26.12.2026. Aufruf: node 06_Projektergebnisse/tests/test_kernradar.js alle
// Benötigt Node mit Playwright und Chromium. Optional PUG_BILDER=Ordner für Bildschirmfotos.
// „gut“ schließt aus den Bahnen, „blind“ schießt und tippt zufällig. Simulierte Spieler, keine Unterrichtsergebnisse, kein Safari-Test.
const {chromium}=require('playwright');const path=require('path');
const F='file://'+path.resolve(__dirname,'../../07_Design/Mockups/Kernradar.html'),BILDER=process.env.PUG_BILDER;
(async()=>{const b=await chromium.launch();
const run=async([w,h,wer])=>{const p=await b.newPage({viewport:{width:w,height:h},hasTouch:true});const err=[],net=[];p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&err.push(m.text()));p.on('request',r=>{if(!/^(file|data):/.test(r.url()))net.push(r.url())});
 const shot=async s=>{if(BILDER)await p.screenshot({path:`${BILDER}/${w}-${wer}-${s}.png`})};let ov=0,klein=new Set;const pr=async()=>{const r=await p.evaluate(()=>[Math.max(document.documentElement.scrollWidth-innerWidth,dlg.scrollWidth-dlg.clientWidth),[...document.querySelectorAll('button,summary')].filter(b=>b.offsetHeight&&b.offsetHeight<44).map(b=>b.textContent)]);ov=Math.max(ov,r[0]);r[1].forEach(x=>klein.add(x))};
 await p.goto(F);await shot('menu');await pr();await p.click('#b1');
 // echte Zeigereingaben
 const pos=(x,y)=>p.evaluate(([x,y])=>{const r=cv.getBoundingClientRect(),[a,b]=px(x,y);return[r.left+a,r.top+b]},[x,y]);
 const feuer=async(s,q)=>{const rest=await p.evaluate(()=>A.rest);const[a,c]=s==='l'?await pos(-.03,.5):await pos(.5,1.03);await p.mouse.move(a,c);await p.mouse.down();const[d,e]=s==='l'?await pos(-.03,q):await pos(q,1.03);await p.mouse.move(d,e,{steps:3});await p.mouse.up();if(await p.evaluate(()=>A.rest)!==rest-1)err.push('Schuss nicht ausgelöst '+s+q);await p.waitForFunction(()=>!A.flug,null,{timeout:12000})};
 const marke=async(x,y)=>{const[a,c]=await pos(x,y);await p.mouse.click(a,c)};
 let log=[],t0=Date.now();
 for(let k=0;k<200&&Date.now()-t0<110000;k++){await p.waitForTimeout(120);const m=await p.evaluate(()=>[mode,A?.art,S.i,A?.rest]);
  if(m[0]==='ende')break;await pr();
  if(m[0]==='quiz'){const c=await p.evaluate(()=>{const f=document.querySelector('#dc h2').textContent,q=POOL.find(q=>q[1]===f);return[...document.querySelectorAll('.ans button')].findIndex(b=>b.querySelector('span').textContent===q[2][q[3]])});if(c<0)throw Error('Antwort nicht gefunden');const w0=wer==='gut'?c:Math.floor(Math.random()*4);await p.locator('.ans button').nth(w0).click();if(w0!==c)await p.locator('.ans button').nth(c).click();if(k<60)await shot('quiz');await p.click('#nx');continue}
  if(m[0]==='pause'){if(await p.isVisible('#go')){await shot('level'+m[2]);await p.click('#go')}else if(await p.isVisible('#nx')){await shot('fb'+m[2]);await p.click('#nx')}else if(m[1]==='modell'&&await p.isVisible('.zu')){await shot('vorher');const o=await p.evaluate(()=>A.linien.map(b=>{const g=Math.abs(b.w);return g>90?0:g<8?1:2}));for(let v=0;v<2&&!await p.isVisible('#nx');v++){for(let l=0;l<3;l++)await p.click(`.zu button[data-p="${l}"][data-i="${wer==='gut'?o[l]:l}"]`);await p.click('#pr')}await shot('vorher2');await p.click('#nx');await p.waitForFunction(()=>A.shots.length===1&&!A.flug)}
    else if(await p.isVisible('.zu')){for(let i=0;i<3;i++){const z=wer==='gut'?await p.evaluate(i=>{const s=A.shots.filter(b=>stufe(b)===2&&b.probe<3).sort((a,b)=>Math.abs(a.w)-Math.abs(b.w));return s.findIndex(b=>b.probe===i)},i):i;await p.click(`.zu button[data-p="${i}"][data-i="${z}"]`)}await shot('zu');await p.click('#pr')}
    else if(m[1]==='finale'){await shot('finaleFrage');const bs=p.locator('.karten button');if(wer==='gut'){await bs.nth(0).click();await bs.nth(1).click()}else await bs.nth(Math.floor(Math.random()*3)).click();await p.click('#pr');await shot('finaleAntwort')}
    else{const i=wer==='gut'?await p.evaluate(()=>{const b=A.shots.find(b=>Math.abs(b.q-.5)<.09);return Math.abs(b.w)<8?1:b.p.some(q=>Math.hypot(q[0]-.5,q[1]-.5)<.3)?2:0}):Math.floor(Math.random()*3);await p.locator('.karten button').nth(i).click();await pr()}
    continue}
  if(m[0]==='finale'){await p.waitForTimeout(700);await shot('finale');await p.waitForFunction(()=>!ok.disabled,null,{timeout:30000});await shot('finale2');await p.click('#ok');continue}
  if(m[0]!=='run')continue;
  if(m[1]==='modell'&&await p.evaluate(()=>A.offen)){await shot('linien');await p.click('#ok');continue}
  if(m[1]==='modell'){if(!await p.evaluate(()=>A.vorher))for(const q of wer==='gut'?[.49]:[Math.random()])await feuer('l',q);await shot('modell'+m[2]);await p.click('#ok');continue}
  if(m[1]==='ladung'){for(let i=0;i<3;i++){await p.click(`#proben button[data-i="${i}"]`);await feuer('l',wer==='gut'?.38:Math.random())}await shot('ladung');await p.click('#ok');continue}
  // Kern: gut = Halbieren nach Richtung und dann Knick; blind = zufällig
  if(wer==='gut'){const nK=await p.evaluate(()=>A.n);
   if(nK===1){for(const s of['l','u']){let lo=0,hi=1;for(let i=0;i<2;i++){const q=(lo+hi)/2;await feuer(s,q);const wi=await p.evaluate(()=>A.shots.at(-1).w);if(s==='l'?wi<0:wi<0)lo=q;else hi=q;}}
     // Knick: Stelle größter Krümmung der am stärksten abgelenkten Bahn
     const g=await p.evaluate(()=>{const kn=s=>{const b=A.shots.filter(b=>b.seite===s).sort((a,b)=>Math.abs(b.w)-Math.abs(a.w))[0];let m=0,o=[.5,.5];for(let i=6;i<b.p.length-6;i++){const v=(a,c)=>Math.atan2(c[1]-a[1],c[0]-a[0]);let d=v(b.p[i],b.p[i+5])-v(b.p[i-5],b.p[i]);d=Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))/((b.p[i+5][2]-b.p[i-5][2])||1);if(d>m){m=d;o=b.p[i]}}return o};return[kn('l')[0],kn('u')[1]]});
     await marke(g[0],g[1]);await shot('kern'+m[2])
     for(let v=0;v<4;v++){if(!await p.evaluate(()=>mode==='run'&&!ok.disabled))break;await p.click('#ok');await p.waitForTimeout(100);if(await p.evaluate(()=>mode)==='run'){await shot('soll'+m[2]);log.push('zweiter Versuch '+m[2]);
       // beste Übereinstimmung suchen, wie jemand, der die gestrichelte Linie nutzt
       const z=await p.evaluate(()=>{let be=9e9,o;for(let x=.2;x<.8;x+=.025)for(let y=.2;y<.8;y+=.025){const ks=[{...A.kerne[0],x,y}],e=A.shots.reduce((s,b)=>s+daneben(bahn(b.seite,b.q,ks,.03),b),0);if(e<be){be=e;o=[x,y]}}return o});await marke(...z)}}}
   else{for(const q of[.3,.5,.7])await feuer('l',q);for(const q of[.3,.5,.7])await feuer('u',q);
     const suche=()=>p.evaluate(()=>{const g=[];for(let x=.24;x<.8;x+=.08)for(let y=.24;y<.8;y+=.08)g.push([x,y]);const f=(a,c)=>{const ks=[a,c].map(q=>({...A.kerne[0],x:q[0],y:q[1]}));return A.shots.reduce((s,b)=>s+Math.min(.7,daneben(bahn(b.seite,b.q,ks,.05),b)),0)};const l=[];for(const a of g)for(const c of g)if(a<c&&Math.hypot(a[0]-c[0],a[1]-c[1])>.3)l.push([f(a,c),[a,c]]);l.sort((a,b)=>a[0]-b[0]);let best=[9e9];for(let[be,o]of l.slice(0,12)){for(const s of[.04,.02,.01])for(let r=0;r<4;r++)for(let i=0;i<2;i++)for(const d of[[s,0],[-s,0],[0,s],[0,-s]]){const n=o.map(q=>[...q]);n[i][0]+=d[0];n[i][1]+=d[1];const e=f(...n);if(e<be){be=e;o=n}}if(be<best[0])best=[be,o]}return best[1]});const z=await suche();
     for(const q of z)await marke(...q);await shot('zwei');await p.click('#ok');await p.waitForTimeout(100);if(await p.evaluate(()=>mode)==='run'){log.push('zwei: nicht erkannt');await shot('zweiSoll');while(await p.evaluate(()=>mode==='run')){await p.click('#ok');await p.waitForTimeout(60)}}}
   await p.waitForTimeout(300);await shot('auf'+m[2])}
  else{await feuer(Math.random()<.5?'l':'u',Math.random());const nK=await p.evaluate(()=>A.n);let g=0;while(await p.evaluate(()=>mode==='run')&&g++<15){for(let i=0;i<nK;i++)await marke(.2+.6*Math.random(),.2+.6*Math.random());
    // Ein Tipp dicht neben einer Markierung verschiebt sie. Dann fehlt noch eine, bis der Knopf frei wird.
    for(let i=0;i<30&&await p.evaluate(()=>mode==='run'&&A.marken.length<A.n);i++)await marke(.2+.6*Math.random(),.2+.6*Math.random());await p.click('#ok');if(g<2)await shot('blind'+m[2]);await p.waitForTimeout(60)}}
 }
 await shot('ende');await pr();console.log(w,h,wer,JSON.stringify(await p.evaluate(()=>[mode,S.punkte,S.erst+'/8',S.qOk+'/'+S.qN,S.schuesse+' Schüsse',Object.keys(localStorage)])),((Date.now()-t0)/1000|0)+'s','Fehler',err,'Netz',net,'Überlauf',ov,'klein',[...klein],log);if(err.length||net.length||ov>1||await p.evaluate(()=>mode)!=='ende')throw Error('Abschluss, Darstellung, Konsole oder Netzwerk prüfen');await p.close()};
const alle=process.argv[2]==='alle'?[[768,1024,'gut'],[1024,768,'gut'],[1180,820,'gut'],[390,800,'gut'],[768,1024,'blind'],[1180,820,'blind'],[390,800,'blind']]:[[768,1024,'gut'],[1180,820,'gut'],[390,800,'blind']];
try {
 const resultate=await Promise.allSettled(alle.map(run));
 for(const [i,r] of resultate.entries())if(r.status==='rejected'){
   console.error(alle[i],'ABBRUCH',r.reason);process.exitCode=1;
 }
} finally {await b.close()}
})();
