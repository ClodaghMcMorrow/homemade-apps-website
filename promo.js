// Homemade Apps — "free until 30 December 2026" banner.
// Shows on the home page and the four paid apps' pages, follows the language
// switcher, and removes itself from 31 December, when the prices return.

(function () {
  if (Date.now() >= new Date(2026, 11, 31).getTime()) return;

  // [one app, all four apps]; {app} is the app's name.
  const TEXT = {
    en: ['{app} is free until 30 December!', 'Breathing, Charades, Drawings and Pyramid are free until 30 December!'],
    fr: ['{app} est gratuite jusqu’au 30 décembre !', 'Breathing, Charades, Drawings et Pyramid sont gratuites jusqu’au 30 décembre !'],
    de: ['{app} ist bis zum 30. Dezember kostenlos!', 'Breathing, Charades, Drawings und Pyramid sind bis zum 30. Dezember kostenlos!'],
    es: ['¡{app} es gratis hasta el 30 de diciembre!', '¡Breathing, Charades, Drawings y Pyramid son gratis hasta el 30 de diciembre!'],
    it: ['{app} è gratis fino al 30 dicembre!', 'Breathing, Charades, Drawings e Pyramid sono gratis fino al 30 dicembre!'],
    pt: ['{app} está grátis até 30 de dezembro!', 'Breathing, Charades, Drawings e Pyramid estão grátis até 30 de dezembro!'],
    zh: ['{app} 限时免费，截至 12 月 30 日！', 'Breathing、Charades、Drawings 和 Pyramid 限时免费，截至 12 月 30 日！'],
    ja: ['{app} は12月30日まで無料！', 'Breathing、Charades、Drawings、Pyramid は12月30日まで無料！'],
    ko: ['{app} 앱이 12월 30일까지 무료입니다!', 'Breathing, Charades, Drawings, Pyramid 앱이 12월 30일까지 무료입니다!'],
    hi: ['{app} 30 दिसंबर तक मुफ़्त है!', 'Breathing, Charades, Drawings और Pyramid 30 दिसंबर तक मुफ़्त हैं!'],
    ar: ['تطبيق {app} مجاني حتى 30 ديسمبر!', 'تطبيقات Breathing وCharades وDrawings وPyramid مجانية حتى 30 ديسمبر!']
  };
  const APPS = { breathing: 'Breathing', charades: 'Charades', drawings: 'Drawings', clues: 'Pyramid' };

  const root = document.documentElement;
  const page = root.getAttribute('data-page');
  if (page !== 'home' && !APPS[page]) return;

  document.addEventListener('DOMContentLoaded', function () {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const banner = document.createElement('p');
    banner.className = 'promo-banner';
    header.insertAdjacentElement('afterend', banner);

    function render() {
      const t = TEXT[root.getAttribute('lang')] || TEXT.en;
      banner.textContent = page === 'home' ? t[1] : t[0].replace('{app}', APPS[page]);
    }
    render();
    new MutationObserver(render).observe(root, { attributes: true, attributeFilter: ['lang'] });
  });
})();
