/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $, $$ } = window.DraGiulia.dom;

  /**
   * Dúvidas: usa <details name="faq"> (acordeão exclusivo nativo).
   * Este módulo só garante o comportamento "abrir uma fecha as outras" em
   * navegadores que ainda não suportam o atributo name em <details>.
   */
  function initFaq() {
    const root = $('[data-faq]');
    if (!root) return;

    const items = $$('details', root);
    items.forEach((item) => {
      item.addEventListener('toggle', () => {
        if (!item.open) return;
        items.forEach((other) => {
          if (other !== item && other.open) other.open = false;
        });
      });
    });
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initFaq = initFaq;
})();
