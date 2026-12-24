import { scrollToTop } from './scroll';

/* #top is the sticky header, so the browser's own anchor jump would not move */
document.querySelectorAll('.js-logo').forEach(logoRef => {
  logoRef.addEventListener('click', e => {
    e.preventDefault();
    scrollToTop();
    if (location.hash) {
      history.replaceState(null, '', location.pathname + location.search);
    }
  });
});
