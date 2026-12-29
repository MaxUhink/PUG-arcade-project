/* GERAET-ANFANG */
/* R-58: Meldung statt leerer Seite auf zu alten Geräten. Bewusst in sehr altem JavaScript, damit es dort noch läuft.
   Geprüft werden die jüngsten Funktionen, die Spiele und Plattform brauchen. Safari kennt sie alle ab iPadOS 15.4. */
(function () {
  var ok = false;
  try { ok = !!([].at && Object.hasOwn && window.structuredClone && window.HTMLDialogElement && window.CSS && CSS.supports('selector(:has(a))')); } catch (e) {}
  if (ok) return;
  var d = document.createElement('div');
  d.id = 'altgeraet'; d.setAttribute('role', 'alert');
  d.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483647;overflow:auto;padding:12% 24px 24px;background:#fff;color:#1E293B;font:20px/1.5 sans-serif;text-align:center';
  d.innerHTML = '<h1 style="font-size:28px;color:#1E293B">Dieses Gerät braucht ein Update</h1><p>Das Spiel läuft ab iPadOS 15.4.</p><p>So geht es: Einstellungen, Allgemein, Softwareupdate.</p><p>Frag deine Lehrkraft, wenn das nicht klappt.</p><p><button type="button" style="min-height:48px;padding:0 24px;font-size:18px">Trotzdem versuchen</button></p>';
  d.getElementsByTagName('button')[0].onclick = function () { d.parentNode.removeChild(d); };
  document.body.appendChild(d);
})();
/* GERAET-ENDE */
