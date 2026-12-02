/* ============================================================
   Contact-form field validation
   Pure functions — no DOM writes, so they stay easy to test.
   ============================================================ */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

/** Minimum lengths mirror the original inline rules (2 / valid email / 4). */
export const MIN_NAME = 2;
export const MIN_MESSAGE = 4;

export const isValidEmail = (value) => EMAIL_RE.test(String(value).trim());

/**
 * @param {{name: string, email: string, message: string}} values
 * @returns {{valid: boolean, results: {name: boolean, email: boolean, message: boolean}}}
 */
export const validateContact = (values) => {
  const results = {
    name: String(values.name || '').trim().length >= MIN_NAME,
    email: isValidEmail(values.email),
    message: String(values.message || '').trim().length >= MIN_MESSAGE,
  };

  return { valid: Object.values(results).every(Boolean), results };
};
