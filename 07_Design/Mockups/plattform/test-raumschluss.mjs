// Lokaler Test mit echten WebSockets und erfundenen Testdaten, node test-raumschluss.mjs
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { randomBytes } from 'node:crypto';
import { WebSocket } from 'ws';
process.env.LEHRKRAFT_PASSWORT = randomBytes(24).toString('hex');
process.env.PORT = '0';
const { server, wss, raeume, sitzungen, grenzen, ablauf, verlasseneRaeumeLoeschen } = await import('./server.mjs');
if (!server.listening) await once(server, 'listening');
const root = 'http://localhost:' + server.address().port;
const warte = ms => new Promise(r => setTimeout(r, ms));
async function bis(f, beschreibung) {
  for (let i=0; i<400; i++) { const v=f(); if(v)return v; await warte(10); }
  throw Error(beschreibung);
}
async function klient() {
  const ws = new WebSocket(root.replace('http','ws') + '/ws', {origin:root}), post = [];
  ws.on('message', raw => post.push(JSON.parse(raw)));
  await once(ws,'open');
  return { ws, post, sag: d => ws.send(JSON.stringify(d)), async frag(d,t) {const n=post.length;ws.send(JSON.stringify(d));return bis(()=>post.slice(n).find(m=>m.t===t), t);},
    letzte: t => post.filter(m=>m.t===t).at(-1), async weg(){const p=once(ws,'close');ws.close();await p;} };
}
const anmeldung = n => ({t:'anmelden',nachname:n,passwort:process.env.LEHRKRAFT_PASSWORT});
async function leitung(n) {
  const k=await klient(), a=await k.frag(anmeldung(n),'angemeldet');
  const r=await bis(()=>k.letzte('raum'),'Raum');
  return {...k,token:a.token,code:r.code,pin:a.pin};
}
async function beitritt(code,n,kennung) {
  const k=await klient(), d={t:'beitreten',raum:code,name:n,kennung};
  await k.frag(d,'drin');return {...k,d};
}
async function tafel(lk) {
  const t=await klient(), {code}=await lk.frag({t:'tafelcode'},'tafelcode');
  const {token}=await t.frag({t:'tafel',code},'angemeldet');
  return {...t,token};
}
async function geschlossen(k,t) {
  await bis(()=>k.letzte(t),t);await bis(()=>k.ws.readyState===WebSocket.CLOSED,'Socket geschlossen');
}
try {
  // Unabhängige Sitzungen. Ein neu verbundenes Gerät verlängert die alte Frist nicht.
  const l=await leitung('TestFrist'), bild=await tafel(l), kind=await beitritt(l.code,'Test','lokal');
  const x=sitzungen.get(bild.token), gleich=await klient(), bisVorher=x.bis;
  await gleich.frag({t:'weiter',token:bild.token},'angemeldet');
  assert.equal(x.bis,bisVorher);
  await bis(()=>bild.letzte('qr')&&l.letzte('qr'),'QR für beide Ansichten');
  assert.equal(bild.letzte('qr').link,root+'/?r='+l.code);
  assert(!kind.letzte('qr'));
  const jetzt=Date.now();
  x.bis=jetzt+300000;ablauf(jetzt);ablauf(jetzt);
  await bis(()=>bild.letzte('frist'),'Hinweis vor Ablauf');
  assert.equal(bild.post.filter(m=>m.t==='frist').length,1);
  ablauf(x.bis);await Promise.all([geschlossen(bild,'abgemeldet'),geschlossen(gleich,'abgemeldet')]);
  assert(!sitzungen.has(bild.token));assert(sitzungen.has(l.token));assert(raeume.has(l.code));
  const aus=await klient();await aus.frag({t:'weiter',token:bild.token},'abgemeldet');await aus.weg();
  for(const nr of [-1,0.5,4,'0'])l.sag({t:'effekt',art:'text',nr});
  const gut=await l.frag({t:'effekt',art:'text',nr:0},'effekt');
  assert.equal(gut.text,'Nutzt die Hilfe!');
  await bis(()=>kind.letzte('effekt'),'Text beim Kind');
  assert.equal(kind.post.filter(m=>m.t==='effekt').length,1);
  sitzungen.get(l.token).bis=jetzt;
  ablauf(jetzt);await geschlossen(l,'abgemeldet');
  assert.equal(raeume.get(l.code).lehrkraefte.size,0);
  assert.equal(kind.ws.readyState,WebSocket.OPEN);
  verlasseneRaeumeLoeschen(raeume.get(l.code).seit+7200001);await geschlossen(kind,'ende');
  const a=await leitung('TestA'), b=await leitung('TestB'), t=await tafel(a);
  const a2=await klient(); const {token:a2token}=await a2.frag({...anmeldung('TestA'),pin:a.pin},'angemeldet');
  const k=await beitritt(a.code,'TestKindA','kennung-a'), off=await beitritt(a.code,'TestKindB','kennung-b');
  const fremd=await beitritt(b.code,'TestKindC','kennung-c');
  const r=raeume.get(a.code), personen=[...r.leute.values()], alterTafelcode=(await a.frag({t:'tafelcode'},'tafelcode')).code;
  await a.frag({t:'wahl',spiel:'sternenschmiede'},'raum');await a.frag({t:'start'},'raum');
  await bis(()=>r.partie,'Partie'); k.sag({t:'antwort',ok:true});await bis(()=>personen[0].fragen===1,'Quizantwort');
  // Verbindungsabbruch und echter Wiedereintritt in den noch offenen Raum.
  await off.weg();await bis(()=>!personen[1].ws,'offline');
  const wieder=await klient();await wieder.frag({...off.d,wieder:true},'drin');
  assert.equal(r.leute.size,2);await wieder.weg();await bis(()=>!personen[1].ws,'erneut offline');
  // Offene Leitung, zweite Leitung, Tafel und Spielgerät schließen, offline Gerät später.
  a.sag({t:'schliessen'});
  await Promise.all([geschlossen(a,'abgemeldet'),geschlossen(a2,'abgemeldet'),geschlossen(t,'abgemeldet'),geschlossen(k,'ende')]);
  assert(!raeume.has(a.code));assert.deepEqual(Object.keys(r),[]);for(const p of personen)assert.deepEqual(Object.keys(p),[]);
  for(const token of [a.token,a2token,t.token]){assert(!sitzungen.has(token));const neu=await klient();await neu.frag({t:'weiter',token},'abgemeldet');await neu.weg();}
  assert.equal((await fetch(root+'/qr.svg?r='+a.code)).status,404);
  const ohne=await klient();await ohne.frag({...off.d,wieder:true},'ende');await geschlossen(ohne,'ende');
  const ungueltig=await klient();await ungueltig.frag({t:'tafel',code:alterTafelcode},'fehler');await ungueltig.weg();
  assert(raeume.has(b.code));assert.equal(raeume.get(b.code).leute.size,1);assert.equal(fremd.ws.readyState,WebSocket.OPEN);
  console.log('Manueller Raumschluss: Serverzustand, alle Geräte, ungültige Sitzungsschlüssel, weiterer Raum – OK');
  // Einzelne Person entfernen, auch nach Verbindungsverlust darf sie nicht automatisch zurückkehren.
  const rb=raeume.get(b.code), pb=[...rb.leute.values()][0];
  const id=pb.id;await fremd.weg();await bis(()=>!pb.ws,'offline');await b.frag({t:'entfernen',id},'raum');
  assert.equal(rb.leute.size,0);assert.deepEqual(Object.keys(pb),[]);
  const alt=await klient();await alt.frag({...fremd.d,wieder:true},'entfernt');await geschlossen(alt,'entfernt');
  // Automatische Bereinigung am exakten Grenzwert über dieselbe Routine wie der Server-Timer.
  const bt=await tafel(b), bk=await beitritt(b.code,'TestKindD','kennung-d');
  await b.weg();await bis(()=>rb.lehrkraefte.size===0,'Leitung offline');
  const seit=rb.seit;verlasseneRaeumeLoeschen(seit+7200000);assert(raeume.has(b.code));
  verlasseneRaeumeLoeschen(seit+7200001);
  await Promise.all([geschlossen(bt,'abgemeldet'),geschlossen(bk,'ende')]);
  assert.equal(raeume.size,0);assert.equal(sitzungen.size,0);assert.deepEqual(Object.keys(rb),[]);
  console.log('Entfernung offline, automatische Bereinigung nach zwei Stunden – OK');
  // KI-107: Überlast im Test direkt simulieren, ohne Anmeldeversuche zu erzeugen.
  for (const zaehler of grenzen.values()) {
    for(let i=0;i<100 && !zaehler.voll();i++)zaehler.zaehle();
    assert(zaehler.voll());
  }
  const seitDruck=performance.now(), neu=await leitung('TestVerzoegerung');
  assert(performance.now()-seitDruck>=900);
  const [tafelNeu,kindNeu]=await Promise.all([tafel(neu),beitritt(neu.code,'Test','lokal')]);
  assert(performance.now()-seitDruck>=1800);
  assert(tafelNeu.token && kindNeu.letzte('drin'));
  // Wer den Tab während der Wartezeit schließt, hinterlässt keinen Raum.
  const abbruch=await klient();
  abbruch.sag(anmeldung('Abbruch'));await abbruch.weg();await warte(1100);
  assert.equal(raeume.size,1);
  neu.sag({t:'schliessen'});
  await Promise.all([geschlossen(neu,'abgemeldet'),geschlossen(tafelNeu,'abgemeldet'),geschlossen(kindNeu,'ende')]);
  assert.equal(raeume.size,0);
  console.log('Volle Fehlerzähler: gültige Leitung, Tafel und Beitritt nach Wartezeit sowie Abbruch ohne Raum geprüft.');
} finally {for(const ws of wss.clients)ws.terminate();await new Promise(r=>wss.close(r));await new Promise(r=>server.close(r));}
