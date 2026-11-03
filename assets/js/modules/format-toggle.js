/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $, $$ } = window.DraGiulia.dom;

  /**
   * "Como funciona": alterna entre os painéis Presencial e Online.
   */
  function initFormatToggle() {
    const root = $('[data-format-toggle]');
    if (!root) return;

    const buttons = $$('[data-format]', root);
    const panels = $$('[data-format-panel]', root);

    const select = (format) => {
      buttons.forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.format === format));
      });
      panels.forEach((panel) => {
        const isActive = panel.dataset.formatPanel === format;
        panel.hidden = !isActive;
        panel.classList.toggle('is-entering', isActive);
      });
    };

    buttons.forEach((button) => {
      button.addEventListener('click', () => select(button.dataset.format));
    });
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initFormatToggle = initFormatToggle;
})();
