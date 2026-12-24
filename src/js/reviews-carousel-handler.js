import { reduceMotion } from './reduced-motion';

/* Reviews carousel: buttons, dots, arrow keys and native swipe */
document.querySelectorAll('.js-reviews').forEach(carouselRef => {
  const trackRef = carouselRef.querySelector('.js-reviews-track');
  const items = Array.from(trackRef.children);
  const dotsRef = carouselRef.querySelector('.js-reviews-dots');
  const prevRef = carouselRef.querySelector('.js-reviews-prev');
  const nextRef = carouselRef.querySelector('.js-reviews-next');
  let positions = [];

  const step = () => {
    const a = items[0].getBoundingClientRect();
    const b = items[1] ? items[1].getBoundingClientRect() : a;
    return b.left - a.left || a.width;
  };
  const perView = () =>
    Math.max(1, Math.round((trackRef.clientWidth + 1) / step()));
  const current = () => Math.round(trackRef.scrollLeft / step());

  const build = () => {
    const pages = Math.max(1, items.length - perView() + 1);
    positions = Array.from({ length: pages }, (_, i) => i);
    dotsRef.innerHTML = '';
    positions.forEach(i => {
      const d = document.createElement('button');
      d.type = 'button';
      d.setAttribute('role', 'tab');
      d.setAttribute('aria-label', `Review ${i + 1}`);
      d.addEventListener('click', () => go(i));
      dotsRef.appendChild(d);
    });
    sync();
  };
  const go = i => {
    const max = positions.length - 1;
    i = Math.max(0, Math.min(max, i));
    trackRef.scrollTo({
      left: items[i].offsetLeft - items[0].offsetLeft,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };
  const sync = () => {
    const c = Math.min(current(), positions.length - 1);
    Array.from(dotsRef.children).forEach((d, i) =>
      d.setAttribute('aria-selected', String(i === c))
    );
    prevRef.disabled = c <= 0;
    nextRef.disabled = c >= positions.length - 1;
  };

  prevRef.addEventListener('click', () => go(current() - 1));
  nextRef.addEventListener('click', () => go(current() + 1));
  let t;
  trackRef.addEventListener(
    'scroll',
    () => {
      clearTimeout(t);
      t = setTimeout(sync, 60);
    },
    { passive: true }
  );
  trackRef.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(current() + 1);
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(current() - 1);
    }
  });
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(build, 150);
  });
  build();
});
