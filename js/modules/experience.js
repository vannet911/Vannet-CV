/* ============================================================
   Experience module — duty counts + grid/accordion variant switching
   ============================================================ */

import { $, $$ } from '../utils/helpers.js';

export const initExperience = () => {
  const experience = $('#experience');
  const jobBlocks = $$('#experience .job__block');

  // show how many duties sit in each collapsed block
  jobBlocks.forEach((block) => {
    const count = block.querySelectorAll('li').length;
    const slot = block.querySelector('.job__block__count');
    if (slot) slot.textContent = count;
  });

  // The section ships with data-variant="grid". Change that attribute to
  // "accordion" to switch layouts — no other edit needed.
  const setVariant = (variant) => {
    if (!experience) return;
    experience.dataset.variant = variant === 'accordion' ? 'accordion' : 'grid';

    // grid mode shows everything; accordion starts collapsed except the first
    jobBlocks.forEach((block, i) => {
      if (experience.dataset.variant === 'accordion') {
        block.open = i === 0;
      } else {
        block.open = true;
      }
    });
  };

  setVariant(experience?.dataset.variant || 'grid');

  // public hook, preserved from the single-file version
  window.CV_setExperienceVariant = setVariant;

  return { setVariant };
};
