import { reduceMotion } from './reduced-motion';

/* Individual / Group club: the thumb slides, the figures count to the new price */
const switchRef = document.querySelector('.js-price-switch');

if (switchRef) {
  const optionRefs = switchRef.querySelectorAll('[role="radio"]');
  const figureRefs = Array.from(document.querySelectorAll('.js-price-figure'));

  const thumbRef = document.createElement('span');
  thumbRef.className = 'switch-thumb';
  thumbRef.setAttribute('aria-hidden', 'true');
  switchRef.appendChild(thumbRef);
  switchRef.classList.add('has-thumb');

  const placeThumb = () => {
    const on = switchRef.querySelector('[aria-checked="true"]');
    thumbRef.style.width = `${on.offsetWidth}px`;
    thumbRef.style.transform = `translateX(${on.offsetLeft}px)`;
  };
  placeThumb();
  new ResizeObserver(placeThumb).observe(switchRef);

  let frame = 0;
  const countTo = format => {
    cancelAnimationFrame(frame);
    const targets = figureRefs.map(ref => ({
      ref,
      from: Number(ref.textContent),
      to: Number(ref.dataset[format]),
    }));
    if (reduceMotion) {
      targets.forEach(({ ref, to }) => {
        ref.textContent = to;
      });
      return;
    }
    const start = performance.now();
    const step = now => {
      const k = Math.min(1, Math.max(0, (now - start) / 480));
      const eased = 1 - Math.pow(1 - k, 4);
      targets.forEach(({ ref, from, to }) => {
        ref.textContent = Math.round(from + (to - from) * eased);
      });
      if (k < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };

  optionRefs.forEach(option => {
    option.addEventListener('click', () => {
      optionRefs.forEach(item =>
        item.setAttribute('aria-checked', String(item === option))
      );
      placeThumb();
      countTo(option.dataset.format);
    });
  });
}
