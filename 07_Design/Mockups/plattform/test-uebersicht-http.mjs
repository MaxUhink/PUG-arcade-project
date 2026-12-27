// R-37: HTTP-Auslieferung ohne Browser. Prüft keine Benutzerinteraktion.
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Script} from 'node:vm';
const port=18771, url='http://127.0.0.1:'+port;
const server=spawn(process.execPath,['server.mjs'],{env:{...process.env,PORT:String(port),LEHRKRAFT_PASSWORT:'lokaler-test'},stdio:'ignore'});
try {
  for(let i=0;i<80;i++){
    try { if((await fetch(url+'/healthz')).ok)break; }catch{}
    if(i===79)throw Error('Testserver nicht erreichbar');
    await new Promise(r=>setTimeout(r,100));
  }
  for(const name of ['/','/lehrkraft','/demo','/solo','/uebersicht.js','/stil.css','/glanz.css','/plattform.css','/logo.svg','/kreis.svg','/schriften/bitter-700.woff2','/schriften/atkinson-400.woff2','/schriften/atkinson-700.woff2']){
    const r=await fetch(url+name);assert.equal(r.status,200,name);
    assert((await r.arrayBuffer()).byteLength>0,name);
  }
  const u=await (await fetch(url+'/uebersicht.js')).text();new Script(u);
  const names=[...u.matchAll(/^  \['([^']+)',/gm)].map(x=>x[1]);assert.equal(names.length,9);
  const speicher=readFileSync('public/spiel-speicher.js','utf8');
  for(const name of names){
    const res=await fetch(url+'/spiele/'+name+'.html');assert.equal(res.status,200,name);
    const d=await res.text();
    assert(d.includes('<script>'+speicher+'</script>'),name+' Speicher-Adapter');
    assert.equal(d,(await (await fetch(url+'/spiele/'+name+'.html?solo=1')).text()),name+' identische Auslieferung');
    for(const s of d.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(s[1]);
  }
  console.log('HTTP-Auslieferungstest bestanden (9 Spiele, Übersicht, Branding, Schriften, Adapter und JS-Syntax).');
}finally{server.kill();}
