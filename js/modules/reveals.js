/* ============================================================
   Scroll reveal module — IntersectionObserver + sibling stagger
   ============================================================ */

import { $$, prefersReduced } from '../utils/helpers.js';

export const initReveals = () => {
  const revealEls = $$('[data-reveal]');

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return { revealEls, revealAll: () => {} };
  }

  // stagger siblings that reveal together
  const groups = new Map();
  revealEls.forEach((el) => {
    const parent = el.parentElement;
    if (!groups.has(parent)) groups.set(parent, 0);
    const index = groups.get(parent);
    el.style.setProperty('--d', `${Math.min(index * 80, 480)}ms`);
    groups.set(parent, index + 1);
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  const revealAll = () => revealEls.forEach((el) => el.classList.add('is-visible'));

  return { revealEls, revealAll };
};
