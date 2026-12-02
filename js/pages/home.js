/* ============================================================
   Home page initialiser
   ============================================================ */

import { prefersReduced } from '../utils/helpers.js';
import { initContactForm } from './contact.js';
import { initTypedHeadline } from '../modules/typed-headline.js';
import { initHeroParallax } from '../modules/motion.js';

/**
 * @param {{revealAll: Function}} reveals  created by initReveals in main.js
 */
export const initHome = ({ revealAll } = {}) => {
  initTypedHeadline();
  initHeroParallax();
  initContactForm();

  // keep the "reveal everything" fallback in sync with motion preference
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => {
    if (e.matches) revealAll?.();
  });

  void prefersReduced;
};
