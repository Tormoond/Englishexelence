import { reduceMotion } from './reduced-motion';

/* Shared scroll helpers */
export const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
};

/* Runs the callback at most once per frame while the page scrolls */
export const onScrollFrame = callback => {
  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        callback();
      });
    },
    { passive: true }
  );
};
