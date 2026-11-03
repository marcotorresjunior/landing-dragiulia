/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $, $$, clamp, prefersReducedMotion, rafThrottle } = window.DraGiulia.dom;

  /**
   * Cenas ligadas à rolagem:
   * - Hero: profundidade em camadas (--hero-progress, de 0 a 1).
   * - Como funciona: a linha que liga os passos se preenche (--steps-progress)
   *   e cada círculo acende quando a linha chega nele.
   */
  function initScrollScenes() {
    const hero = $('[data-hero]');
    const steps = $('[data-steps]');
    const stepItems = steps ? $$('.step', steps) : [];

    const update = () => {
      const reduce = prefersReducedMotion();
      const viewport = window.innerHeight || 800;

      if (hero) {
        const rect = hero.getBoundingClientRect();
        const progress = reduce ? 0 : clamp(-rect.top / Math.max(rect.height, 1));
        hero.style.setProperty('--hero-progress', progress.toFixed(3));
      }

      if (steps) {
        const rect = steps.getBoundingClientRect();
        const progress = reduce ? 1 : clamp((viewport * 0.85 - rect.top) / (viewport * 0.4));
        steps.style.setProperty('--steps-progress', progress.toFixed(3));
        const last = Math.max(stepItems.length - 1, 1);
        stepItems.forEach((item, index) => {
          item.classList.toggle('is-lit', progress >= index / last - 0.001);
        });
      }
    };

    window.addEventListener('scroll', rafThrottle(update), { passive: true });
    window.addEventListener('resize', rafThrottle(update));
    update();
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initScrollScenes = initScrollScenes;
})();
