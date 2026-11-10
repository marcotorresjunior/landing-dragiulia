/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $, $$, prefersReducedMotion } = window.DraGiulia.dom;

  const OPEN_MS = 550;
  const CLOSE_MS = 320;
  /** Mola com um leve "passar do ponto", igual a --ease-bounce. */
  const BOUNCE = 'cubic-bezier(0.34, 1.45, 0.64, 1)';
  const SMOOTH = 'cubic-bezier(0.2, 0, 0, 1)';

  /**
   * Dúvidas: acordeão "bouncy" sobre <details> nativo.
   * Sem JS (ou com movimento reduzido), o <details name="faq"> funciona sozinho.
   * Com JS, este módulo anima a altura da resposta e fecha a anterior com
   * animação (por isso tira o name, que fecharia a outra de uma vez).
   * Os cantos e os respiros entre os itens são CSS (sections.css).
   */
  function initFaq() {
    const root = $('[data-faq]');
    if (!root) return;

    const items = $$('details', root);
    items.forEach((item) => item.removeAttribute('name'));

    const animateHeight = (answer, from, to, duration, easing) => {
      answer.getAnimations().forEach((animation) => animation.cancel());
      return answer.animate(
        [
          { height: `${from}px`, opacity: from ? 1 : 0 },
          { height: `${to}px`, opacity: to ? 1 : 0 },
        ],
        { duration, easing },
      );
    };

    const close = (item) => {
      const answer = $('.faq__answer', item);
      item.classList.add('is-closing');
      if (prefersReducedMotion() || !answer.animate) {
        item.open = false;
        item.classList.remove('is-closing');
        return;
      }
      const animation = animateHeight(answer, answer.offsetHeight, 0, CLOSE_MS, SMOOTH);
      animation.onfinish = () => {
        // Só fecha de fato se ninguém reabriu no meio da animação
        if (item.classList.contains('is-closing')) {
          item.open = false;
          item.classList.remove('is-closing');
        }
      };
    };

    const open = (item) => {
      items.forEach((other) => {
        if (other !== item && other.open && !other.classList.contains('is-closing')) close(other);
      });
      const answer = $('.faq__answer', item);
      const start = item.open ? answer.offsetHeight : 0; // reabrindo no meio do fechamento
      item.classList.remove('is-closing');
      item.open = true;
      if (prefersReducedMotion() || !answer.animate) return;
      animateHeight(answer, start, answer.scrollHeight, OPEN_MS, BOUNCE);
    };

    items.forEach((item) => {
      $('summary', item).addEventListener('click', (event) => {
        event.preventDefault();
        if (item.open && !item.classList.contains('is-closing')) close(item);
        else open(item);
      });
    });
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initFaq = initFaq;
})();
