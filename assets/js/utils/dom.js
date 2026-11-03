/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  /** Pequenos utilitários de DOM e de preferências do usuário. */

  const $ = (selector, root = document) => root.querySelector(selector);

  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const supportsIntersectionObserver = () => 'IntersectionObserver' in window;

  /**
   * Agenda trabalho de rolagem em requestAnimationFrame (no máximo uma vez por quadro).
   * @param {() => void} callback
   * @returns {() => void} função para registrar no evento de scroll
   */
  const rafThrottle = (callback) => {
    let frame = 0;
    return () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        callback();
      });
    };
  };

  /**
   * Formata uma lista em português: ["Terça", "Quinta"] -> "Terça e Quinta".
   * @param {string[]} items
   */
  const formatList = (items) => {
    try {
      return new Intl.ListFormat('pt-BR', { style: 'long', type: 'conjunction' }).format(items);
    } catch {
      return items.join(', ');
    }
  };

  window.DraGiulia = window.DraGiulia || {};
  window.DraGiulia.dom = {
    $,
    $$,
    clamp,
    prefersReducedMotion,
    supportsIntersectionObserver,
    rafThrottle,
    formatList,
  };
})();
