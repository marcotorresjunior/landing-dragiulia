/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $, $$, clamp, prefersReducedMotion, rafThrottle, splitWords } = window.DraGiulia.dom;

  /** Distância (fração da altura da tela) que cada bloco leva para entrar por completo. */
  const BLOCK_TRAVEL = 0.3;
  /** A frase acende ao longo de uma distância maior, palavra por palavra. */
  const QUOTE_TRAVEL = 0.45;

  /**
   * Fechamento (pico da página), ligado à rolagem:
   * - cada [data-scrub] entra (--p de 0 a 1) conforme sobe na tela;
   * - a frase acende palavra por palavra (--w em cada palavra).
   * Rolar para cima desfaz tudo. Nada prende a rolagem.
   */
  function initClosing() {
    const section = $('[data-closing]');
    if (!section) return;
    const quote = $('[data-quote]', section);
    const blocks = $$('[data-scrub]', section);

    // Divide a frase em palavras (o texto original continua no HTML para quem não roda JS)
    const words = quote ? splitWords(quote, 'closing__word') : [];

    const update = () => {
      const reduce = prefersReducedMotion();
      const viewport = window.innerHeight || 800;
      const rect = section.getBoundingClientRect();
      if (!reduce && (rect.bottom < 0 || rect.top > viewport)) return; // fora da tela

      blocks.forEach((block) => {
        const top = block.getBoundingClientRect().top;
        const p = reduce ? 1 : clamp((viewport * 0.92 - top) / (viewport * BLOCK_TRAVEL));
        block.style.setProperty('--p', p.toFixed(3));
      });

      if (!quote) return;
      const q = reduce
        ? 1
        : clamp((viewport * 0.9 - quote.getBoundingClientRect().top) / (viewport * QUOTE_TRAVEL));
      words.forEach((word, i) => {
        word.style.setProperty('--w', clamp(q * words.length - i).toFixed(3));
      });
    };

    window.addEventListener('scroll', rafThrottle(update), { passive: true });
    window.addEventListener('resize', rafThrottle(update));
    update();
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initClosing = initClosing;
})();
