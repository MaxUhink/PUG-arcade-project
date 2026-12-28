// Gemeinsamer Teststart aus der Projektwurzel. Keine Anmeldedaten aus der Umgebung verwenden.
import {spawnSync} from 'node:child_process';
import {readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../../',import.meta.url));
const alle=process.argv.includes('--alle');
const kurz=new Set([
  'test_messgeraet.mjs','test_r04.mjs','test_r05.mjs','test_r07.mjs','test_r43.mjs',
  'test-blindprobe.cjs','test-blindprobe-ui.cjs','test-labor.cjs',
  'test-anmeldung.mjs','test-lernpass.mjs','test-modellstudio-regeln.mjs','test-raumschluss.mjs',
  'test-regeln.mjs','test-solospeicher.mjs','test-uebersicht-http.mjs','test-zugang.mjs'
]);
const env={...process.env,NODE_ENV:'test'};
for(const k of ['LEHRKRAFT_PASSWORT','PUG_ORIGIN','RENDER_EXTERNAL_URL','NODE_PATH','PUG_FRIST','PORT'])delete env[k];
const fehler=[];
let anzahl=0;
function pruefe(datei,cwd){
  console.log('\n→ '+datei);anzahl++;
  const cmd=datei.endsWith('.py')?'python':process.execPath;
  // Der Crewtest spielt mit neun Ansichten eine Runde samt Verbindungsabbruch.
  const timeout=datei.endsWith('/test-crew.mjs') ? 420000 : 240000;
  const r=spawnSync(cmd,[resolve(root,datei)],{cwd,env,stdio:'inherit',timeout});
  if(r.status!==0){fehler.push(datei);console.error('Fehler in',datei,r.error?.message||r.signal||r.status)}
}
pruefe('09_Quizfragen/pruefe_stand.py',root);
for(const ort of ['06_Projektergebnisse/tests','07_Design/Mockups/LaborExpedition','07_Design/Mockups/plattform']){
  for(const name of readdirSync(resolve(root,ort)).sort()){
    if(!/^test(?:[-_].+)?\.(?:[cm]?js|py)$/.test(name))continue;
    if(!kurz.delete(name)&&!alle)continue;
    pruefe(ort+'/'+name,ort.endsWith('/plattform')?resolve(root,ort):root);
  }
}
if(kurz.size)throw Error('Fehlende Tests: '+[...kurz].join(', '));
console.log((anzahl-fehler.length)+' von '+anzahl+' Prüfungen bestanden.');
if(fehler.length){console.error(fehler.join('\n'));process.exitCode=1}
