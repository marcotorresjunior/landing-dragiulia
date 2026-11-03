/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { BEAT_MS } = window.DraGiulia.config;
  const { $, $$, prefersReducedMotion, supportsIntersectionObserver } = window.DraGiulia.dom;

  const MAX_BLUR_PX = 6;
  const DUB_OFFSET_MS = 180; // segunda batida do "tum-tum"

  /**
   * Fechamento (pico da página) — assinatura "ritmo de repouso".
   * Quando a seção entra na tela, o retrato bate a 60 bpm e a frase acende
   * duas palavras por batida, ficando mais nítida a cada batida. Depois o
   * texto, a assinatura, a linha, o convite e o botão entram em sequência.
   */
  function initClosing() {
    const section = $('[data-closing]');
    const quote = $('[data-quote]', section || document);
    const heart = $('[data-heart]', section || document);
    if (!section || !quote || !heart) return;

    // Divide a frase em palavras (o texto original continua no HTML para quem não roda JS)
    const words = quote.textContent.trim().split(/\s+/);
    quote.textContent = '';
    words.forEach((word, i) => {
      const span = document.createElement('span');
      span.className = 'closing__word';
      span.textContent = word;
      quote.append(span);
      if (i < words.length - 1) quote.append(' ');
    });
    const spans = $$('.closing__word', quote);

    const resolveNow = () => {
      spans.forEach((span) => span.classList.add('is-on'));
      section.classList.add('is-resolved');
    };

    if (!supportsIntersectionObserver()) {
      resolveNow();
      return;
    }

    const play = () => {
      if (prefersReducedMotion()) {
        resolveNow();
        return;
      }
      const beats = Math.ceil(spans.length / 2);
      heart.style.setProperty('--beats', beats);
      heart.classList.add('is-beating');

      for (let b = 0; b < beats; b += 1) {
        window.setTimeout(() => {
          const blur = MAX_BLUR_PX * (1 - (b + 1) / beats);
          quote.style.setProperty('--quote-blur', `${blur.toFixed(2)}px`);
        }, b * BEAT_MS);
      }

      spans.forEach((span, i) => {
        const delay = Math.floor(i / 2) * BEAT_MS + (i % 2) * DUB_OFFSET_MS;
        window.setTimeout(() => span.classList.add('is-on'), delay);
      });

      window.setTimeout(() => section.classList.add('is-resolved'), beats * BEAT_MS + 200);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        play();
      },
      { threshold: 0.35 },
    );
    observer.observe(section);
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initClosing = initClosing;
})();
