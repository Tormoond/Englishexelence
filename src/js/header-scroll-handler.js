const headerRef = document.querySelector('.js-header');

if (headerRef) {
  const onScroll = () =>
    headerRef.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}
