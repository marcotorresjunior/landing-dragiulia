/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $$, clamp, prefersReducedMotion, rafThrottle, splitWords } = window.DraGiulia.dom;

  /** A frase começa a acender com o topo a 85% da tela e termina 50% de tela depois. */
  const START = 0.85;
  const TRAVEL = 0.5;

  /**
   * Frase-manifesto com fotos no meio do texto (ref. Hoboken Yogi), ligada à rolagem:
   * palavras acendem e fotos crescem na ordem de leitura (--w de 0 a 1 em cada item).
   * Rolar para cima desfaz. Sem JS ou com movimento reduzido, tudo aparece pronto.
   */
  function initStatement() {
    const statements = $$('[data-statement]').map((element) => ({
      element,
      tokens: splitWords(element, 'statement__word'),
    }));
    if (!statements.length) return;

    const update = () => {
      const reduce = prefersReducedMotion();
      const viewport = window.innerHeight || 800;

      statements.forEach(({ element, tokens }) => {
        const top = element.getBoundingClientRect().top;
        if (!reduce && (top > viewport * 1.2 || top < -viewport)) return; // longe da tela
        const progress = reduce ? 1 : clamp((viewport * START - top) / (viewport * TRAVEL));
        tokens.forEach((token, i) => {
          token.style.setProperty('--w', clamp(progress * tokens.length - i).toFixed(3));
        });
      });
    };

    window.addEventListener('scroll', rafThrottle(update), { passive: true });
    window.addEventListener('resize', rafThrottle(update));
    update();
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initStatement = initStatement;
})();
