const toggleRef = document.querySelector('.js-menu-toggle');
const menuRef = document.querySelector('.js-mobile-menu');

if (toggleRef && menuRef) {
  const mobileQuery = window.matchMedia('(max-width: 1080px)');

  // stagger order of the links
  menuRef
    .querySelectorAll(':scope > ul > li')
    .forEach((li, i) => li.style.setProperty('--i', i));

  const setMenu = wanted => {
    const open = wanted && mobileQuery.matches;
    toggleRef.setAttribute('aria-expanded', String(open));
    toggleRef.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuRef.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('menu-open', open); // backdrop + scroll lock
  };
  const isOpen = () => menuRef.classList.contains('is-open');

  toggleRef.addEventListener('click', () => setMenu(!isOpen()));
  menuRef.addEventListener('click', e => {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen()) {
      setMenu(false);
      toggleRef.focus();
    }
  });
  // a tap anywhere outside the panel closes it
  document.addEventListener('click', e => {
    if (
      isOpen() &&
      !menuRef.contains(e.target) &&
      !toggleRef.contains(e.target)
    ) {
      setMenu(false);
    }
  });
  mobileQuery.addEventListener('change', () => setMenu(false));
}
