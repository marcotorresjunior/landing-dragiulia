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
   * Divide o texto de um elemento em <span> por palavra, preservando elementos
   * filhos (ex.: fotos no meio da frase). O texto original continua no HTML
   * para quem não roda JS. Devolve as palavras e os elementos, na ordem.
   * @param {Element} element
   * @param {string} className classe de cada palavra
   * @returns {Element[]}
   */
  const splitWords = (element, className) => {
    const tokens = [];
    Array.from(element.childNodes).forEach((node) => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        tokens.push(node);
        return;
      }
      if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) return;
      const fragment = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          fragment.append(' ');
          return;
        }
        const span = document.createElement('span');
        span.className = className;
        span.textContent = part;
        fragment.append(span);
        tokens.push(span);
      });
      node.replaceWith(fragment);
    });
    return tokens;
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
    splitWords,
    formatList,
  };
})();
