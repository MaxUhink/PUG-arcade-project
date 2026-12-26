// Raumstation der Sternenschmiede in 3D für Tafel und Lehrkraft-iPad. Ein Platz je Element, wie im Periodensystem.
// setze(stand) bekommt, was sgTafel liefert. Fehlt WebGL, liefert die Funktion null und station.js zeigt die flache Tafel.
'use strict';
function station3d({ ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches, fest = false, weg = () => {} } = {}) {
  if (typeof DREI === 'undefined') return null;
  const D = DREI, SY = ' H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar'.split(' ');
  let r; try { r = new D.WebGLRenderer({ antialias: true }); } catch { return null; }
  const rahmen = document.createElement('div'), flaeche = r.domElement; rahmen.className = 'drei-station'; rahmen.append(flaeche);
  r.toneMapping = D.ACESFilmicToneMapping;
  const malen = (b, h, f) => { const c = document.createElement('canvas'); c.width = b; c.height = h; f(c.getContext('2d'), c); const t = new D.CanvasTexture(c); t.colorSpace = D.SRGBColorSpace; t.anisotropy = 4; return t; };
  const welt = new D.Scene(), kamera = new D.PerspectiveCamera(30, 2, .1, 200);
  const glanz = (f, m = .6, ra = .35, e = 0) => new D.MeshStandardMaterial({ color: f, metalness: m, roughness: ra, emissive: e });

  // Spiegelungen einmal berechnen
  { const s = new D.Scene(), l = (x, y, z, b, h, f) => { const m = new D.Mesh(new D.PlaneGeometry(b, h), new D.MeshBasicMaterial({ color: new D.Color(f).multiplyScalar(4), side: D.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    s.add(new D.Mesh(new D.SphereGeometry(30), new D.MeshBasicMaterial({ color: 0x1a2744, side: D.BackSide }))); l(0, 10, 8, 16, 3, 0xffffff); l(-14, 2, 4, 3, 9, 0xffb27a); l(14, 0, 4, 3, 9, 0x7fb8ff);
    const p = new D.PMREMGenerator(r); welt.environment = p.fromScene(s, .03).texture; p.dispose(); }
  welt.add(new D.HemisphereLight(0xcfe0ff, 0x1c2438, .8)); const licht = new D.DirectionalLight(0xffffff, 1.8); licht.position.set(-6, 6, 10); welt.add(licht);
  const sturmLicht = new D.PointLight(0xff7a30, 0, 60, 1); sturmLicht.position.set(-13, 6, 4); welt.add(sturmLicht);

  // Himmel, Planet und Sonne
  welt.background = malen(1024, 512, g => { g.fillStyle = '#070b18'; g.fillRect(0, 0, 1024, 512); g.globalCompositeOperation = 'lighter';
    for (const [x, y, s, f] of [[250, 120, 420, '#1b3870'], [820, 260, 430, '#3f1c58'], [560, 90, 300, '#10404f'], [80, 330, 300, '#4a2320']]) { const v = g.createRadialGradient(x, y, 0, x, y, s); v.addColorStop(0, f); v.addColorStop(1, '#000'); g.fillStyle = v; g.fillRect(0, 0, 1024, 512); } });
  const punkt = malen(128, 128, g => { const v = g.createRadialGradient(64, 64, 0, 64, 64, 64); v.addColorStop(0, '#fff'); v.addColorStop(.2, '#ffffffcc'); v.addColorStop(.5, '#ffffff33'); v.addColorStop(1, '#ffffff00'); g.fillStyle = v; g.fillRect(0, 0, 128, 128); });
  const wolke = (n, gr, f) => { const o = new Float32Array(n * 3), g = new D.BufferGeometry(); for (let i = 0; i < n; i++) o.set(f(), i * 3); g.setAttribute('position', new D.BufferAttribute(o, 3)); const p = new D.Points(g, new D.PointsMaterial({ size: gr, map: punkt, transparent: true, depthWrite: false, blending: D.AdditiveBlending })); p.frustumCulled = false; welt.add(p); return p; };
  wolke(420, .28, () => [(Math.random() - .5) * 90, (Math.random() - .3) * 44, -30 - Math.random() * 12]); wolke(60, .55, () => [(Math.random() - .5) * 90, (Math.random() - .3) * 44, -28]);
  const planet = new D.Mesh(new D.SphereGeometry(34, 96, 64), new D.ShaderMaterial({ vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader: 'varying vec3 n,v;void main(){float f=1.-max(dot(normalize(n),normalize(v)),0.);vec3 c=mix(vec3(.01,.05,.13),vec3(.03,.2,.38),f);c+=vec3(.25,.65,1.)*pow(f,5.)*.9;gl_FragColor=vec4(c,1.);}' })); planet.position.set(5, -40.5, -14); welt.add(planet);
  const sonne = new D.Sprite(new D.SpriteMaterial({ map: punkt, color: 0xff9a4a, transparent: true, depthWrite: false, blending: D.AdditiveBlending })); sonne.position.set(-17, 8, -22); welt.add(sonne);
  const kernSonne = new D.Sprite(new D.SpriteMaterial({ map: punkt, color: 0xfff0cf, transparent: true, depthWrite: false, blending: D.AdditiveBlending })); kernSonne.position.copy(sonne.position); welt.add(kernSonne);
  const wind = wolke(160, .2, () => [(Math.random() - .5) * 26, (Math.random() - .5) * 12, 2 + Math.random() * 3]); wind.material.color.set(0xffa050); wind.material.opacity = 0;

  // Gerüst: drei Träger, Querstreben, Ringhabitat in der Lücke der ersten Periode, Sonnensegel an den Seiten
  const station = new D.Group(); welt.add(station);
  const ort = z => { const per = z < 3 ? 1 : z < 11 ? 2 : 3, sp = z === 1 ? 1 : z === 2 ? 8 : (z - 3) % 8 + 1, x = (sp - 4.5) * 1.62; return { x, y: (2 - per) * 1.62, z: x * x * .022, w: -x * .044 }; };
  const stahl = glanz(0xa9b8cf, .75, .35), dunkel = glanz(0x42516d, .7, .45), stab = (x, y, z, l, d, w = 0, m = stahl) => { const s = new D.Mesh(new D.CylinderGeometry(d, d, l, 10), m); s.position.set(x, y, z); s.rotation.z = w; station.add(s); return s; };
  for (const y of [-1.62, 0, 1.62]) for (let i = 0; i < 7; i++) { if (y > 1) continue; const a = ort(3 + i), b = ort(4 + i), s = stab((a.x + b.x) / 2, y, (a.z + b.z) / 2 - .45, 1.7, .07, Math.PI / 2); s.rotation.y = -(a.x + b.x) * .022; }
  for (let i = 0; i < 8; i++) { const a = ort(3 + i); stab(a.x, i % 7 ? -.81 : 0, a.z - .45, i % 7 ? 1.7 : 3.3, .06, 0, dunkel); }
  const habitat = new D.Group(); habitat.position.set(0, 1.75, -.7); station.add(habitat); const rad = new D.Group(); habitat.add(rad); rad.add(new D.Mesh(new D.TorusGeometry(1.0, .16, 14, 64), stahl)); for (let i = 0; i < 3; i++) { const s = new D.Mesh(new D.CylinderGeometry(.05, .05, 2, 8), dunkel); s.rotation.z = i * Math.PI / 3; rad.add(s); }
  const lichter = new D.Mesh(new D.TorusGeometry(1.0, .165, 6, 48), new D.MeshBasicMaterial({ color: 0xbfe6ff })); lichter.scale.set(1, 1, .3); rad.add(lichter); habitat.add(new D.Mesh(new D.SphereGeometry(.36, 28, 20), stahl)); habitat.rotation.x = -.5;
  stab(0, .75, -.6, 1.7, .1);
  const zellen = malen(256, 128, g => { g.fillStyle = '#12305e'; g.fillRect(0, 0, 256, 128); for (let x = 0; x < 8; x++) for (let y = 0; y < 4; y++) { g.fillStyle = (x + y) % 2 ? '#1d4a8c' : '#24569c'; g.fillRect(x * 32 + 2, y * 32 + 2, 28, 28); } });
  for (const s of [-1, 1]) for (const y of [-1.62, 0]) { const p = new D.Mesh(new D.BoxGeometry(2.6, 1.15, .05), new D.MeshStandardMaterial({ map: zellen, metalness: .5, roughness: .3, emissive: 0x081a38 })); p.position.set(s * 8.35, y, 1.0); p.rotation.y = -s * .5; station.add(p); stab(s * 6.6, y, .6, 1.4, .05, Math.PI / 2, dunkel); }

  // 18 Plätze: sechseckiger Rahmen, leer als Schemen, besetzt als leuchtendes Modul
  const schild = (z, n, voll) => malen(192, 192, g => { g.clearRect(0, 0, 192, 192); g.textAlign = 'center'; g.fillStyle = voll ? '#101a2e' : '#dbe7f8'; g.font = '700 86px Georgia, serif'; g.fillText(SY[z], 96, 126); g.font = '700 30px system-ui, sans-serif'; g.fillText(z, 96, 48); if (n > 1) g.fillText('×' + n, 96, 166); });
  const sechs = new D.TorusGeometry(.76, .06, 8, 6), koerper = new D.CylinderGeometry(.7, .62, .42, 6), tafel = new D.PlaneGeometry(1.1, 1.1), plattenform = new D.CylinderGeometry(.72, .72, .04, 6), plattenstoff = new D.MeshBasicMaterial({ color: 0x0c1730, transparent: true, opacity: .82 });
  const FARBE = { voll: [0xd9f1fa, 0x1f6d8c, .55], familie: [0xffe08a, 0xd98a00, .75] };
  const plaetze = Array.from({ length: 18 }, (_, i) => { const z = i + 1, o = ort(z), g = new D.Group(); g.position.set(o.x, o.y, o.z); g.rotation.y = o.w; station.add(g);
    const ring = new D.Mesh(sechs, dunkel.clone()), modul = new D.Group(), rumpf = new D.Mesh(koerper, glanz(0xd9f1fa, .15, .3)), text = new D.Mesh(tafel, new D.MeshBasicMaterial({ map: schild(z, 0, false), transparent: true, depthWrite: false, toneMapped: false })), platte = new D.Mesh(plattenform, plattenstoff);
    ring.rotation.z = Math.PI / 6; rumpf.rotation.x = Math.PI / 2; modul.add(rumpf); modul.visible = false; text.position.z = .27; platte.rotation.x = Math.PI / 2; platte.position.z = -.05; g.add(platte, ring, modul, text); return { z, g, ring, modul, rumpf, text, n: 0, art: '', flug: -1 }; });
  const welle = new D.Mesh(new D.TorusGeometry(1, .035, 8, 60), new D.MeshBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 0, blending: D.AdditiveBlending, depthWrite: false })); station.add(welle);

  let erst = true, stand = null, bis = 0, warten = [], fliegt = null, wZeit = 9, zeit = 0;
  const zeige = (p, n, art) => { if (n === p.n && art === p.art) return; p.text.material.map.dispose(); p.n = n; p.art = art; p.text.material.map = schild(p.z, n, !!n);  p.modul.visible = !!n; if (n) { const [f, e, k] = FARBE[art]; p.rumpf.material.color.set(f); p.rumpf.material.emissive.set(e); p.rumpf.material.emissiveIntensity = k; p.ring.material.color.set(art === 'familie' ? 0xffc640 : 0x7fc4e0); } else p.ring.material.color.set(0x42516d); };
  function setze(s) {
    stand = s; bis = performance.now() + (s.rest || 0) * 1000;
    s.station.forEach((n, i) => { const p = plaetze[i], art = s.familien.some(f => f.includes(i + 1)) ? 'familie' : 'voll';
      if (n > p.n && !erst && !ruhig) { if (!warten.some(w => w.p === p) && fliegt?.p !== p) warten.push({ p, n, art }); else { const w = warten.find(w => w.p === p) || fliegt; w.n = n; w.art = art; } } else if (fliegt?.p !== p && !warten.some(w => w.p === p)) zeige(p, n, art); });
    erst = false; if (ruhig) { schritt(0); male(); }
  }
  // Ein neues Modul kommt von unten angeflogen und dockt an
  function docken(dt) {
    if (!fliegt && warten.length) { fliegt = { ...warten.shift(), t: 0 }; if (!fliegt.p.n) { zeige(fliegt.p, fliegt.n, fliegt.art); } }
    if (!fliegt) return;
    fliegt.t += dt * (warten.length > 2 ? 1.6 : .7); const k = Math.min(1, fliegt.t), e = 1 - (1 - k) ** 3, p = fliegt.p;
    p.modul.position.set((1 - e) * -p.g.position.x * .6, (1 - e) * -6, (1 - e) * 7); p.modul.rotation.z = (1 - e) * 3; p.text.position.set(p.modul.position.x, p.modul.position.y, p.modul.position.z + .27);
    if (k >= 1) { p.modul.rotation.z = 0; zeige(p, fliegt.n, fliegt.art); welle.position.copy(p.g.position); welle.position.z += .3; wZeit = 0; fliegt = null; }
  }
  function schritt(dt) {
    zeit += dt; docken(dt); rad.rotation.z += dt * .25;
    // Der Sonnensturm wächst, je weniger Zeit bleibt
    let nah = 0; if (stand && stand.rest !== null && stand.phase === 'spiel') { const rest = stand.steht ? stand.rest : Math.max(0, (bis - performance.now()) / 1000); nah = Math.min(1, Math.max(0, 1 - rest / 300)); } if (stand?.ergebnis === 'sturm') nah = 1.15;
    const puls = 1 + Math.sin(zeit * 2.2) * .03; sonne.scale.setScalar((9 + nah * 26) * puls); kernSonne.scale.setScalar(4 + nah * 7); sonne.material.color.setRGB(1, .6 - nah * .28, .3 - nah * .2); kernSonne.material.color.setRGB(1, .93 - nah * .3, .8 - nah * .55); sturmLicht.intensity = nah * nah * 70;
    wind.material.opacity = Math.max(0, nah - .7) * 2.4; if (wind.material.opacity) { const o = wind.geometry.attributes.position; for (let i = 0; i < o.count; i++) { let x = o.getX(i) + dt * (9 + i % 5); if (x > 13) x = -13; o.setX(i, x); } o.needsUpdate = true; }
    wZeit += dt; welle.material.opacity = Math.max(0, .9 - wZeit * 1.1); welle.scale.setScalar(.7 + wZeit * 1.8);
    for (const p of plaetze) if (p.art === 'familie') p.rumpf.material.emissiveIntensity = .75 + Math.sin(zeit * 2 + p.z) * .15;
    station.position.y = Math.sin(zeit * .4) * .06; kamera.position.set(Math.sin(zeit * .12) * 1.1, .7 + Math.sin(zeit * .17) * .25, entfernung); kamera.lookAt(0, .1, 0);
  }
  const male = () => r.render(welt, kamera);
  let stufe = 0, lauf = 0, vor = 0, summe = 0, bilder = 0, aus = false, entfernung = 20;
  function groesse() { const b = rahmen.clientWidth, h = rahmen.clientHeight; if (!b || !h || aus) return; r.setPixelRatio(Math.min(devicePixelRatio || 1, [2, 1.2, .8][stufe])); r.setSize(b, h, false); kamera.aspect = b / h; kamera.updateProjectionMatrix(); const t = Math.tan(kamera.fov * Math.PI / 360); entfernung = Math.max(6.6 / 2 / t, 15.2 / 2 / t / kamera.aspect) + 1; schritt(0); male(); }
  const beob = new ResizeObserver(groesse); beob.observe(rahmen);
  function ende() { if (aus) return; aus = true; cancelAnimationFrame(lauf); beob.disconnect(); r.dispose(); r.forceContextLoss(); rahmen.remove(); }
  flaeche.addEventListener('webglcontextlost', () => { if (!aus) { ende(); weg(); } });
  function bild(t) { if (aus) return; lauf = requestAnimationFrame(bild); const ms = t - vor; vor = t; if (document.hidden || !rahmen.isConnected || ms > 400) { summe = bilder = 0; return; }
    schritt(Math.min(ms, 50) / 1000); male();
    if (!fest && ++bilder > 10) { summe += ms; if (bilder === 70) { const mittel = summe / 60; summe = bilder = 0; if (mittel > 40) { if (++stufe > 2) { ende(); weg(); } else groesse(); } } } }
  if (!ruhig) lauf = requestAnimationFrame(bild);
  return { rahmen, setze, ende, schritt, male };
}
