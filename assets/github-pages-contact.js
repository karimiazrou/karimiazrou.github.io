(() => {
  'use strict';

  const PHONE = '212661844673';
  const EMAIL = 'karimi@dr-multiservices.com';
  const FIELD_LABELS = [
    ['nom', 'Nom'],
    ['telephone', 'Téléphone'],
    ['email', 'Email'],
    ['projet', 'Projet'],
    ['travaux', 'Travaux'],
    ['budget', 'Budget'],
    ['service', 'Prestation'],
    ['message', 'Message'],
  ];

  function getFormMessage(form) {
    const data = new FormData(form);
    const lines = [
      'Bonjour DR MULTISERVICES, je souhaite une étude pour mon projet.',
    ];

    for (const [key, label] of FIELD_LABELS) {
      const value = String(data.get(key) || '').trim();
      if (value) lines.push(label + ' : ' + value);
    }

    return lines.join('\n');
  }

  function isQuoteForm(form) {
    return form instanceof HTMLFormElement
      && form.querySelector('[name="nom"]')
      && form.querySelector('[name="message"]');
  }

  function adaptForm(form) {
    if (!isQuoteForm(form)) return;

    const button = form.querySelector('[type="submit"]');
    if (button) button.textContent = 'Continuer sur WhatsApp';

    let notice = form.querySelector('[data-pages-notice]');
    if (!notice) {
      notice = document.createElement('p');
      notice.dataset.pagesNotice = '1';
      notice.setAttribute('aria-live', 'polite');
      notice.style.cssText = 'font-size:13px;line-height:1.6;margin-top:12px';
      form.append(notice);
    }
    notice.textContent = 'WhatsApp s’ouvrira avec votre demande préremplie. Relisez le message puis appuyez sur Envoyer : rien n’est transmis avant votre confirmation.';

    let fallback = form.querySelector('[data-pages-email-fallback]');
    if (!fallback) {
      fallback = document.createElement('a');
      fallback.dataset.pagesEmailFallback = '1';
      fallback.textContent = 'Préparer la demande par e-mail';
      fallback.style.cssText = 'display:inline-block;margin-top:6px;font-size:13px;text-decoration:underline';
      form.append(fallback);
    }
    fallback.href = 'mailto:' + EMAIL
      + '?subject=' + encodeURIComponent('Demande de devis — DR MULTISERVICES')
      + '&body=' + encodeURIComponent(getFormMessage(form));
  }

  function adaptAllForms() {
    document.querySelectorAll('form').forEach(adaptForm);
  }

  document.addEventListener('input', (event) => {
    const form = event.target && event.target.closest
      ? event.target.closest('form')
      : null;
    if (form) adaptForm(form);
  });

  document.addEventListener('change', (event) => {
    const form = event.target && event.target.closest
      ? event.target.closest('form')
      : null;
    if (form) adaptForm(form);
  });

  document.addEventListener('submit', (event) => {
    const form = event.target;
    if (!isQuoteForm(form)) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    if (!form.reportValidity()) return;

    const message = getFormMessage(form);
    const whatsappUrl = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message);
    window.location.assign(whatsappUrl);
  }, true);

  if (document.documentElement) {
    new MutationObserver(adaptAllForms).observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  }

  document.addEventListener('DOMContentLoaded', adaptAllForms);
  adaptAllForms();
})();
