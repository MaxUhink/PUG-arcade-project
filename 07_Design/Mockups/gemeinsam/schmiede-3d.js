// SZENE-ANFANG
// 3D-Szene der Sternenschmiede: Schmiedekugel mit Atom, ein Zündarm je Person, Raumstation im Hintergrund.
// Zeigt nur, was sgSicht liefert. Fehlt WebGL oder ist das Gerät zu langsam, bleibt die Zeichnung (weg() wird gerufen).
// Änderungen nur in 07_Design/Mockups/gemeinsam/, dann aktualisiere_spiele.py ausführen.
function schmiede3d(platz, { ruhig = false, fest = false, weg = () => {} } = {}) {
  if (typeof DREI === 'undefined') return null;
  const D = DREI, R = 2.95, SCHALE = [1.2, 1.75, 2.3, 2.72], NEIGUNG = -.72;
  const malen = (b, h, f) => { const c = document.createElement('canvas'); c.width = b; c.height = h; f(c.getContext('2d')); const t = new D.CanvasTexture(c); t.colorSpace = D.SRGBColorSpace; return t; };
  let r;
  try { r = new D.WebGLRenderer({ antialias: true }); } catch { return null; }
  const flaeche = r.domElement; flaeche.setAttribute('aria-hidden', 'true'); flaeche.className = 'drei'; platz.prepend(flaeche);
  r.toneMapping = D.ACESFilmicToneMapping;
  const welt = new D.Scene(), kamera = new D.PerspectiveCamera(40, 1, .1, 80);

  // Spiegelungen: ein kleines Studio aus leuchtenden Flächen, nur einmal berechnet
  { const studio = new D.Scene(), licht = (x, y, z, b, h, f) => { const m = new D.Mesh(new D.PlaneGeometry(b, h), new D.MeshBasicMaterial({ color: new D.Color(f).multiplyScalar(4), side: D.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m); };
    studio.add(new D.Mesh(new D.SphereGeometry(20), new D.MeshBasicMaterial({ color: 0x16233f, side: D.BackSide })));
    licht(0, 9, 4, 9, 3, 0xffffff); licht(-9, 2, 3, 2, 8, 0x7fb8ff); licht(9, 0, 2, 2, 8, 0xffb27a); licht(0, -8, 0, 8, 8, 0x243a66);
    const p = new D.PMREMGenerator(r); welt.environment = p.fromScene(studio, .03).texture; p.dispose(); }
  welt.add(new D.HemisphereLight(0xbfd8ff, 0x20283c, .7)); const sonne = new D.DirectionalLight(0xffffff, 1.6); sonne.position.set(-4, 7, 8); welt.add(sonne);
  const glut = new D.PointLight(0xffa060, 6, 9); welt.add(glut);

  // Himmel: Nebel als einmal gemaltes Bild, Sterne in drei Tiefen
  welt.background = malen(1024, 768, g => { g.fillStyle = '#080d1c'; g.fillRect(0, 0, 1024, 768); g.globalCompositeOperation = 'lighter';
    for (const [x, y, s, f] of [[180, 200, 420, '#1d3c7a'], [830, 560, 460, '#4a1e62'], [620, 130, 330, '#12495c'], [330, 620, 360, '#5a2a22'], [950, 180, 260, '#2a3f86']]) { const v = g.createRadialGradient(x, y, 0, x, y, s); v.addColorStop(0, f); v.addColorStop(1, '#000'); g.fillStyle = v; g.fillRect(0, 0, 1024, 768); } });
  const punkt = malen(64, 64, g => { const v = g.createRadialGradient(32, 32, 0, 32, 32, 32); v.addColorStop(0, '#fff'); v.addColorStop(.25, '#ffffffcc'); v.addColorStop(1, '#ffffff00'); g.fillStyle = v; g.fillRect(0, 0, 64, 64); });
  const sterne = [.07, .12, .2].map((groesse, k) => { const n = [260, 120, 40][k], o = new Float32Array(n * 3); for (let i = 0; i < n; i++) o.set([(Math.random() - .5) * 46, (Math.random() - .5) * 30, -13 + k * 2 - Math.random() * 6], i * 3);
    const g = new D.BufferGeometry(); g.setAttribute('position', new D.BufferAttribute(o, 3)); const p = new D.Points(g, new D.PointsMaterial({ size: groesse, map: punkt, transparent: true, depthWrite: false, blending: D.AdditiveBlending })); welt.add(p); return p; });

  // Schmiede: Sockel, Leuchtring in Crewfarbe, Glaskugel
  const metall = new D.MeshStandardMaterial({ color: 0x7f8ea6, metalness: .95, roughness: .28 }), dunkel = new D.MeshStandardMaterial({ color: 0x2a3650, metalness: .9, roughness: .42 }), crewLicht = new D.MeshBasicMaterial({ color: 0x2d6f9d });
  const schmiede = new D.Group(); welt.add(schmiede);
  const teil = (g, m, y) => { const x = new D.Mesh(g, m); x.position.y = y; schmiede.add(x); return x; };
  teil(new D.CylinderGeometry(1.5, 2.1, .5, 64), dunkel, -3.35); teil(new D.CylinderGeometry(1.15, 1.5, .22, 64), metall, -3); teil(new D.TorusGeometry(1.5, .055, 12, 80), crewLicht, -3.09).rotation.x = Math.PI / 2;
  const glasFarbe = new D.Color(0x8fd0ff), glas = new D.Mesh(new D.SphereGeometry(R, 64, 48), new D.ShaderMaterial({ transparent: true, depthWrite: false, blending: D.AdditiveBlending, uniforms: { farbe: { value: glasFarbe }, kraft: { value: 1 } },
    vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader: 'uniform vec3 farbe;uniform float kraft;varying vec3 n,v;void main(){vec3 N=normalize(n),V=normalize(v);float f=pow(1.-max(dot(N,V),0.),2.8);vec3 h=normalize(normalize(vec3(-1.5,1.55,.12))+V),k=normalize(normalize(vec3(.8,-.5,.4))+V);float s=pow(max(dot(N,h),0.),160.)*.55+pow(max(dot(N,k),0.),30.)*.12;gl_FragColor=vec4(farbe*(f*.85+.035)*kraft+vec3(s),1.);}' }));
  glas.renderOrder = 5; schmiede.add(glas);

  // Zündarme: einer je Person. Die Spitze leuchtet, solange diese Person hält.
  const arme = new D.Group(); schmiede.add(arme);
  const armGeo = new D.TorusGeometry(R + .16, .085, 12, 40, 1.15), spitzeGeo = new D.SphereGeometry(.19, 24, 16), strahlGeo = new D.CylinderGeometry(.03, .07, 1, 10, 1, true); strahlGeo.translate(0, .5, 0);
  let anzahl = 0;
  function baueArme(n) { anzahl = n; for (const a of [...arme.children]) { a.userData.licht.dispose(); a.userData.strahl.material.dispose(); arme.remove(a); }
    for (let i = 0; i < n; i++) { const a = new D.Group(), bogen = new D.Mesh(armGeo, metall); bogen.rotation.z = -Math.PI / 2; const w = 1.15 - Math.PI / 2, x = Math.cos(w) * (R + .16), y = Math.sin(w) * (R + .16), licht = new D.MeshStandardMaterial({ color: 0x33415e, emissive: 0xffc640, emissiveIntensity: 0, metalness: .4, roughness: .3 }), s = new D.Mesh(spitzeGeo, licht); s.position.set(x, y, 0);
      const strahl = new D.Mesh(strahlGeo, new D.MeshBasicMaterial({ color: 0xffc95a, transparent: true, opacity: 0, blending: D.AdditiveBlending, depthWrite: false })); strahl.position.copy(s.position); strahl.quaternion.setFromUnitVectors(new D.Vector3(0, 1, 0), s.position.clone().normalize().negate()); strahl.scale.y = s.position.length() - .6;
      a.add(bogen, s, strahl); a.userData = { licht, strahl, an: 0 }; a.rotation.y = -Math.PI / 2 + (i + .5 - n / 2) * (n > 2 ? 2 * Math.PI / n : 2); arme.add(a); } }

  // Atom: Kernteilchen als Kugeln, Protonen tragen ein Plus. Elektronen auf Schalen, die Bahnen sind ein Modell.
  const atom = new D.Group(); welt.add(atom); const kern = new D.Group(), huelle = new D.Group(); huelle.rotation.x = NEIGUNG; atom.add(kern, huelle);
  const plus = malen(256, 128, g => { g.fillStyle = '#ff7a45'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#fff'; g.fillRect(48, 59, 32, 10); g.fillRect(59, 48, 10, 32); });
  const kugel = new D.SphereGeometry(.19, 24, 18), protonen = new D.InstancedMesh(kugel, new D.MeshStandardMaterial({ map: plus, roughness: .32, metalness: .05, emissive: 0x5a1800, emissiveIntensity: .6 }), 20), neutronen = new D.InstancedMesh(kugel, new D.MeshStandardMaterial({ color: 0xb9c6d6, roughness: .32, metalness: .1 }), 30);
  protonen.frustumCulled = neutronen.frustumCulled = false; kern.add(protonen, neutronen);
  const minus = malen(128, 128, g => { let v = g.createRadialGradient(64, 64, 20, 64, 64, 64); v.addColorStop(0, '#58b9ffcc'); v.addColorStop(1, '#58b9ff00'); g.fillStyle = v; g.fillRect(0, 0, 128, 128); v = g.createRadialGradient(54, 52, 2, 64, 64, 34); v.addColorStop(0, '#e9f7ff'); v.addColorStop(.35, '#4db2ff'); v.addColorStop(1, '#0f5ea8'); g.fillStyle = v; g.beginPath(); g.arc(64, 64, 32, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(50, 60, 28, 8); });
  const eMat = new D.SpriteMaterial({ map: minus, transparent: true, depthWrite: false });
  const ringe = SCHALE.map(x => { const m = new D.Mesh(new D.TorusGeometry(x, .016, 8, 120), new D.MeshBasicMaterial({ color: 0x9fd4ff, transparent: true, opacity: .7 })); m.visible = false; huelle.add(m); return m; });
  const elektronen = Array.from({ length: 32 }, () => { const s = new D.Sprite(eMat); s.visible = false; s.scale.setScalar(.62); huelle.add(s); return s; });
  let teilchen = [], ePlatz = [], winkel = [0, 0, 0, 0];

  // Station im Hintergrund: Ring mit einem Modul je Atom, das die Klasse in dieser Runde braucht
  const stahl = new D.MeshStandardMaterial({ color: 0xa9b8cf, metalness: .55, roughness: .4, emissive: 0x1c2a44 }), station = new D.Group(); welt.add(station); const ringTeil = new D.Mesh(new D.TorusGeometry(1.45, .1, 10, 72), stahl); station.add(ringTeil, new D.Mesh(new D.SphereGeometry(.38, 28, 20), stahl));
  for (let i = 0; i < 4; i++) { const s = new D.Mesh(new D.CylinderGeometry(.05, .05, 2.8, 8), dunkel); s.rotation.z = i * Math.PI / 4; if (i % 2 === 0) station.add(s); }
  station.rotation.set(-.95, .3, 0); station.scale.setScalar(.85); const modulGeo = new D.CapsuleGeometry(.12, .2, 6, 14), offen = new D.MeshStandardMaterial({ color: 0x5d7197, metalness: .45, roughness: .5, emissive: 0x24344f }), voll = new D.MeshStandardMaterial({ color: 0xffd97a, emissive: 0xffa21a, emissiveIntensity: 1.1, metalness: .3, roughness: .4 }), modulGruppe = new D.Group(); station.add(modulGruppe);
  let module = 0;
  const setzeStation = (n, gebaut) => { if (n !== module) { module = n; modulGruppe.clear(); for (let i = 0; i < n; i++) { const m = new D.Mesh(modulGeo, offen), w = i * 2 * Math.PI / n; m.position.set(Math.cos(w) * 1.72, Math.sin(w) * 1.72, 0); m.rotation.z = w - Math.PI / 2; m.scale.setScalar(Math.min(1, 18 / n)); modulGruppe.add(m); } } modulGruppe.children.forEach((m, i) => (m.material = i < gebaut ? voll : offen)); };

  // Funken und Lichtwelle
  const FN = 140, fo = new Float32Array(FN * 3).fill(99), fv = Array.from({ length: FN }, () => new D.Vector3()), fGeo = new D.BufferGeometry(); fGeo.setAttribute('position', new D.BufferAttribute(fo, 3));
  const fMat = new D.PointsMaterial({ size: .22, map: punkt, color: 0xffd27a, transparent: true, depthWrite: false, blending: D.AdditiveBlending, opacity: 0 }), funken = new D.Points(fGeo, fMat); funken.frustumCulled = false; welt.add(funken);
  const welle = new D.Mesh(new D.TorusGeometry(1, .03, 8, 90), new D.MeshBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 0, blending: D.AdditiveBlending, depthWrite: false })); welt.add(welle);
  let fZeit = 0, wZeit = 9, zittern = 0, flug = -1, letzte = null;
  const spruehe = f => { fMat.color.set(f); fZeit = 1.3; fv.forEach((v, i) => { v.set(Math.random() - .5, Math.random() - .3, Math.random() - .5).normalize().multiplyScalar(1.5 + Math.random() * 4); fo.set([0, 0, 0], i * 3); }); };

  const M = new D.Matrix4(), W = new D.Vector3();
  // Kernteilchen ziehen sich zur Mitte und drücken sich auseinander
  function kernSchritt(dt) { const n = teilchen.length;
    for (const a of teilchen) a.v.addScaledVector(a.o, -34 * dt);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = teilchen[i], b = teilchen[j]; W.subVectors(a.o, b.o); const d = W.length() || .01; if (d < .33) { W.multiplyScalar((.33 - d) * 260 * dt / d); a.v.add(W); b.v.sub(W); } }
    const brems = Math.exp(-7 * dt); for (const a of teilchen) { a.v.multiplyScalar(brems); a.o.addScaledVector(a.v, dt); } }
  const kernMalen = () => { let p = 0, n = 0; for (const a of teilchen) { M.makeTranslation(a.o.x, a.o.y, a.o.z); a.p ? protonen.setMatrixAt(p++, M) : neutronen.setMatrixAt(n++, M); } protonen.count = p; neutronen.count = n; protonen.instanceMatrix.needsUpdate = neutronen.instanceMatrix.needsUpdate = true; };
  const huelleMalen = () => { let i = 0; ePlatz.forEach((n, k) => { for (let j = 0; j < n; j++) { const w = winkel[k] + j * 2 * Math.PI / n, s = elektronen[i++]; s.visible = true; s.position.set(Math.cos(w) * SCHALE[k], Math.sin(w) * SCHALE[k], 0); } }); for (; i < elektronen.length; i++) elektronen[i].visible = false; };

  function setze(s) {
    crewLicht.color.set(s.farbe).multiplyScalar(1.6); glasFarbe.set(0x8fd0ff).lerp(new D.Color(s.farbe), .35);
    if (s.leute.length !== anzahl) baueArme(s.leute.length);
    arme.children.forEach((a, i) => (a.userData.soll = s.leute[i].haelt ? 1 : 0));
    const fliegt = s.meldung?.art === 'fertig';
    if (!fliegt) { flug = -1; atom.visible = true; atom.position.set(0, 0, 0); atom.scale.setScalar(1); }
    for (const [art, soll] of [[true, s.atom.p], [false, s.atom.n]]) { let ist = teilchen.filter(x => x.p === art).length;
      for (; ist < soll; ist++) { const w = Math.random() * 6.28; teilchen.push({ p: art, o: new D.Vector3(Math.cos(w) * 2.2, Math.sin(w) * 2.2, (Math.random() - .5) * 2), v: new D.Vector3() }); }
      for (; ist > soll; ist--) teilchen.splice(teilchen.map(x => x.p).lastIndexOf(art), 1); }
    ePlatz = s.atom.ringe; ringe.forEach((m, i) => { m.visible = i < ePlatz.length; m.material.opacity = ePlatz[i] ? .75 : .3; });
    setzeStation(s.ziel, fliegt && !ruhig && flug >= 0 && flug < 2.6 ? s.gebaut - 1 : s.gebaut); letzte = s;
    if (ruhig) { for (let i = 0; i < 150; i++) kernSchritt(.016); arme.children.forEach(a => leuchte(a, a.userData.soll)); male(); }
  }
  function blitz(m) {
    if (ruhig) return;
    if (m.art === 'fertig') { flug = 0; wZeit = 0; spruehe(0xffd27a); if (letzte) setzeStation(letzte.ziel, letzte.gebaut - 1); }
    else if (m.art === 'plus' || m.art === 'minus') { spruehe(m.art === 'plus' ? 0xff7a45 : 0x58b9ff); zittern = .6; }
    else if (m.art !== 'schicht' && m.art !== 'unfertig' && m.art !== 'leer') zittern = .5;
  }
  const leuchte = (a, x) => { a.userData.an = x; a.userData.licht.emissiveIntensity = x * 3; a.userData.strahl.material.opacity = x * .75; };
  const ZIEL = new D.Vector3();

  let zeit = 0;
  function schritt(dt) {
    zeit += dt; for (let i = 0; i < 2; i++) kernSchritt(dt / 2);
    winkel = winkel.map((w, i) => w + dt * [.55, -.4, .3, -.22][i]); kern.rotation.set(Math.sin(zeit * .5) * .12, Math.sin(zeit * .7) * .16, 0);
    let summe = 0; for (const a of arme.children) { const d = a.userData; leuchte(a, d.an + ((d.soll || 0) - d.an) * Math.min(1, dt * 9)); summe += d.an; }
    const teilAn = anzahl ? summe / anzahl : 0; glas.material.uniforms.kraft.value = 1 + teilAn * 1.1; glut.intensity = 4 + teilchen.length * .25 + teilAn * 22 + Math.sin(zeit * 9) * teilAn * 4;
    station.rotation.z += dt * .06; sterne.forEach((x, i) => (x.position.x = Math.sin(zeit * .05) * (i + 1) * .25));
    if (fZeit > 0) { fZeit -= dt; fv.forEach((v, i) => { fo[i * 3] += v.x * dt; fo[i * 3 + 1] += v.y * dt; fo[i * 3 + 2] += v.z * dt; }); fGeo.attributes.position.needsUpdate = true; fMat.opacity = Math.max(0, fZeit); }
    wZeit += dt; welle.material.opacity = Math.max(0, .9 - wZeit); welle.scale.setScalar(1 + wZeit * 7);
    zittern = Math.max(0, zittern - dt); schmiede.position.x = Math.sin(zeit * 60) * zittern * .12; if (flug < 0) atom.position.x = schmiede.position.x;
    if (flug >= 0) { flug += dt; const t = Math.min(1, Math.max(0, (flug - 1.2) / 1.4)), k = t * t * (3 - 2 * t); ZIEL.copy(station.position); atom.position.lerpVectors(W.set(0, 0, 0), ZIEL, k); atom.position.y += Math.sin(k * Math.PI) * 1.1; atom.scale.setScalar((1 + Math.sin(Math.min(1, flug / 1.2) * Math.PI) * .08) * (1 - k * .93)); if (t >= 1 && atom.visible) { atom.visible = false; if (letzte) setzeStation(letzte.ziel, letzte.gebaut); } }
    kamera.position.set(Math.sin(zeit * .18) * .55, 1.5 + Math.sin(zeit * .13) * .15, 12); kamera.lookAt(0, -.45, 0);
  }
  const male = () => { kernMalen(); huelleMalen(); r.render(welt, kamera); };

  // Auflösung: beginnt fein und wird gröber, wenn die Bilder zu langsam kommen. Hilft das nicht, übernimmt die Zeichnung.
  let stufe = 0, lauf = 0, vor = 0, summe = 0, bilder = 0, aus = false;
  function groesse() { const b = platz.clientWidth, h = platz.clientHeight; if (!b || !h || aus) return; r.setPixelRatio(Math.min(devicePixelRatio || 1, [2, 1.3, .9][stufe])); r.setSize(b, h, false); kamera.aspect = b / h; kamera.fov = 2 * Math.atan(Math.max(8.1, 7.1 / kamera.aspect) / 24) * 180 / Math.PI; kamera.updateProjectionMatrix();
    const halb = Math.tan(kamera.fov * Math.PI / 360) * 18.5; station.position.set(Math.min(halb * kamera.aspect - 1.9, 7), halb - 3.2, -6.5); male(); }
  const beob = new ResizeObserver(groesse); beob.observe(platz);
  function ende() { if (aus) return; aus = true; cancelAnimationFrame(lauf); beob.disconnect(); r.dispose(); r.forceContextLoss(); flaeche.remove(); }
  flaeche.addEventListener('webglcontextlost', () => { if (!aus) { ende(); weg(); } });
  function bild(t) { if (aus) return; lauf = requestAnimationFrame(bild); const ms = t - vor; vor = t;
    if (document.hidden || !$('dlg').hidden || ms > 400) { summe = bilder = 0; return; }
    schritt(Math.min(ms, 50) / 1000); male();
    if (!fest && ++bilder > 10) { summe += ms; if (bilder === 70) { const mittel = summe / 60; summe = bilder = 0; if (mittel > 36) { if (++stufe > 2) { ende(); weg(); } else groesse(); } } } }
  schritt(0); groesse(); if (!ruhig) lauf = requestAnimationFrame(bild);
  return { setze, blitz, ende, schritt, male, stand: () => ({ stufe, anzahl, teilchen: teilchen.length }) };
}
// SZENE-ENDE
