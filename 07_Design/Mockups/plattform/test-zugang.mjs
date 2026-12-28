// Konfiguration, begrenzte Fehlversuche und getrennte lokale Speicherbereiche.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {konfiguration, zugelassen, fehlversuche} from './zugang.mjs';
const basis = {LEHRKRAFT_PASSWORT:'nur-zum-testen', NODE_ENV:'production'};
assert.throws(()=>konfiguration({}),/LEHRKRAFT_PASSWORT/);
assert.throws(()=>konfiguration({LEHRKRAFT_PASSWORT:'kurz'}),/LEHRKRAFT_PASSWORT/);
assert.throws(()=>konfiguration(basis),/HTTPS/);
const fest='https://schule.example';
for(const url of ['http://schule.example',fest+'/weg',fest+'?test=1'])
  assert.throws(()=>konfiguration({...basis,PUG_ORIGIN:url}),/HTTPS/);
assert.equal(konfiguration({...basis,RENDER_EXTERNAL_URL:fest+'/'}).origin,fest);
assert.equal(konfiguration({...basis,RENDER_EXTERNAL_URL:fest,PUG_ORIGIN:fest+':8443'}).origin,fest+':8443');
assert(zugelassen(fest,fest,3000));
for(const origin of [undefined,'null','http://schule.example',fest+':8443','http://localhost:3000'])
  assert(!zugelassen(origin,fest,3000));
assert(zugelassen('http://127.0.0.1:3000',null,3000));
assert(!zugelassen('http://127.0.0.1:8080',null,3000));
const gruppe=fehlversuche(2,30), andere=fehlversuche(2,30);
gruppe.zaehle(0);gruppe.zaehle(12);gruppe.zaehle(18);
assert(gruppe.voll(29));assert(!andere.voll(29));assert(!gruppe.voll(30));
gruppe.zaehle(30);assert(gruppe.voll(41));assert(!gruppe.voll(42));
const behalten=['pug-lernpass.v1','pug-solo.elementrennen.zeit.profi-a','fremd'];
const alt=['elementrennen.zeit.raetsel-a','elementrennen.best.b','pug-arcade.ton','pug-arcade.schatz'];
const daten=new Set([...behalten,...alt]);
const localStorage={get length(){return daten.size},key:i=>[...daten][i],removeItem:k=>daten.delete(k)};
runInNewContext(readFileSync(new URL('./public/raumbereinigung.js',import.meta.url),'utf8'),{localStorage});
assert.deepEqual([...daten],behalten);
console.log('Konfiguration, Herkunft, Zeitfenster und lokale Speicherbereiche geprüft.');
