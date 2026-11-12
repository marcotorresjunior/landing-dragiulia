/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $, prefersReducedMotion, supportsIntersectionObserver } = window.DraGiulia.dom;

  /** Velocidade da passagem contínua (px por segundo). */
  const SPEED = 32;

  /**
   * Avaliações: os cards passam continuamente (como uma esteira), em loop sem
   * emenda (os cards são duplicados; a cópia fica escondida de leitores de tela).
   * As setas aceleram até o card seguinte e a passagem continua dali; o texto "Avaliação N de 10" é anunciado a leitores
   * de tela. A passagem para com o mouse sobre os cards, com foco na faixa,
   * fora da tela, com a aba escondida e com movimento reduzido.
   */
  function initCarousel() {
    const track = $('[data-carousel]');
    const prev = $('[data-carousel-prev]');
    const next = $('[data-carousel-next]');
    const count = $('[data-carousel-count]');
    const bar = $('[data-carousel-bar]');
    if (!track) return;

    const items = Array.from(track.children);
    const total = items.length;

    // Cópia dos cards para o loop contínuo
    const clones = items.map((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.setAttribute('inert', '');
      track.append(clone);
      return clone;
    });
    const all = [...items, ...clones];

    // Posição pela tela (offsetLeft muda de referência com o contain: paint da faixa)
    const positionOf = (item) =>
      track.scrollLeft + item.getBoundingClientRect().left - track.getBoundingClientRect().left;
    let loopWidth = 0;
    let step = 1;
    const measure = () => {
      const saved = track.scrollLeft;
      loopWidth = positionOf(clones[0]) - positionOf(items[0]);
      step = total > 1 ? positionOf(items[1]) - positionOf(items[0]) : 1;
      track.scrollLeft = saved;
    };

    let pos = 0; // posição em ponto flutuante (scrollLeft arredonda)
    const currentIndex = () => Math.round(track.scrollLeft / step) % total;

    let shown = -1;
    const render = () => {
      const index = currentIndex();
      if (index === shown) return;
      shown = index;
      if (count) count.textContent = `Avaliação ${index + 1} de ${total}`;
      if (bar) bar.style.setProperty('--carousel-progress', String((index + 1) / total));
    };

    // ---------- Passagem contínua ----------
    let hovered = false;
    let focused = false;
    let onScreen = false;
    let holdUntil = 0; // pausa curta só quando a pessoa desliza a faixa por conta própria
    let last = 0;
    let boost = null; // { from, to, start }: aceleração até o próximo card (setas)
    let writing = false; // distingue a rolagem feita pelo script da feita pela pessoa

    const canGlide = () =>
      !hovered &&
      !focused &&
      onScreen &&
      !document.hidden &&
      !prefersReducedMotion() &&
      performance.now() > holdUntil;

    const BOOST_MS = 650;
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    const frame = (now) => {
      const dt = last ? Math.min(now - last, 64) : 0;
      last = now;

      if (boost) {
        // Seta: acelera até o card seguinte e emenda direto na passagem contínua
        const t = Math.min((now - boost.start) / BOOST_MS, 1);
        pos = boost.from + (boost.to - boost.from) * easeOut(t);
        if (t >= 1) boost = null;
      } else if (canGlide() && loopWidth > 0) {
        pos += (SPEED * dt) / 1000;
      }

      if (loopWidth > 0) {
        if (pos >= loopWidth) {
          pos -= loopWidth;
          if (boost) {
            boost.from -= loopWidth;
            boost.to -= loopWidth;
          }
        }
        if (Math.abs(track.scrollLeft - pos) >= 0.5) {
          writing = true;
          track.scrollLeft = pos;
        }
      }
      render();
      window.requestAnimationFrame(frame);
    };

    const jump = (direction) => {
      let from = pos;
      let to = (Math.floor(pos / step + (direction > 0 ? 1 : 0) + 0.001) + (direction > 0 ? 0 : -1)) * step;
      if (direction < 0 && from - to < step * 0.25) to -= step; // já quase encaixado: volta um card inteiro
      if (to < 0) {
        from += loopWidth;
        to += loopWidth;
      }
      boost = { from, to, start: performance.now() };
    };

    prev?.addEventListener('click', () => jump(-1));
    next?.addEventListener('click', () => jump(1));

    // A faixa fica sem encaixe enquanto o script controla a rolagem
    track.classList.add('is-gliding');

    // Rolagem feita pela pessoa (dedo, rodinha, teclado): segue de onde ela parou
    track.addEventListener(
      'scroll',
      () => {
        if (writing) {
          writing = false;
          return;
        }
        boost = null;
        pos = track.scrollLeft % (loopWidth || 1);
        holdUntil = performance.now() + 1500;
      },
      { passive: true },
    );

    track.addEventListener('pointerenter', () => (hovered = true));
    track.addEventListener('pointerleave', () => (hovered = false));
    track.addEventListener('focusin', () => (focused = true));
    track.addEventListener('focusout', () => (focused = false));

    if (supportsIntersectionObserver()) {
      new IntersectionObserver(
        ([entry]) => {
          onScreen = entry.isIntersecting;
        },
        { threshold: 0.2 },
      ).observe(track);
    } else {
      onScreen = true;
    }

    measure();
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    window.requestAnimationFrame(frame);
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initCarousel = initCarousel;
})();
