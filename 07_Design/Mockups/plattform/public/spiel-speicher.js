// Gehostete Spiele verwenden normalerweise nur den Arbeitsspeicher.
// Dauerhaft nur im freiwillig gewählten Solo-Modus eines Hauptfensters.
'use strict';
const pugSpielspeicher = (() => {
  const werte = new Map(), frage = new URLSearchParams(location.search), V = 'pug-solo.';
  let erlaubnis = null;
  if (window.top === window.self && frage.get('solo') === '1') {
    try {
      const wahl = localStorage.getItem(V + 'an');
      if (wahl === '1' || /^ja:[a-z0-9-]+$/.test(wahl || '')) erlaubnis = wahl;
    } catch {}
  }
  // Ein Widerruf oder Löschen in einem zweiten Tab beendet die alte Erlaubnis
  // endgültig. Auch nach erneuter Zustimmung muss das Spiel neu geöffnet werden.
  const dauer = (tun, sonst) => {
    if (erlaubnis !== null) {
      try {
        if (localStorage.getItem(V + 'an') === erlaubnis) return tun(localStorage);
      } catch {}
      erlaubnis = null;
    }
    return sonst();
  };
  if (frage.get('leicht') === '1') werte.set('pug-arcade.leicht', '1');
  return {
    getItem: k => dauer(s => s.getItem(V + k), () => werte.has(String(k)) ? werte.get(String(k)) : null),
    setItem: (k, v) => dauer(s => s.setItem(V + k, v), () => { werte.set(String(k), String(v)); }),
    removeItem: k => dauer(s => s.removeItem(V + k), () => { werte.delete(String(k)); })
  };
})();
