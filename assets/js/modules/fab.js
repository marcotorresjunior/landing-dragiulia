/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $, clamp, rafThrottle } = window.DraGiulia.dom;

  const SHOW_AFTER_PX = 560;
  /** Distância do anel de progresso até a borda do botão e espessura do traço (px). */
  const RING_GAP = 5;
  const RING_STROKE = 2;

  /**
   * Botão flutuante do WhatsApp: aparece depois do hero.
   * Enquanto escondido, fica fora da navegação por teclado (visibility: hidden).
   * Um anel em volta do botão se completa conforme a página é rolada.
   */
  function initFab() {
    const fab = $('[data-fab]');
    if (!fab) return;
    const ring = $('.fab__progress', fab);
    const rects = ring ? Array.from(ring.querySelectorAll('rect')) : [];
    const bar = $('.fab__progress-bar', fab);

    // O anel acompanha o formato do botão (pílula no computador, círculo no celular)
    const fitRing = () => {
      if (!ring) return;
      const width = fab.offsetWidth + RING_GAP * 2;
      const height = fab.offsetHeight + RING_GAP * 2;
      ring.setAttribute('viewBox', `0 0 ${width} ${height}`);
      ring.setAttribute('width', String(width));
      ring.setAttribute('height', String(height));
      const inset = RING_STROKE / 2;
      rects.forEach((rect) => {
        rect.setAttribute('x', String(inset));
        rect.setAttribute('y', String(inset));
        rect.setAttribute('width', String(width - RING_STROKE));
        rect.setAttribute('height', String(height - RING_STROKE));
        rect.setAttribute('rx', String((height - RING_STROKE) / 2));
      });
    };

    const update = () => {
      fab.classList.toggle('is-visible', window.scrollY > SHOW_AFTER_PX);
      if (!bar) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? clamp(window.scrollY / scrollable) : 0;
      bar.style.strokeDashoffset = String(100 - progress * 100);
    };

    window.addEventListener('scroll', rafThrottle(update), { passive: true });
    window.addEventListener(
      'resize',
      rafThrottle(() => {
        fitRing();
        update();
      }),
    );
    fitRing();
    update();
    // A largura do rótulo muda quando a fonte termina de carregar
    document.fonts?.ready.then(fitRing);
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initFab = initFab;
})();
