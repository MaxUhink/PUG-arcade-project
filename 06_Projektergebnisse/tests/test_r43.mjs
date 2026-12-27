// R-43 · Gegenprobe mit den tatsächlich angebotenen Antworten, auch nach Zusatzmessungen.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const h=readFileSync(new URL('../../07_Design/Mockups/Atomwerft.html',import.meta.url),'utf8');
const code=h.slice(h.indexOf('// MESSREGELN-ANFANG'),h.indexOf('// MESSREGELN-ENDE'));
const R=new Function(code+';return{SORTEN,reicht,gegenbeispiel,auftraege}')();
let total=0,open=0,leak=0;
for(let seed=100;seed<=999;seed++){
 const seen=new Set();
 for(const {paar,bekannt:b,atom:t,ziel:z,zahlen:w,runde:r} of R.auftraege(seed)){
 const extra=[...'pnea'].filter(x=>x!==z&&!b.includes(x));
 for(let m=0;m<2**extra.length;m++){
 const v=[...b,...extra.filter((x,i)=>m>>i&1)];
 const valid=s=>v.every(k=>s[k]===t[k])&&w.includes(s[z]);
 const matches=R.SORTEN.filter(valid);
 const count=l=>new Set(l.map(s=>s[z])).size;
 total++;
 assert.equal(R.reicht(v,z),count(matches)===1);
 if(count(matches)>1){
 open++;
 const pair=paar;
 assert(pair.every(s=>valid(s)&&s.p>1&&(r||s.p<11)&&!seen.has(s.p))&&count(pair)===2);
 if(count(matches.filter(s=>s.p>1&&(r||s.p<11)&&!seen.has(s.p)))<2)leak++;
 }}
 seen.add(t.p);
 }}
assert.equal(leak,0);console.log({total,open,leak});
