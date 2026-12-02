/* ============================================================
   Navigation module — scroll progress, sticky bar, active link, to-top
   ============================================================ */

import { $, $$, scrollToY } from '../utils/helpers.js';

export const initNavigation = () => {
  const nav = $('#nav');
  const progress = $('#progress');
  const toTop = $('#to-top');
  const sections = $$('main section[id]');
  const navLinks = $$('.nav__link');

  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;

    if (progress) progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;

    nav?.classList.toggle('is-stuck', y > 40);

    if (toTop) {
      const shown = y > window.innerHeight * 0.8;
      toTop.classList.toggle('is-shown', shown);
      toTop.setAttribute('aria-hidden', String(!shown));
    }

    // active nav link
    let current = sections[0]?.id;
    const offset = y + (nav?.offsetHeight || 0) + 120;
    sections.forEach((section) => {
      if (offset >= section.offsetTop) current = section.id;
    });
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1]?.id;
    }

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${current}`);
    });

    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  onScroll();

  toTop?.addEventListener('click', () => scrollToY(0));

  // the bar is always visible; just drop focus after tapping a link
  navLinks.forEach((link) =>
    link.addEventListener('click', () => {
      link.blur();
    })
  );

  return { refresh: onScroll, navLinks };
};
