/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $, rafThrottle } = window.DraGiulia.dom;

  /**
   * Fundo que muda de cor ao chegar no agendamento (ref. Hoboken Yogi).
   * Com JS, a seção [data-tint] e a seguinte ficam transparentes e o fundo da
   * página passa para o bege enquanto o agendamento ocupa a tela. Ao sair,
   * para cima ou para baixo, volta ao claro. Sem JS, o agendamento mantém o
   * bege fixo de sempre.
   */
  function initTint() {
    const zone = $('[data-tint]');
    if (!zone) return;
    const root = document.documentElement;
    root.classList.add('has-tint');

    const update = () => {
      const viewport = window.innerHeight || 800;
      const rect = zone.getBoundingClientRect();
      // Ativa quando o topo passa de 75% da tela e enquanto o fim estiver abaixo de 35%
      const active = rect.top < viewport * 0.75 && rect.bottom > viewport * 0.35;
      root.classList.toggle('is-tinted', active);
    };

    window.addEventListener('scroll', rafThrottle(update), { passive: true });
    window.addEventListener('resize', rafThrottle(update));
    update();
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initTint = initTint;
})();
