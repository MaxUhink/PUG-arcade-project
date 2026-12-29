// R-37: HTTP-Auslieferung ohne Browser. Prüft keine Benutzerinteraktion.
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Script} from 'node:vm';
const port=18771, url='http://127.0.0.1:'+port;
const server=spawn(process.execPath,[fileURLToPath(new URL('./server.mjs',import.meta.url))],{env:{...process.env,PORT:String(port),LEHRKRAFT_PASSWORT:'lokaler-test'},stdio:'ignore'});
try {
  for(let i=0;i<80;i++){
    try { if((await fetch(url+'/healthz')).ok)break; }catch{}
    if(i===79)throw Error('Testserver nicht erreichbar');
    await new Promise(r=>setTimeout(r,100));
  }
  for(const name of ['/','/lehrkraft','/demo','/solo','/uebersicht.js','/lernweg.js','/geraet.js','/stil.css','/glanz.css','/plattform.css','/logo.svg','/kreis.svg','/schriften/bitter-700.woff2','/schriften/atkinson-400.woff2','/schriften/atkinson-700.woff2']){
    const r=await fetch(url+name);assert.equal(r.status,200,name);
    assert((await r.arrayBuffer()).byteLength>0,name);
  }
  for(const pfad of ['/','/tafel','/lehrkraft','/lernpass','/solo','/demo','/impressum','/datenschutz','/ueber']){
    const res=await fetch(url+pfad);
    assert.equal(res.headers.get('x-frame-options'),'DENY');
    assert.match(res.headers.get('content-security-policy'),/frame-ancestors 'none'/);
    if(['/', '/tafel', '/lehrkraft'].includes(pfad)){
      const html=await res.text();
      assert(!html.includes("script-src 'self' 'unsafe-inline'"));assert(!html.includes('<script>'));
    }
  }
  const impressum=await (await fetch(url+'/impressum')).text();
  for(const teil of ['Anbieter und Autor','Maximilian Uhink','Falkenstraße 8','40789 Monheim am Rhein','href="/datenschutz"','mailto:max.uhink@peter-ustinov-gesamtschule-monheim.de','Stand 2026'])assert(impressum.includes(teil),teil);
  for(const seite of ['/','/tafel','/lehrkraft','/lernpass','/solo','/demo'])assert((await (await fetch(url+seite)).text()).includes('href="/impressum"'),seite);
  const datenschutz=await (await fetch(url+'/datenschutz')).text();
  for(const teil of ['Maximilian Uhink','Falkenstraße 8','Render Services','poststelle@ldi.nrw.de','href="/impressum"'])assert(datenschutz.includes(teil),teil);
  for(const seite of ['/','/tafel','/lehrkraft','/lernpass','/solo','/demo'])assert((await (await fetch(url+seite)).text()).includes('href="/datenschutz"'),seite);
  for(const seite of ['/','/tafel','/lehrkraft','/lernpass','/solo','/demo'])assert((await (await fetch(url+seite)).text()).includes('href="/ueber"'),seite);
  const ueber=await (await fetch(url+'/ueber')).text();for(const teil of ['Prototyp','Wikimedia Commons','SIL Open Font License','three.js','mailto:'])assert(ueber.includes(teil),teil);
  assert((await (await fetch(url+'/lehrkraft')).text()).includes('So läuft eine Stunde'));
  for(const datei of ['eintritt.js','lehrkraft.js','fluechtig.js']){
    const res=await fetch(url+'/'+datei);assert.equal(res.status,200);new Script(await res.text());
  }
  const u=await (await fetch(url+'/uebersicht.js')).text();new Script(u);
  const names=[...u.matchAll(/^  \['([^']+)',/gm)].map(x=>x[1]);assert.equal(names.length,9);
  const speicher=readFileSync(new URL('./public/spiel-speicher.js',import.meta.url),'utf8');
  for(const name of names){
    const res=await fetch(url+'/spiele/'+name+'.html');assert.equal(res.status,200,name);
    assert.match(res.headers.get('content-security-policy'),/frame-ancestors 'self'/);
    assert.equal(res.headers.get('x-frame-options'),'SAMEORIGIN');
    const d=await res.text();
    assert(d.includes('<script>'+speicher+'</script>'),name+' Speicher-Adapter');
    assert.equal(d,(await (await fetch(url+'/spiele/'+name+'.html?solo=1')).text()),name+' identische Auslieferung');
    for(const s of d.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(s[1]);
  }
  console.log('HTTP-Auslieferungstest bestanden (9 Spiele, Übersicht, Branding, Schriften, Adapter und JS-Syntax).');
}finally{server.kill();}
