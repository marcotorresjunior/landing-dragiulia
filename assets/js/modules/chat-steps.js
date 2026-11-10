/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $, $$, rafThrottle } = window.DraGiulia.dom;

  /** Passos de rolagem que sobram no fim, com tudo pronto (igual ao 4.7 do CSS). */
  const HOLD_STEPS = 0.7;
  /** Cada passo entra meio passo antes de a cena "travar" na tela. */
  const LEAD = 0.5;

  /**
   * "Como funciona" como conversa de WhatsApp.
   * O celular e a lista de passos ficam parados lado a lado (sticky). Conforme a
   * rolagem avança, cada passo entra no seu lugar da pilha e as mensagens dele
   * aparecem no celular, uma a uma. Rolar para cima desfaz, na ordem inversa.
   */
  function initChatSteps() {
    const root = $('[data-chat-steps]');
    if (!root) return;

    const visual = $('.chat-steps__visual', root);
    const list = $('.chat-steps__list', root);
    const steps = $$('[data-chat-step]', root);
    const messages = $$('[data-step-msg]', root);
    const byStep = steps.map((_, index) => messages.filter((msg) => Number(msg.dataset.stepMsg) === index));
    const singleColumn = window.matchMedia('(max-width: 899px)');

    // Medidas que só mudam com o tamanho da tela
    let stickyTop = 0;
    let travel = 1;
    const measure = () => {
      stickyTop = parseFloat(getComputedStyle(visual).top) || 0;
      const parked = singleColumn.matches ? visual.offsetHeight + list.offsetHeight : visual.offsetHeight;
      travel = Math.max((root.offsetHeight - parked) / (steps.length + HOLD_STEPS), 1);
    };

    const update = () => {
      const top = root.getBoundingClientRect().top;
      const viewport = window.innerHeight || 800;
      if (top > viewport * 1.5 || top + root.offsetHeight < -viewport) return;

      // u: quantos "passos" de rolagem já se andou desde que a cena travou
      const u = (stickyTop - top) / travel + LEAD;
      const active = Math.min(Math.floor(u), steps.length - 1);

      steps.forEach((step, index) => {
        step.classList.toggle('is-shown', u >= index);
        step.classList.toggle('is-active', index === active);
        step.classList.toggle('is-done', index < active);
      });

      byStep.forEach((group, index) => {
        group.forEach((msg, order) => {
          msg.classList.toggle('is-shown', u >= index + (order / group.length) * 0.8);
        });
      });
    };

    window.addEventListener('scroll', rafThrottle(update), { passive: true });
    window.addEventListener(
      'resize',
      rafThrottle(() => {
        measure();
        update();
      }),
    );
    measure();
    update();
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initChatSteps = initChatSteps;
})();
