/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $, $$, rafThrottle, supportsIntersectionObserver } = window.DraGiulia.dom;

  /**
   * Cabeçalho: sombra ao rolar e destaque do item de menu da seção visível.
   */
  function initHeader() {
    const header = $('[data-header]');
    if (!header) return;

    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
    window.addEventListener('scroll', rafThrottle(update), { passive: true });
    update();

    if (!supportsIntersectionObserver()) return;

    const links = $$('[data-nav-link]');
    const byId = new Map(links.map((link) => [link.hash.slice(1), link]));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => link.removeAttribute('aria-current'));
          byId.get(entry.target.id)?.setAttribute('aria-current', 'true');
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );

    $$('main section[id]').forEach((section) => observer.observe(section));
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initHeader = initHeader;
})();
