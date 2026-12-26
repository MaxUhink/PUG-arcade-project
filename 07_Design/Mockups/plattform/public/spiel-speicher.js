// Gehostete Spiele: Rekorde, Lernziele und Sprache gehören nur zu diesem Frame.
'use strict';
const pugSpielspeicher = (() => {
  const werte = new Map();
  if (new URLSearchParams(location.search).get('leicht') === '1') werte.set('pug-arcade.leicht', '1');
  return {
    getItem: k => werte.has(String(k)) ? werte.get(String(k)) : null,
    setItem: (k, v) => werte.set(String(k), String(v)),
    removeItem: k => werte.delete(String(k))
  };
})();
