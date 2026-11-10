/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $, $$ } = window.DraGiulia.dom;

  /**
   * Menu em gaveta para telas estreitas, sobre um <dialog> nativo:
   * showModal() já prende o foco, fecha com Esc e devolve o foco ao botão.
   * Fecha também ao tocar num link ou fora do painel (no fundo desfocado).
   */
  function initMenu() {
    const drawer = $('[data-menu]');
    const openButton = $('[data-menu-open]');
    if (!drawer || !openButton || typeof drawer.showModal !== 'function') return;

    const setExpanded = (value) => openButton.setAttribute('aria-expanded', String(value));

    openButton.addEventListener('click', () => {
      drawer.showModal();
      setExpanded(true);
    });

    $('[data-menu-close]', drawer)?.addEventListener('click', () => drawer.close());

    // Toque no fundo: o clique cai no próprio <dialog>, fora do painel
    drawer.addEventListener('click', (event) => {
      if (event.target === drawer) drawer.close();
    });

    // Link âncora: fecha antes de rolar, para a rolagem não ficar presa no modal
    $$('a[href^="#"]', drawer).forEach((link) => {
      link.addEventListener('click', () => drawer.close());
    });

    drawer.addEventListener('close', () => setExpanded(false));

    // Se a tela crescer com a gaveta aberta (girar o tablet), fecha
    window.matchMedia('(min-width: 1041px)').addEventListener('change', (event) => {
      if (event.matches && drawer.open) drawer.close();
    });
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initMenu = initMenu;
})();
