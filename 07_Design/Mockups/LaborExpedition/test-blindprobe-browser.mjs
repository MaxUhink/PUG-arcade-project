// R-38: kompletter Zusatzfall im Browser, drei Bildschirmgrößen. PUG_STANDALONE prüft die gebaute Datei.
import assert from 'node:assert/strict'; import { chromium } from 'playwright'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const hier = path.dirname(fileURLToPath(import.meta.url)), b = await chromium.launch(), fehler = [];
try {
  for (const [w, h] of [[1024, 768], [768, 1024], [390, 844]]) {
    const p = await (await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, reducedMotion: 'reduce' })).newPage();
    p.on('pageerror', e => fehler.push(e.message)); p.on('console', m => m.type() === 'error' && fehler.push(m.text()));
    await p.goto(pathToFileURL(path.join(hier, '../Labor-Expedition.html')).href);
    const bild = async n => process.env.PUG_BILDER && await p.screenshot({ path: `${process.env.PUG_BILDER}/${n}-${w}.png`, fullPage: true });
    const passt = async () => { const r = await p.evaluate(() => ({ breit: document.documentElement.scrollWidth - innerWidth, klein: [...document.querySelectorAll('button')].filter(e => e.offsetParent && (e.offsetWidth < 44 || e.offsetHeight < 44)).map(e => e.textContent) })); assert(r.breit <= 0 && !r.klein.length, JSON.stringify(r)); };
    await p.locator('#blindlos').tap(); await passt(); await bild('fall1');
    const urteil = async (wahl, grund) => { await p.locator(`[data-w="${wahl}"]`).tap(); await p.locator(`[data-g="${grund}"]`).tap(); await p.locator('#b-pruefen').tap(); };
    const farbe = () => p.locator('.reihe').first().locator('.flame').last().evaluate(e => e.style.getPropertyValue('--flame'));
    const elem = async () => ({ '#e23b67': 'li', '#ba9cf7': 'k', '#ffd13c':'na' })[await farbe()];
    await urteil(await elem(), 'sauber'); await p.locator('#b-text').tap();
    await p.getByText('Fall 1 von 3').waitFor(); await p.locator('#lang').tap();
    await p.getByText('Fall 1 von 3').waitFor(); assert(await p.locator('#b-weiter').isVisible());
    await p.locator('#b-weiter').tap(); await passt(); await bild('fall2');
    await urteil('neu', 'schmutz'); await p.getByText('Gut gestoppt').waitFor();
    await urteil(await elem(), 'sauber'); await p.getByText('Fall 2 von 3').waitFor();
    await p.getByText('Wiederholung: neue Kontrolle und neue Teilprobe X.').waitFor();
    await p.locator('#b-text').tap(); await p.getByText('Fall 2 von 3').waitFor();
    assert(await p.locator('#b-weiter').isVisible()); await p.locator('#b-weiter').tap(); await passt();
    await p.getByText('aufgebraucht').waitFor(); assert(await p.locator('[data-w="neu"]').isDisabled());
    await p.locator('#b-text').tap(); await bild('fall3'); await p.getByText('Ist X sicher bekannt?').waitFor();
    await urteil('offen', 'spur'); await p.locator('#b-text').tap(); await p.getByText('Fall 3 von 3').waitFor(); await p.locator('#b-weiter').tap(); await p.getByText('4 von 4').waitFor(); await passt(); await bild('ende');
    await p.locator('#b-zurueck').tap(); await p.locator('#blindlos').waitFor();
    assert.equal(await p.evaluate(() => Object.keys(localStorage).length), 0);
  }
  assert.deepEqual(fehler, []); console.log('Blindprobe-Browsertest bestanden.');
} finally { await b.close(); }
