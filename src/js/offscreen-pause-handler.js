/* Decorative loops stop while their section is off screen */
const observer = new IntersectionObserver(entries => {
  entries.forEach(({ target, isIntersecting }) =>
    target.classList.toggle('is-paused', !isIntersecting)
  );
});
document
  .querySelectorAll('.js-offscreen-pause')
  .forEach(ref => observer.observe(ref));
