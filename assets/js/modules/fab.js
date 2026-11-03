/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $, rafThrottle } = window.DraGiulia.dom;

  const SHOW_AFTER_PX = 560;

  /**
   * Botão flutuante do WhatsApp: aparece depois do hero.
   * Enquanto escondido, fica fora da navegação por teclado (visibility: hidden).
   */
  function initFab() {
    const fab = $('[data-fab]');
    if (!fab) return;

    const update = () => fab.classList.toggle('is-visible', window.scrollY > SHOW_AFTER_PX);
    window.addEventListener('scroll', rafThrottle(update), { passive: true });
    update();
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initFab = initFab;
})();
