/* ============================================================
   SONY Vannet — CV / Portfolio
   Entry point. Wires every module in the original execution order.
   ============================================================ */

import { initTheme } from './modules/theme.js';
import { initReveals } from './modules/reveals.js';
import { initNavigation } from './modules/navigation.js';
import { initCounters } from './modules/counters.js';
import { initTilt, initCustomCursor } from './modules/motion.js';
import { initExperience } from './modules/experience.js';
import { initHome } from './pages/home.js';

const boot = () => {
  // 1. theme first — it sets data-theme, which later modules read
  initTheme();

  // 2. reveals collect [data-reveal] and expose revealAll for the fallback
  const { revealAll } = initReveals();

  // 3. chrome: progress bar, sticky nav, active link, to-top
  initNavigation();

  // 4. home-page behaviour (typed headline, counters, parallax, form)
  initCounters();
  initTilt();
  initCustomCursor();
  initExperience();
  initHome({ revealAll });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
