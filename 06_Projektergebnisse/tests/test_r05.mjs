// ChatGPT · 26.12.2026 · R-05 · Messung zu Kernradar 1 und Regression für Schalendreher 2.2
// Aufruf mit Node 24. Nur für geprüfte lokale Quelldateien. Kein Browser- oder Gerätetest.
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'
function block(game, start, end) {
  const html = readFileSync(new URL('../../07_Design/Mockups/'+game+'.html', import.meta.url), 'utf8')
  const i = html.indexOf(start), j = html.indexOf(end, i)
  assert(i >= 0 && j > i, 'Quellabschnitt verändert – Test anpassen')
  return html.slice(i,j)
}
const {bahn,art} = runInNewContext(block('Kernradar','function kraft(', '// Wie weit')+';({bahn,art})')
for (const side of ['l','u']) {
  for (const q of [.5,.49,.4,.6]) {
    const rows = ['kugel','teig','punkt'].map(model=>{
      const b = bahn(side,q,[{x:.5,y:.5,d:.035,R:.4,art:model}])
      const r = Math.min(...b.p.map(([x,y])=>Math.hypot(x-.5,y-.5)))
      assert(Number.isFinite(b.w) && Number.isFinite(r))
      return [model,b.w.toFixed(2),art(b),r.toFixed(3)]
    })
    console.log(side,q,JSON.stringify(rows))
    if (q===.49 || q===.5) {
      // Entscheidungsregel des vorhandenen Bots, ohne Kenntnis der Modell-ID
      for (const [model,w,,r] of rows)
        assert.equal(Math.abs(w)<8?'teig':r<.3?'punkt':'kugel',model)
    }
  }
}
const state = {langsam:10,neuT:0,ringe:[[0]],ziel:[[1]],phase:[0]}
const ctx = {S:state,mode:'warte',TEMPO:[1],tempo:0,aussen:()=>0,nE:()=>1}
runInNewContext(block('Schalendreher','function schritt(dt)','let letzte=0')+';for(let i=0;i<9;i++)schritt(.05)',ctx)
assert.equal(state.langsam,10)
assert(state.phase[0]>0 && state.ringe[0][0]>0)
console.log('warte',JSON.stringify(state))
ctx.mode='run'
runInNewContext('schritt(.05)',ctx)
assert.equal(state.langsam,9.95)
console.log('run',state.langsam)

let ref
for (const game of ['Kernradar','Schalendreher','Atomwerft','Elementrennen']) {
  const data = block(game,'const POOL=', '// POOL-ENDE')
  const {POOL,BASIS} = runInNewContext(data+';({POOL,BASIS})')
  const ids = new Set(POOL.map(q=>q[0]))
  assert.equal(ids.size,POOL.length)
  assert(POOL.every(q=>q[0].startsWith('P-') && q[2].length===4 && [0,1,2,3].includes(q[3])))
  assert.equal(BASIS.length,22)
  assert.equal(new Set(BASIS).size,22)
  assert(BASIS.every(id=>ids.has(id)))
  ref ??= JSON.stringify([POOL,BASIS])
  assert.equal(JSON.stringify([POOL,BASIS])===ref,true,game+' weicht ab')
  console.log(game,POOL.length,BASIS.length)
}
