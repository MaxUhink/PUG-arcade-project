// Gehostete Spiele: Rekorde, Lernziele und Sprache gehören nur zu diesem Frame.
// Ausnahme Solo (?solo=1, freiwillig auf /solo gewählt): Der Fortschritt bleibt auf diesem Gerät,
// unter dem Vorsatz pug-solo., damit das Aufräumen nach einer Lobby ihn nicht löscht.
'use strict';
const pugSpielspeicher = (() => {
  const werte = new Map(), frage = new URLSearchParams(location.search), solo = frage.get('solo') === '1';
  const dauer = (tun, sonst) => { if (solo) try { return tun(localStorage); } catch {} return sonst(); };
  if (frage.get('leicht') === '1') werte.set('pug-arcade.leicht', '1');
  return {
    getItem: k => dauer(s => s.getItem('pug-solo.' + k), () => werte.has(String(k)) ? werte.get(String(k)) : null),
    setItem: (k, v) => dauer(s => s.setItem('pug-solo.' + k, v), () => { werte.set(String(k), String(v)); }),
    removeItem: k => dauer(s => s.removeItem('pug-solo.' + k), () => { werte.delete(String(k)); })
  };
})();
