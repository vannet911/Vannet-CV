/* ============================================================
   Pointer & motion effects — 3D tilt, hero parallax
   All no-ops on touch devices and under prefers-reduced-motion.
   ============================================================ */

import { $, $$, prefersReduced, isTouch, hasFinePointer } from '../utils/helpers.js';

/** 3D tilt on cards marked with [data-tilt]. */
export const initTilt = () => {
  if (prefersReduced || isTouch || !hasFinePointer()) return;

  $$('[data-tilt]').forEach((el) => {
    let frame = null;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;

      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = `perspective(1000px) rotateX(${(-py * 9).toFixed(2)}deg) rotateY(${(px * 11).toFixed(2)}deg) scale(1.015)`;
      });
    };

    const reset = () => {
      if (frame) cancelAnimationFrame(frame);
      el.style.transform = '';
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', reset);
  });
};

/** Subtle pointer-driven parallax on the hero illustration. */
export const initHeroParallax = () => {
  if (prefersReduced || isTouch) return;

  const visual = $('.hero__visual');
  if (!visual) return;

  let raf = null;
  window.addEventListener(
    'pointermove',
    (e) => {
      const px = e.clientX / window.innerWidth - 0.5;
      const py = e.clientY / window.innerHeight - 0.5;

      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        visual.style.setProperty('translate', `${px * 18}px ${py * 14}px`);
      });
    },
    { passive: true }
  );
};
