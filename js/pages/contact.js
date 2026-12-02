/* ============================================================
   Contact page logic — validation wiring + delivery
   ============================================================ */

import { $ } from '../utils/helpers.js';
import { validateContact } from '../utils/validators.js';
import { hasEndpoint, buildMailtoUrl, postContact } from '../services/api.js';

export const initContactForm = () => {
  const form = $('#contact-form');
  if (!form) return;

  const fields = {
    name: { input: $('#name'), error: $('#name-error') },
    email: { input: $('#email'), error: $('#email-error') },
    message: { input: $('#message'), error: $('#message-error') },
  };

  const note = $('#form-note');
  const submitBtn = $('#submit-btn');

  const setError = (key, hasError) => {
    const field = fields[key].input?.closest('.field');
    field?.classList.toggle('has-error', hasError);
    fields[key].input?.setAttribute('aria-invalid', String(hasError));
  };

  const values = () => ({
    name: fields.name.input.value,
    email: fields.email.input.value,
    message: fields.message.input.value,
  });

  const validate = () => {
    const { valid, results } = validateContact(values());
    Object.entries(results).forEach(([key, ok]) => setError(key, !ok));
    return valid;
  };

  Object.values(fields).forEach(({ input }) => {
    input?.addEventListener('input', () => {
      const field = input.closest('.field');
      if (field?.classList.contains('has-error')) validate();
    });
  });

  const label = () => $('.btn__label', submitBtn);
  const t = (key) => window.CV_I18N?.t(key) ?? '';

  const showNote = (text, kind = 'ok') => {
    if (!note) return;
    note.textContent = text;
    note.dataset.kind = kind;
    note.classList.add('is-shown');
    clearTimeout(showNote.timer);
    showNote.timer = setTimeout(() => note.classList.remove('is-shown'), 9000);
  };

  const complete = (successText) => {
    submitBtn.disabled = false;
    if (label()) label().textContent = t('form.submit') || 'Send message';
    form.reset();
    Object.keys(fields).forEach((key) => setError(key, false));
    showNote(successText);
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validate()) {
      const firstBad = form.querySelector('.field.has-error input, .field.has-error textarea');
      firstBad?.focus();
      return;
    }

    const payload = {
      name: fields.name.input.value.trim(),
      email: fields.email.input.value.trim(),
      message: fields.message.input.value.trim(),
    };

    submitBtn.disabled = true;
    if (label()) label().textContent = t('form.sending') || 'Sending…';

    // No endpoint configured: hand off to the visitor's mail app.
    if (!hasEndpoint()) {
      window.location.href = buildMailtoUrl(payload);
      complete(t('form.mailtoNote'));
      return;
    }

    try {
      await postContact(payload);
      complete(t('form.sentSend'));
    } catch (err) {
      submitBtn.disabled = false;
      if (label()) label().textContent = t('form.submit') || 'Send message';
      showNote(t('form.failed'), 'error');
    }
  });
};
