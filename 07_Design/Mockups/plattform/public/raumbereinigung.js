// Frühere Plattformversionen speicherten diese Spielwerte dauerhaft auf dem Gerät.
// Andere Anwendungen und fremde Speicherwerte bleiben unberührt.
'use strict';
function alteSpielwerteLoeschen() {
  try {
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (k === 'pug-arcade.ton' || k === 'pug-arcade.schatz' || k?.startsWith('elementrennen.zeit.') ||
          k === 'pug-arcade.leicht' || k === 'kernradar.rekord' || k === 'elementrennen.ziele' ||
          k?.startsWith('elementrennen.best.') || k?.startsWith('schalendreher.rekord.'))
        localStorage.removeItem(k);
    }
  } catch {}
}
function effekteLoeschen() {
  document.querySelectorAll('.meldung,.konfetti').forEach(e => e.remove());
}
alteSpielwerteLoeschen();
