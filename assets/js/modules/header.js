/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $, $$, rafThrottle, supportsIntersectionObserver } = window.DraGiulia.dom;

  /** A partir de quantos pixels de rolagem o cabeçalho vira pílula. */
  const COMPACT_AFTER_PX = 100;

  /**
   * Cabeçalho redimensionável (ref. Aceternity "Resizable Navbar"):
   * - encolhe para uma pílula flutuante ao rolar (.is-compact);
   * - um fundo desliza até o link sob o mouse ou com foco;
   * - o link da seção visível fica sublinhado (aria-current).
   */
  function initHeader() {
    const header = $('[data-header]');
    if (!header) return;

    const update = () => header.classList.toggle('is-compact', window.scrollY > COMPACT_AFTER_PX);
    window.addEventListener('scroll', rafThrottle(update), { passive: true });
    update();

    initNavHover();
    initActiveLink();
    initBrandFit();
  }

  /**
   * Deixa a linha do CRM com a mesma largura do nome da Dra. (de "Dra." até "Montano").
   * Primeiro ajusta o tamanho da letra (entre 10 e 13px) e depois o espaçamento
   * para fechar a conta. Recalcula quando a fonte carrega e quando a tela muda,
   * e funciona com o número real do CRM, qualquer que seja o tamanho.
   */
  function initBrandFit() {
    const pairs = $$('.brand')
      .map((brand) => [$('.brand__name', brand), $('.brand__meta', brand)])
      .filter(([name, meta]) => name && meta);
    if (!pairs.length) return;

    const textWidth = (element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return range.getBoundingClientRect().width;
    };

    const fit = () => {
      pairs.forEach(([name, meta]) => {
        meta.style.fontSize = '';
        meta.style.letterSpacing = '';
        const target = textWidth(name);
        const width = textWidth(meta);
        if (!target || !width) return;

        const base = parseFloat(getComputedStyle(meta).fontSize);
        const size = Math.min(13, Math.max(10, (base * target) / width));
        meta.style.fontSize = `${size.toFixed(2)}px`;

        const gaps = Math.max(meta.textContent.trim().length - 1, 1);
        const spacing = (target - textWidth(meta)) / gaps;
        meta.style.letterSpacing = `${Math.min(2, Math.max(-0.6, spacing)).toFixed(3)}px`;
      });
    };

    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', rafThrottle(fit));
  }

  /** Fundo que desliza entre os links do menu. */
  function initNavHover() {
    const nav = $('[data-nav]');
    const pill = nav && $('.site-nav__hover', nav);
    if (!nav || !pill) return;

    const moveTo = (link) => {
      // Primeira aparição: surge no lugar, sem deslizar de onde estava antes
      pill.classList.toggle('is-moving', pill.classList.contains('is-on'));
      pill.style.setProperty('--hover-x', `${link.offsetLeft}px`);
      pill.style.setProperty('--hover-y', `${link.offsetTop}px`);
      pill.style.setProperty('--hover-w', `${link.offsetWidth}px`);
      pill.style.setProperty('--hover-h', `${link.offsetHeight}px`);
      pill.classList.add('is-on');
    };
    const hide = () => pill.classList.remove('is-on', 'is-moving');

    $$('.site-nav__link', nav).forEach((link) => {
      link.addEventListener('pointerenter', () => moveTo(link));
      link.addEventListener('focus', () => {
        if (link.matches(':focus-visible')) moveTo(link);
      });
    });
    nav.addEventListener('pointerleave', hide);
    nav.addEventListener('focusout', (event) => {
      if (!nav.contains(event.relatedTarget)) hide();
    });
  }

  /** Destaque do item de menu da seção visível. */
  function initActiveLink() {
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
