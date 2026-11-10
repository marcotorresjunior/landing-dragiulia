/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $, clamp, prefersReducedMotion, rafThrottle } = window.DraGiulia.dom;

  /**
   * Cena ligada à rolagem do hero: profundidade em camadas (--hero-progress, de 0 a 1).
   * ("Como funciona" tem módulo próprio: chat-steps.js.)
   */
  function initScrollScenes() {
    const hero = $('[data-hero]');
    if (!hero) return;

    let lastValue = '';
    const update = () => {
      const rect = hero.getBoundingClientRect();
      if (rect.bottom < 0) return;
      const value = (prefersReducedMotion() ? 0 : clamp(-rect.top / Math.max(rect.height, 1))).toFixed(3);
      if (value === lastValue) return;
      lastValue = value;
      hero.style.setProperty('--hero-progress', value);
    };

    window.addEventListener('scroll', rafThrottle(update), { passive: true });
    window.addEventListener('resize', rafThrottle(update));
    update();
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initScrollScenes = initScrollScenes;
})();
