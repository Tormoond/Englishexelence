import { reduceMotion } from './reduced-motion';
import { onScrollFrame } from './scroll';

/* Thin reading progress line at the top of the page */
if (!reduceMotion) {
  const barRef = document.createElement('div');
  barRef.className = 'scroll-progress';
  barRef.setAttribute('aria-hidden', 'true');
  document.body.appendChild(barRef);

  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const k = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    barRef.style.transform = `scaleX(${k})`;
  };
  onScrollFrame(update);
  update();
}
