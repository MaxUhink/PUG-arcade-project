// Nur eine fest konfigurierte HTTPS-Adresse oder der lokale Testserver.
export function konfiguration(env) {
  const pw = env.LEHRKRAFT_PASSWORT || '';
  if (pw.trim().length < 12) throw Error('LEHRKRAFT_PASSWORT mit mindestens 12 Zeichen setzen.');
  const url = env.PUG_ORIGIN || env.RENDER_EXTERNAL_URL;
  if (!url && env.NODE_ENV !== 'production') return { pw, origin: null };
  let origin;
  try { origin = new URL(url).origin; } catch {}
  if (!origin?.startsWith('https://') || ![origin, origin + '/'].includes(url))
    throw Error('PUG_ORIGIN oder RENDER_EXTERNAL_URL als vollständige HTTPS-Adresse ohne Pfad setzen.');
  return { pw, origin };
}

export function zugelassen(origin, fest, port) {
  return fest ? origin === fest : ['http://localhost:' + port, 'http://127.0.0.1:' + port].includes(origin);
}

// Gleitendes Fenster pro Zugangsart für diese Serverinstanz, ohne Adressen oder Namen.
// Nur Fehlversuche verbrauchen Plätze. Bestehende Sitzungen bleiben steuerbar.
export function fehlversuche(max, fenster = 30000) {
  const zeiten = [];
  function voll(jetzt = Date.now()) {
    while (zeiten.length && zeiten[0] <= jetzt - fenster) zeiten.shift();
    return zeiten.length >= max;
  }
  return { voll, zaehle(jetzt = Date.now()) { if (!voll(jetzt)) zeiten.push(jetzt); } };
}
