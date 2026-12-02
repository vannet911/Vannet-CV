/* ============================================================
   Typed headline — language-aware, grapheme-safe
   ============================================================ */

import { $, graphemes, prefersReduced } from '../utils/helpers.js';
import { EVENTS } from '../config/config.js';

const rolesFor = (lang) =>
  window.CV_I18N?.get(lang)?.heroRoles ?? ['Junior Developer'];

export const initTypedHeadline = () => {
  const typedEl = $('#typed');
  if (!typedEl) return;

  let phrases = rolesFor(document.documentElement.lang).map(graphemes);
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;
  let timer = null;

  const tick = () => {
    const glyphs = phrases[phraseIndex] || [];
    charIndex += deleting ? -1 : 1;
    typedEl.textContent = glyphs.slice(0, charIndex).join('');

    let delay = deleting ? 45 : 85;
    if (!deleting && charIndex >= glyphs.length) {
      deleting = true;
      delay = 1700;
    } else if (deleting && charIndex <= 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 320;
    }
    timer = setTimeout(tick, delay);
  };

  if (prefersReduced) {
    typedEl.textContent = phrases[0].join('');
  } else {
    timer = setTimeout(tick, 500);
  }

  // restart the typewriter with the new language's roles
  document.addEventListener(EVENTS.langChange, (e) => {
    phrases = rolesFor(e.detail.lang).map(graphemes);
    phraseIndex = 0;
    charIndex = 0;
    deleting = false;

    if (timer) clearTimeout(timer);

    if (prefersReduced) typedEl.textContent = phrases[0].join('');
    else timer = setTimeout(tick, 120);
  });
};
