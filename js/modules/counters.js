/* ============================================================
   Count-up stats — animated numbers with a translatable suffix
   ============================================================ */

import { $$, prefersReduced } from '../utils/helpers.js';
import { EVENTS } from '../config/config.js';

export const initCounters = () => {
  const counters = $$('[data-count]');
  if (!counters.length) return;

  // suffix may come from the dictionary so it follows the language
  const suffixFor = (el) => {
    const key = el.dataset.suffixKey;
    if (key) return window.CV_I18N?.t(key) ?? '';
    return el.dataset.suffix || '';
  };

  const runCounter = (el) => {
    const target = Number(el.dataset.count);
    const suffix = suffixFor(el);

    if (prefersReduced) {
      el.textContent = target + suffix;
      return;
    }

    const duration = 1500;
    const start = performance.now();

    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach((el) => counterObserver.observe(el));

  document.addEventListener(EVENTS.langChange, () => {
    counters.forEach((el) => {
      const n = el.textContent.replace(/[^\d]/g, '');
      if (n) el.textContent = n + suffixFor(el);
    });
  });
};
