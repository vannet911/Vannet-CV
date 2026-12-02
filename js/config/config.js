/* ============================================================
   Site configuration
   ============================================================ */

/**
 * How contact messages are delivered.
 *
 *   ''                              -> mailto: fallback (no setup; opens the
 *                                      visitor's mail app, message prefilled)
 *   'https://formspree.io/f/xxxx'    -> real POST; lands in the inbox
 *   'https://api.web3forms.com/submit' + CONTACT_ACCESS_KEY -> real POST
 *
 * Paste an endpoint below and delivery upgrades automatically — nothing
 * else needs to change.
 */
export const CONTACT = {
  endpoint: '',
  accessKey: '', // Web3Forms only
  ownerEmail: 'vannet.sony@gmail.com',
  subjectPrefix: '[CV contact]',
};

/** localStorage keys, kept in one place. */
export const STORAGE_KEYS = {
  theme: 'theme',
  lang: 'lang',
};

/** Emitted on the document so modules can react without importing each other. */
export const EVENTS = {
  themeChange: 'cv:themechange',
  langChange: 'cv:langchange',
};

/** Breakpoints referenced by JS (keep in sync with css/responsive.css). */
export const BREAKPOINTS = {
  mobile: 768,
};
