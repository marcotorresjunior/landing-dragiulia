/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { $$ } = window.DraGiulia.dom;

  const FEEDBACK_MS = 2000;

  /**
   * Botões [data-copy]: copiam o texto e confirmam por 2 segundos.
   */
  function initCopyButtons() {
    $$('[data-copy]').forEach((button) => {
      const label = button.textContent;
      button.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(button.dataset.copy);
          button.textContent = 'Endereço copiado ✓';
        } catch {
          button.textContent = 'Não foi possível copiar';
        }
        window.setTimeout(() => {
          button.textContent = label;
        }, FEEDBACK_MS);
      });
    });
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initCopyButtons = initCopyButtons;
})();
