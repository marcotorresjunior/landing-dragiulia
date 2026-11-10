/**
 * Ponto de entrada. Cada módulo é independente: se um falhar, os outros seguem.
 * Ordem de carregamento (index.html): utils/dom.js → config.js → modules/*.js → main.js.
 */
(function () {
  'use strict';

  const ORDER = [
    'initHeader',
    'initMenu',
    'initReveal',
    'initScrollScenes',
    'initFormatToggle',
    'initChatSteps',
    'initCarousel',
    'initBookingForm',
    'initFaq',
    'initTint',
    'initClosing',
    'initFab',
    'initCopyButtons',
  ];

  const modules = (window.DraGiulia && window.DraGiulia.modules) || {};

  ORDER.forEach((name) => {
    try {
      if (typeof modules[name] === 'function') modules[name]();
    } catch (error) {
      console.error(`[site] falha ao iniciar ${name}:`, error);
    }
  });

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
