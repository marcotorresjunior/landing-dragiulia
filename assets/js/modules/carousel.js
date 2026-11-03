/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $ } = window.DraGiulia.dom;

  /**
   * Avaliações: setas anterior/próxima e contador "1/6".
   * A faixa também desliza com o dedo, o trackpad e as setas do teclado (foco nela).
   */
  function initCarousel() {
    const track = $('[data-carousel]');
    const prev = $('[data-carousel-prev]');
    const next = $('[data-carousel-next]');
    const count = $('[data-carousel-count]');
    if (!track) return;

    const items = Array.from(track.children);
    let index = 0;

    const render = () => {
      if (count) count.textContent = `${index + 1}/${items.length}`;
    };

    const goTo = (target) => {
      index = (target + items.length) % items.length;
      track.scrollTo({ left: items[index].offsetLeft - track.offsetLeft, behavior: 'smooth' });
      render();
    };

    prev?.addEventListener('click', () => goTo(index - 1));
    next?.addEventListener('click', () => goTo(index + 1));

    // Mantém o contador certo quando a pessoa desliza com o dedo
    let timer = 0;
    track.addEventListener(
      'scroll',
      () => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          const nearest = items.reduce(
            (best, item, i) => {
              const distance = Math.abs(item.offsetLeft - track.offsetLeft - track.scrollLeft);
              return distance < best.distance ? { i, distance } : best;
            },
            { i: 0, distance: Infinity },
          );
          index = nearest.i;
          render();
        }, 120);
      },
      { passive: true },
    );

    render();
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initCarousel = initCarousel;
})();
