import assert from 'node:assert/strict';
import {Lernpass,leer,pruefen,dateiLesen,zusammen,SCHLUESSEL,ZIELE,PILOT} from './public/lernpass-kern.js';
const store=new Map(),storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
const idx=z=>ZIELE.indexOf(z),get=(p,z)=>p.stand().zustaende[idx(z)];
assert.equal(ZIELE.length,22);assert(!ZIELE.includes('18'));
let seed=13;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
for(let i=0;i<100;i++){const d=leer();d.zustaende=d.zustaende.map(()=>Math.floor(rand()*4));assert.deepEqual(dateiLesen(JSON.stringify(d)),d)}
console.log('100 JSON-Roundtrips geprüft');
for(const v of ['<script>', '{}','{"version":1,"thema":1,"zustaende":[]}', ' '.repeat(65537),JSON.stringify({...leer(),name:'Testkind'}),JSON.stringify({...leer(),version:2}),JSON.stringify({...leer(),thema:2})])assert.throws(()=>dateiLesen(v));
const bad=leer();bad.zustaende[0]=4;assert.throws(()=>dateiLesen(JSON.stringify(bad)));assert.throws(()=>pruefen(bad));
const pass=new Lernpass(storage);assert.equal(pass.aktiv,false);assert.equal(store.has(SCHLUESSEL),false);
let u=pass.uebung();const [a]=u.varianten('09');assert(PILOT['09'].a.includes(a));
assert.throws(()=>u.antwort('09',PILOT['09'].b[0],true));assert.equal(u.antwort('09',a,true),2);assert.throws(()=>u.antwort('09',a,true));assert.equal(store.has(SCHLUESSEL),false);
const [a10]=u.varianten('10');assert.equal(u.antwort('10',a10,true,2),1);assert.equal(get(pass,'10'),1);
assert(pass.einschalten());assert(store.has(SCHLUESSEL));assert.deepEqual(Object.keys(JSON.parse(store.get(SCHLUESSEL))).sort(),['thema','version','zustaende']);
const erneut=new Lernpass(storage);assert.equal(get(erneut,'09'),2);let u2=erneut.uebung();const [b]=u2.varianten('09');assert(PILOT['09'].b.includes(b));assert.notEqual(a,b);assert.equal(u2.antwort('09',b,true),3);
let u3=erneut.uebung();assert.equal(u3.antwort('09',u3.varianten('09')[0],false),2);assert.equal(get(erneut,'10'),1);
const saved=JSON.stringify(erneut.stand());assert.deepEqual(dateiLesen(saved),erneut.stand());store.set('room-other','unrelated');
assert(erneut.loeschen());assert(!store.has(SCHLUESSEL));assert.equal(store.get('room-other'),'unrelated');
assert.throws(()=>pass.einschalten()); // stale open tab cannot resurrect deleted pass
const restore=new Lernpass(storage);restore.importieren(dateiLesen(saved),'ersetzen');assert.equal(get(restore,'09'),2);assert(!store.has(SCHLUESSEL));restore.einschalten();
const c3=leer();c3.zustaende[idx('09')]=3;c3.zustaende[idx('10')]=2;
const merged=zusammen(restore.stand(),c3);assert.equal(merged.zustaende[idx('09')],2);assert.equal(merged.zustaende[idx('10')],1);
const vor=restore.stand();restore.importieren(vor,'zusammen');assert.deepEqual(restore.stand(),vor);
const disabled=new Lernpass({getItem(){throw Error()},setItem(){throw Error()},removeItem(){throw Error()}});
assert(disabled.blockiert&&!disabled.aktiv);disabled.importieren(dateiLesen(saved),'ersetzen');assert.equal(get(disabled,'09'),2);assert.equal(disabled.einschalten(),false);
let fail=new Lernpass({getItem(){return null},setItem(){throw Error()},removeItem(){}});assert.equal(fail.einschalten(),false);assert(fail.hinweis);
console.log('Statusübergänge, strikte Dateivalidierung, Speicher aus/an, Import, Löschung, Konflikt und Speicherfehler bestanden');
