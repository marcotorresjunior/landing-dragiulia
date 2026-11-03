/* Carregado como script clássico (defer) para funcionar também ao abrir o index.html direto (file://). */
(function () {
  'use strict';

  const { BOOKING_GREETING, IN_PERSON_SCHEDULE, WHATSAPP_NUMBER } = window.DraGiulia.config;
  const { $, $$, formatList } = window.DraGiulia.dom;

  const MESSAGES = {
    formato: 'Escolha presencial ou online para continuar.',
    nome: 'Digite seu nome, com pelo menos 2 letras.',
    whatsapp: 'Digite seu WhatsApp com DDD, como (21) 99999-9999.',
  };

  /** (21) 99999-9999 enquanto a pessoa digita. */
  const maskPhone = (value) => {
    const d = value.replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return d.length ? `(${d}` : '';
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  };

  /**
   * Formulário de agendamento: monta a mensagem e abre o WhatsApp.
   * Nada é enviado a um servidor nem salvo no navegador.
   */
  function initBookingForm() {
    const form = $('[data-booking]');
    if (!form) return;

    const els = {
      name: $('#nome', form),
      phone: $('#whatsapp', form),
      progressBar: $('[data-progress-bar]', form),
      progressLabel: $('[data-progress-label]', form),
      presencialNote: $('[data-presencial-note]', form),
      errors: Object.fromEntries($$('[data-error]', form).map((el) => [el.dataset.error, el])),
    };

    let showErrors = false;

    const read = () => {
      const data = new FormData(form);
      return {
        formato: data.get('formato') || '',
        motivos: data.getAll('motivo'),
        dias: data.getAll('dia'),
        horario: data.get('horario') || '',
        nome: String(data.get('nome') || '').trim(),
        whatsapp: String(data.get('whatsapp') || ''),
      };
    };

    const validate = (values) => ({
      formato: values.formato !== '',
      nome: values.nome.length >= 2,
      whatsapp: values.whatsapp.replace(/\D/g, '').length >= 10,
    });

    /** No presencial, só os dias/horário em que ele acontece ficam disponíveis. */
    const applySchedule = (formato) => {
      const inPerson = formato === IN_PERSON_SCHEDULE.format;
      $$('input[name="dia"]', form).forEach((input) => {
        input.disabled = inPerson && !IN_PERSON_SCHEDULE.days.includes(input.value);
        if (input.disabled) input.checked = false;
      });
      $$('input[name="horario"]', form).forEach((input) => {
        input.disabled = inPerson && input.value !== IN_PERSON_SCHEDULE.period;
        if (input.disabled) input.checked = false;
      });
      if (els.presencialNote) els.presencialNote.hidden = !inPerson;
    };

    const renderErrors = (valid) => {
      const set = (key, input) => {
        const message = showErrors && !valid[key] ? MESSAGES[key] : '';
        if (els.errors[key]) els.errors[key].textContent = message;
        if (input) input.setAttribute('aria-invalid', String(Boolean(message)));
      };
      set('formato');
      set('nome', els.name);
      set('whatsapp', els.phone);
    };

    const renderProgress = (values, valid) => {
      const steps = [
        valid.formato,
        values.motivos.length > 0,
        values.dias.length > 0 || values.horario !== '',
        valid.nome && valid.whatsapp,
      ];
      const done = steps.filter(Boolean).length;
      els.progressBar?.style.setProperty('--progress', String(done / steps.length));
      if (els.progressLabel) els.progressLabel.textContent = `${done} de ${steps.length} etapas`;
    };

    const buildMessage = (values) => {
      const preference = [values.dias.length ? formatList(values.dias) : 'qualquer dia', values.horario]
        .filter(Boolean)
        .join(' · ');
      return [
        BOOKING_GREETING,
        `Nome: ${values.nome}`,
        `WhatsApp: ${values.whatsapp}`,
        `Formato: ${values.formato}`,
        `Motivo: ${values.motivos.length ? formatList(values.motivos) : 'não informado'}`,
        `Preferência: ${preference}`,
      ].join('\n');
    };

    const update = () => {
      const values = read();
      const valid = validate(values);
      renderErrors(valid);
      renderProgress(values, valid);
    };

    form.addEventListener('change', (event) => {
      if (event.target.name === 'formato') {
        applySchedule(event.target.value);
        if (event.target.value === IN_PERSON_SCHEDULE.format) {
          IN_PERSON_SCHEDULE.days.forEach((day) => {
            const input = $(`input[name="dia"][value="${day}"]`, form);
            if (input) input.checked = true;
          });
          const period = $(`input[name="horario"][value="${IN_PERSON_SCHEDULE.period}"]`, form);
          if (period) period.checked = true;
        }
      }
      update();
    });

    els.phone?.addEventListener('input', () => {
      els.phone.value = maskPhone(els.phone.value);
      update();
    });
    els.name?.addEventListener('input', update);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const values = read();
      const valid = validate(values);

      if (!valid.formato || !valid.nome || !valid.whatsapp) {
        showErrors = true;
        update();
        const first = !valid.formato ? $('input[name="formato"]', form) : !valid.nome ? els.name : els.phone;
        first?.focus();
        return;
      }

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage(values))}`;
      window.open(url, '_blank', 'noopener');
    });

    update();
  }

  window.DraGiulia.modules = window.DraGiulia.modules || {};
  window.DraGiulia.modules.initBookingForm = initBookingForm;
})();
