/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $$, supportsIntersectionObserver } = window.DraGiulia.dom;

  const STAGGER_MS = 120;
  const MAX_STAGGER_STEPS = 4;
  const SETTLE_MS = 2600;

  /**
   * Entrada dos blocos ao aparecer na tela.
   * - [data-reveal]: o elemento entra sozinho, em sequência dentro da sua seção.
   * - [data-reveal-group]: o grupo controla a cascata dos filhos (via --n).
   * Os estados escondidos só existem com .has-motion no <html>, então sem JS nada some.
   */
  function initReveal() {
    if (!supportsIntersectionObserver()) return;

    // Ordem de entrada dentro de cada seção
    $$('main section').forEach((section) => {
      $$('[data-reveal]', section).forEach((el, index) => {
        el.style.setProperty('--reveal-delay', `${Math.min(index, MAX_STAGGER_STEPS) * STAGGER_MS}ms`);
      });
    });

    // Índice de cada filho para a cascata dos grupos
    $$('[data-reveal-group]').forEach((group) => {
      const children = group.classList.contains('booking') ? [] : Array.from(group.children);
      children.forEach((child, index) => child.style.setProperty('--n', index));
    });
    $$('.booking__options').forEach((options) => {
      Array.from(options.children).forEach((child, index) => child.style.setProperty('--n', index));
    });

    document.documentElement.classList.add('has-motion');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target;
          target.classList.add('is-in');
          observer.unobserve(target);
          // Depois da cascata, remove os atrasos para hover/clique responderem na hora
          if (target.hasAttribute('data-reveal-group')) {
            window.setTimeout(() => target.classList.add('is-settled'), SETTLE_MS);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );

    $$('[data-reveal], [data-reveal-group]').forEach((el) => observer.observe(el));
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initReveal = initReveal;
})();
