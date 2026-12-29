// R-39: UI-Regressionsprüfung mit nachgebautem DOM (kein Browser-/Layouttest).
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const source=fs.readFileSync(__dirname+'/blindprobe.js','utf8');
function test(a,b){
 let markup='',leicht=false,randoms=[a/3+.02,b/3+.02],effects=[];
 const nodes=new Map();
 function node(id){return {id,hidden:false,textContent:'',onclick:null,dataset:{},addEventListener(k,fn){this[k]=fn}}}
 for(const id of ['welcome','blind','mission','fallname','blindlos','lang'])nodes.set(id,node(id));
 const blind=nodes.get('blind');
 let dynamic=new Map(),buttons=[];
 Object.defineProperty(blind,'innerHTML',{set(value){
   markup=value;dynamic=new Map();buttons=[];
   for(const m of value.matchAll(/<button\b([^>]*)>/g)){
     const attrs=m[1],id=attrs.match(/\bid="([^"]+)"/)?.[1],d=attrs.match(/data-([wg])="([^"]+)"/);
     const el=node(id||'');if(id)dynamic.set(id,el);if(d){el.dataset[d[1]]=d[2];buttons.push(el)}
   }
 },get(){return markup}});
 blind.querySelectorAll=sel=>buttons.filter(x=>Object.hasOwn(x.dataset,sel.includes('data-w')?'w':'g'));
 const math=Object.create(Math);math.random=()=>randoms.shift()??.42;
 let starts=0;
 const Nachweis={start(){starts++},knopf(d){assert.equal(d.spiel,'Labor-Expedition');assert(d.zeilen.length>0);return '<button>PDF</button>'}};
 const ctx={Nachweis,document:{getElementById:id=>dynamic.get(id)||nodes.get(id)||null,body:{classList:{contains:()=>leicht}}},Math:math,scrollTo(){},setTimeout:f=>f(),Ton:{eff:e=>effects.push(e)}};
 vm.runInNewContext(source,ctx);
 const click=id=>{const el=dynamic.get(id)||nodes.get(id);assert(el?.onclick,'fehlender Knopf '+id);el.onclick()};
 const choice=(k,v)=>{const el=buttons.find(x=>x.dataset[k]===v);assert(el);el.onclick()};
 const assertFall=n=>assert(markup.includes('Fall '+n+' von 3'),markup.slice(0,200));
 const urteilen=(w,g)=>{choice('w',w);choice('g',g);click('b-pruefen')};
 const x=['li','k','na'];
 click('blindlos');assertFall(1);
 urteilen(x[a],'sauber');assertFall(1);
 click('b-text');assertFall(1);assert(dynamic.has('b-weiter'));assert(!dynamic.has('b-pruefen'));
 leicht=true;nodes.get('lang').click();assertFall(1);assert(dynamic.has('b-weiter'));
 click('b-weiter');assertFall(2);urteilen('neu','schmutz');
 assert(markup.includes('Wiederholung: neue Kontrolle und neue Teilprobe X.'));
 urteilen(x[b],'sauber');assertFall(2);assert(markup.includes('Wiederholung: neue Kontrolle und neue Teilprobe X.'));
 click('b-text');assertFall(2);assert(dynamic.has('b-weiter'));
 click('b-weiter');assertFall(3);assert(markup.includes('aufgebraucht'));
 urteilen('offen','spur');assertFall(3);click('b-text');assertFall(3);
 leicht=false;nodes.get('lang').click();assertFall(3);assert(dynamic.has('b-weiter'));
 click('b-weiter');assert(markup.includes('4 von 4'));assert.equal(starts,1);assert(markup.includes('<button>PDF</button>'));click('b-zurueck');
 assert(nodes.get('blind').hidden);assert(!nodes.get('welcome').hidden);
 click('blindlos');assertFall(1);urteilen('li','kraeftig');urteilen('li','kraeftig');
 assert(markup.includes('Auflösung'));assert.equal(effects.at(-1),'falsch');
}
for(let a=0;a<3;a++)for(let b=0;b<3;b++)test(a,b);
console.log('Blindprobe UI-Logik bestanden: 9 Varianten, Rückblick, Sprach-/Textwechsel, Wiederholung, Abschluss, Fehlerklang.');
