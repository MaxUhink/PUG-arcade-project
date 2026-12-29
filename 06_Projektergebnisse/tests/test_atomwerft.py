"""Regressionstest für Atomwerft: python 06_Projektergebnisse/tests/test_atomwerft.py.
Benötigt Python Playwright mit lokal installiertem Chromium. Optional PUG_CHROMIUM.
Simulierte Entscheidungen; keine Unterrichtsergebnisse und kein Safari-Test.
"""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os

APP=(Path(__file__).resolve().parents[2]/"07_Design"/"Mockups"/"Atomwerft.html").as_uri()
options={"executable_path":os.environ["PUG_CHROMIUM"]} if os.environ.get("PUG_CHROMIUM") else {}
# Playwright Chromium must be installed locally; tests do not use network.
with sync_playwright() as pw:
 b=pw.chromium.launch(**options)
 for w,h in [(768,1024),(1024,768),(1180,820),(390,844)]:
  p=b.new_page(viewport=dict(width=w,height=h),has_touch=True,reduced_motion='reduce')
  e=p.evaluate
  errors=[];net=[]
  p.on('pageerror',lambda er: errors.append(str(er)))
  p.on('request',lambda r:net.append(r.url) if r.url.startswith('http') else None)
  p.goto(APP)
  assert e("mode")== 'home',errors
  assert e("$('logo').src===LOGO")
  assert e("POOL.length===136 && BASIS.length===22")
  p.locator('.schalter').tap()
  assert e("leicht && document.body.classList.contains('leicht')")
  p.locator('#a0').tap()
  assert e("mode==='messMenu'")
  # Übungsfragen beantworten
  def quiz(correct=True):
   q=e("currentQuiz")
   opts=p.locator('.ans button')
   for k in range(4):
    txt=opts.nth(k).locator('span').inner_text()
    if (txt==q[2][q[3]])==correct:
     opts.nth(k).click();break
   else: raise Exception((q, [opts.nth(k).locator('span').inner_text() for k in range(4)]))
   if not correct: p.locator('.ans button:enabled').first.click()  # zweiter Versuch (R-54)
   p.locator('#nx').click()
  e('home()')
  p.locator('.mehr > summary').first.tap()
  # KI-051: echte Menüs, beide Reihenfolgen, Ausstieg und neuer Einstieg.
  def tippe(name):
   p.get_by_role('button',name=name,exact=True).first.tap()
  tippe('Übungsfunk')
  teile=[('Periodensystem',{1,2,3,4,5,6,7,8,21,22,23}),
         ('Atombau',{9,10,11,12,13,14,15,16,17,19,20})]
  if w in (1024,390):teile.reverse()
  pause=w in (768,390)
  gesehen=set()
  for nr,(name,ziele) in enumerate(teile):
   tippe(('Weiter: ' if nr and not pause else '')+name+' · 11')
   assert e("saved.list.length===11 && saved.hits===0")
   assert {int(x[2:4]) for x in e('saved.list.map(q=>q[0])')}==ziele
   for i in range(11):
    assert e("mode==='quizQuestion' && saved.i")==i
    assert e("document.querySelectorAll('.hi .stufe').length===3")
    ident=e("currentQuiz[0]")
    assert ident not in gesehen
    gesehen.add(ident)
    if ident=='P-20a' and w==1024:
     assert e("!!root.querySelector('[aria-label^=Schalenmodell]')")
    quiz(correct=not (pause and nr==0 and i==0))
   treffer=10 if pause and nr==0 else 11
   assert e("saved.hits")==treffer and e("$('logo').src===LOGO")
   assert p.get_by_text(f'{treffer} von 11 richtig',exact=True).is_visible()
   if nr==0 and pause:
    tippe('Übersicht')
    assert e("mode==='home'")
    p.locator(".mehr > summary").first.tap()
    tippe('Übungsfunk')
   elif nr==1 and not pause:
    assert not p.locator('button').filter(has_text='Weiter:').count()
  assert gesehen==set(e('BASIS'))
  # Laufendes Spiel: Schalter, abgebrochene und bestätigte Rückkehr
  e("messStart(427)")
  p.locator('.schalter').tap()
  p.locator('#mn').click()
  assert not p.locator('#sicher').is_hidden()
  p.locator('#abbruchNein').click()
  assert e("mode==='mess'")
  p.locator('#mn').click();p.locator('#ja').click()
  assert e("mode==='home'")
  assert not errors,errors
  assert not net,net
  print(w,h,'2 × 11 Ziele geprüft; Schalter/Abbruch OK')
  p.close()

with sync_playwright() as pw:
 b=pw.chromium.launch(**options)
 p=b.new_page(viewport={'width':1024,'height':768},has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto(APP)
 e=p.evaluate
 # Every pool question: one wrong, next new example for same objective, one correct.
 result=e('''() => {
 let checked=0;
 for(const q of POOL){
  ask(q,'Test','',()=>{});
  if(document.querySelectorAll('.ans button').length!==4||document.querySelectorAll('.hi .stufe').length!==3)throw Error(q[0]+' options/help');
  const bs=[...document.querySelectorAll('.ans button')];
  bs.find(b=>b.querySelector('span').textContent.trim()!==q[2][q[3]]).click();
  if(need[goal(q)]!==q[0])throw Error(q[0]+' missed not recorded');
  const other=variant(goal(q));
  if(!other||other[0]===q[0]||goal(other)!==goal(q))throw Error(q[0]+' repeat');
  ask(other,'Test','',()=>{});
  [...document.querySelectorAll('.ans button')].find(b=>b.querySelector('span').textContent.trim()===other[2][other[3]]).click();
  if(need[goal(q)])throw Error(q[0]+' not cleared');
  checked++;
 }
 return checked;
 }''')
 print('Poolfragen mit falscher Antwort und richtiger Folgevariante:',result)
 assert result==136
 # Check horizontal page width at supported tablet and mobile sizes.
 for w,h in [(390,844),(768,1024),(1024,768),(1180,820)]:
  p.set_viewport_size({'width':w,'height':h})
  for name in ['home()','messMenu()','messStart(427)','freiesDock()','uebRunde(0,true)']:
   e(name)
   assert e("document.documentElement.scrollWidth <= innerWidth+1"),(w,name,e("document.documentElement.scrollWidth"))
 print('Keine horizontale Seitenüberbreite in 20 Ansichten')
