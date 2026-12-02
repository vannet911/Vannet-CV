/* ============================================================
   Theme module — light / dark, persisted, respects OS preference
   ============================================================ */

import { $ } from '../utils/helpers.js';
import { STORAGE_KEYS, EVENTS } from '../config/config.js';

export const initTheme = () => {
  const root = document.documentElement;
  const themeToggle = $('#theme-toggle');
  const stored = localStorage.getItem(STORAGE_KEYS.theme);
  const initial =
    stored ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    themeToggle?.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
    );
    themeToggle?.setAttribute(
      'title',
      theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
    );
    $('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#071319' : '#f6f8fb'
    );
    document.dispatchEvent(new CustomEvent(EVENTS.themeChange, { detail: { theme } }));
  };

  applyTheme(initial);

  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(STORAGE_KEYS.theme, next);
  });

  return { applyTheme };
};
