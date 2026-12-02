/* ============================================================
   Contact delivery service
   Keeps transport concerns out of the UI layer.
   ============================================================ */

import { CONTACT } from '../config/config.js';

export const hasEndpoint = () => Boolean(CONTACT.endpoint);

/**
 * Build a mailto: URL with the message prefilled.
 * Used when no endpoint is configured.
 */
export const buildMailtoUrl = ({ name, email, message }) => {
  const subject = `${CONTACT.subjectPrefix} ${name}`;
  const body = [`Name: ${name}`, `Email: ${email}`, '', message].join('\r\n');

  return (
    `mailto:${CONTACT.ownerEmail}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`
  );
};

/**
 * POST the message to the configured endpoint.
 * Throws on a non-2xx response so the caller can show the failure state.
 */
export const postContact = async ({ name, email, message }) => {
  const payload = {
    name,
    email,
    message,
    _subject: `${CONTACT.subjectPrefix} ${name}`,
    _replyto: email,
  };

  if (CONTACT.accessKey) payload.access_key = CONTACT.accessKey;

  const res = await fetch(CONTACT.endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
};
