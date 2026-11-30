// Vérification automatique de la présentation (Playwright).
// Usage : node outils/verifier.js
// Vérifie : erreurs JavaScript, concordance narration / script automatique,
// clés de pauses valides, débordement des diapositives à plusieurs tailles d'écran.
// Produit aussi narration.md (tout le texte de Pixel et de Puce, pour relecture).
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const FILE = 'file://' + path.resolve(__dirname, '..', 'index.html');

(async () => {
  const b = await chromium.launch();
  let ok = true;

  // 1. Cohérence du contenu
  const p = await b.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(FILE);
  await p.waitForTimeout(500);
  const c = await p.evaluate(() => ({
    n: N,
    beats: BEATS.length === N && RESETS.length === N && BEATS.every((x, i) => x.length === CONTENU.narration[i].length),
    pausesInvalides: Object.keys(PAUSES).filter(k => { const [s, i] = k.split(':').map(Number); return !CONTENU.narration[s] || !CONTENU.narration[s][i]; }),
    version: (document.querySelector('.pill.ver') || {}).textContent,
    md: CONTENU.narration.map((sl, i) => '## ' + (i + 1) + '. ' + slides[i].dataset.title + '\n\n' + sl.map((t, k) => (t.startsWith('Puce') ? '- **Puce** : ' + t.replace(/^Puce\s*:\s*/, '') : '- **Pixel** : ' + t)).join('\n')).join('\n\n')
  }));
  console.log('Version :', c.version, '| diapositives :', c.n);
  console.log('Narration et script automatique concordent :', c.beats);
  console.log('Clés de pauses invalides :', c.pausesInvalides.length ? c.pausesInvalides.join(', ') : 'aucune');
  if (!c.beats || c.pausesInvalides.length) ok = false;
  fs.writeFileSync(path.resolve(__dirname, '..', 'narration.md'),
    '# Narration de la présentation\n\nTexte lu par Pixel (narrateur) et Puce (co-animatrice), diapositive par diapositive. Fichier généré par `node outils/verifier.js` : ne pas modifier à la main, modifier `CONTENU.narration` dans `index.html`.\n\n' + c.md + '\n');
  await p.close();

  // 2. Débordement à plusieurs tailles d'écran
  for (const [w, h] of [[1920, 1080], [1366, 768], [1280, 650], [1024, 640], [1280, 560]]) {
    const q = await b.newPage({ viewport: { width: w, height: h } });
    q.on('pageerror', e => errs.push(e.message));
    await q.goto(FILE); await q.waitForTimeout(500);
    const r = await q.evaluate(() => {
      Intro.active = false; const wEl = document.getElementById('warn'); if (wEl) wEl.remove();
      Fit.set(1); const out = []; const curEl = slides[cur];
      slides.forEach((sl, i) => {
        if (sl !== curEl) { curEl.classList.remove('active'); sl.classList.add('active'); }
        const d = sl.scrollHeight - sl.clientHeight; if (d > 2) out.push((i + 1) + ':' + d + 'px');
        if (sl !== curEl) { sl.classList.remove('active'); curEl.classList.add('active'); }
      });
      return out;
    });
    console.log(`${w}x${h} : diapositives qui dépassent (avant ajustement automatique) : ${r.length ? r.join(' ') : 'aucune'}`);
    await q.close();
  }

  console.log('Erreurs JavaScript :', errs.length ? errs.join(' | ') : 'aucune');
  if (errs.length) ok = false;
  console.log(ok ? '\n✔ Tout est conforme.' : '\n✘ À corriger.');
  console.log('narration.md régénéré.');
  await b.close();
  process.exit(ok ? 0 : 1);
})();
