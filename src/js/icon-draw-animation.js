import { reduceMotion } from './reduced-motion';

/* Line icons draw themselves (every shape in the sprite has pathLength="1") */
if (!reduceMotion) {
  document.querySelectorAll('.js-draw-icon').forEach(iconRef => {
    iconRef.classList.add('will-draw');
    const item = iconRef.closest('li, .method-card');
    const order = Array.from(item.parentNode.children).indexOf(item);
    iconRef.style.setProperty('--d', order % 4);
    // the dash pattern is only needed while drawing
    iconRef.addEventListener('transitionend', e => {
      if (e.propertyName === 'stroke-dashoffset') {
        iconRef.classList.remove('will-draw');
      }
    });
  });
}
