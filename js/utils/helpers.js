/* ============================================================
   Shared DOM + environment helpers
   ============================================================ */

export const $ = (sel, ctx = document) => ctx.querySelector(sel);
export const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/** Evaluated once at load, matching the original single-script behaviour. */
export const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isTouch = window.matchMedia('(hover: none)').matches;
export const hasFinePointer = () => window.matchMedia('(pointer: fine)').matches;

/**
 * Split a string into user-perceived characters.
 * Khmer stacks coeng/vowel signs into one visible glyph, so slicing by code
 * unit would flash orphaned marks. Intl.Segmenter keeps clusters intact.
 */
export const graphemes = (str) => {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const seg = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    return [...seg.segment(str)].map((s) => s.segment);
  }
  return [...str];
};

/** Scroll to a position, honouring the reduced-motion preference. */
export const scrollToY = (top) => {
  window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });
};
