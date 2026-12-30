// Pelihallin ja pelien nimettömät tilastot GoatCounterissa: mitä pelataan, kuinka kauan ja miten.
// Laitteelle ei tallenneta mitään, eikä nimiä, pelikoodeja tai muita tunnisteita lähetetä.
// TILI on GoatCounter-osoitteen alkuosa: https://TILI.goatcounter.com. Kun se on tyhjä, mitään ei lähetetä.
(() => {
  const TILI = 'kajoster';
  const NIMET = {pelihalli: 'Pelihalli', pierupeli: 'Pierupeli', kickboxing: 'Kick Boxing', pierushakki: 'Pierushakki', juhlapeli: 'Juhlapeli', urheilupelit: 'Urheilupelit'};
  const osa = location.pathname.split('/')[1], peli = NIMET[osa.toLowerCase()] || osa;
  // Vain oikea sivusto lasketaan. Testit ja robotit (webdriver) jäävät pois.
  if (!TILI || !peli || location.hostname !== 'pierupojat.fi' || navigator.webdriver) return;

  // kerran: sama laite lasketaan vain kerran noin kahdeksassa tunnissa. Muuten jokainen kerta lasketaan.
  const laheta = (mita, kerran) => {
    try {
      const q = new URLSearchParams({p: `${peli}: ${mita}`, e: 'true', s: screen.width, rnd: Math.random().toString(36).slice(2, 8)}); if (!kerran) q.set('ns', 'true');
      navigator.sendBeacon(`https://${TILI}.goatcounter.com/count?${q}`);
    } catch { /* tilasto ei saa koskaan haitata peliä */ }
  };
  // Pelit kertovat tällä, miten pelataan: window.tilasto?.('yksin')
  window.tilasto = mita => laheta(String(mita).slice(0, 80));
  laheta('kävijät', true);
  if (peli === 'Pelihalli') return; // hallissa ei lasketa aikaa, koska peli voi olla auki sen päällä

  // Jokainen "minuutit"-merkintä on yksi pelattu minuutti. Aika kuluu vain, kun peli on näkyvissä ja siihen on koskettu 3 minuutin sisällä.
  let koskettu = performance.now(), ennen = koskettu, aika = 30; // alku 30 s pyöristää lähimpään minuuttiin
  for (const t of ['pointerdown', 'pointermove', 'touchstart', 'keydown']) addEventListener(t, () => { koskettu = performance.now(); }, {capture: true, passive: true});
  setInterval(() => {
    const t = performance.now(), dt = Math.min(10, (t - ennen) / 1000); ennen = t;
    if (document.hidden || t - koskettu > 180000) return;
    if ((aika += dt) >= 60) { aika -= 60; laheta('minuutit'); }
  }, 5000);
})();
