/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  /**
   * Configuração central do site.
   * Altere aqui o número de WhatsApp e os textos da mensagem do formulário.
   */
  const WHATSAPP_NUMBER = '5521976162017';

  const BOOKING_GREETING = 'Olá, Dra. Giulia! Vim pelo site e gostaria de agendar uma consulta.';

  /** Formato em que o atendimento presencial acontece (restringe dias e horário no formulário). */
  const IN_PERSON_SCHEDULE = {
    format: 'Presencial',
    days: ['Terça'],
    period: 'Manhã',
  };

  /** Compasso da assinatura de movimento ("ritmo de repouso"), em ms. */
  const BEAT_MS = 1000;

  window.DraGiulia = window.DraGiulia || {};
  window.DraGiulia.config = { WHATSAPP_NUMBER, BOOKING_GREETING, IN_PERSON_SCHEDULE, BEAT_MS };
})();
