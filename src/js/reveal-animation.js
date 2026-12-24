import { reduceMotion } from './reduced-motion';

/*
 * Marks what has come into view; css/motion.css does the moving.
 * <div class="js-reveal" data-reveal-at="0.35"> waits until 35% of it is visible.
 * Import after the modules that prepare elements: html.motion arms the hidden states.
 */
if (!reduceMotion) {
  document.documentElement.classList.add('motion');

  const observers = new Map();
  const observerFor = threshold => {
    if (!observers.has(threshold)) {
      const observer = new IntersectionObserver(
        entries => {
          entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) return;
            target.classList.add('is-in');
            observer.unobserve(target);
          });
        },
        { threshold, rootMargin: '0px 0px -8% 0px' }
      );
      observers.set(threshold, observer);
    }
    return observers.get(threshold);
  };

  document.querySelectorAll('.js-reveal, .js-draw-icon').forEach(ref => {
    observerFor(Number(ref.dataset.revealAt ?? 0.3)).observe(ref);
  });
}
