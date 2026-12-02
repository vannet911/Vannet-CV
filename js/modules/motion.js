/* ============================================================
   Pointer & motion effects — 3D tilt, custom cursor, hero parallax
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

/** Magnetic cursor ring + dot. */
export const initCustomCursor = () => {
  if (prefersReduced || isTouch || !hasFinePointer()) return;

  const ring = $('.cursor');
  const dot = $('.cursor-dot');
  if (!ring || !dot) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let started = false;

  // Only reveal the custom cursor once a real pointer move happens,
  // so it never sits parked in the middle of the page on load.
  const start = () => {
    if (started) return;
    started = true;
    document.body.classList.add('has-cursor');
    requestAnimationFrame(loop);
  };

  const positioned = (x, y) => {
    mouseX = x;
    mouseY = y;
    ringX = x;
    ringY = y;
    dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      if (!started) {
        positioned(e.clientX, e.clientY);
        start();
        return;
      }
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    },
    { passive: true }
  );

  const loop = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    requestAnimationFrame(loop);
  };

  const hoverables = 'a, button, .skill-card, .tool, .timeline__card, .social, input, textarea';

  document.addEventListener('pointerover', (e) => {
    if (e.target.closest(hoverables)) ring.classList.add('is-hover');
  });

  document.addEventListener('pointerout', (e) => {
    if (e.target.closest(hoverables)) ring.classList.remove('is-hover');
  });

  document.addEventListener('pointerdown', () => ring.classList.add('is-hover'));
  document.addEventListener('pointerup', () => ring.classList.remove('is-hover'));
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
