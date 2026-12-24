import { onScrollFrame } from './scroll';

/* Main navigation follows the section being read: one pill slides between the links */
const navRef = document.querySelector('.js-mobile-menu');

if (navRef) {
  const linkRefs = Array.from(
    navRef.querySelectorAll('li:not(.nav-cta-mobile) > a')
  );
  const sectionRefs = Array.from(
    document.querySelectorAll('main > section, .js-footer')
  );

  const pillRef = document.createElement('span');
  pillRef.className = 'nav-pill';
  pillRef.setAttribute('aria-hidden', 'true');
  navRef.appendChild(pillRef);
  navRef.classList.add('has-pill');

  const byHash = hash => linkRefs.find(link => link.hash === hash);
  const linkFor = {
    about: () => byHash('#about'),
    why: () => byHash('#about'),
    methods: () => {
      const tab = document.querySelector(
        '.js-method-list [aria-selected="true"]'
      );
      return linkRefs.find(
        link => tab && link.dataset.method === tab.id.replace('tab-', '')
      );
    },
    teachers: () => byHash('#teachers'),
    prices: () => byHash('#prices'),
    contact: () => byHash('#contact'),
  };

  let current = null;
  const placePill = () => {
    if (!current) return;
    pillRef.style.width = `${current.offsetWidth}px`;
    pillRef.style.height = `${current.offsetHeight}px`;
    pillRef.style.transform = `translate(${current.offsetLeft}px, ${current.offsetTop}px)`;
  };

  const update = () => {
    const line = window.innerHeight * 0.4;
    const atEnd =
      window.scrollY > 0 &&
      window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
    const section = atEnd
      ? sectionRefs[sectionRefs.length - 1]
      : sectionRefs.filter(el => el.getBoundingClientRect().top <= line).pop();
    const link =
      (section && linkFor[section.id] && linkFor[section.id]()) || null;
    if (link === current) return;

    const appears = !current;
    current = link;
    linkRefs.forEach(item => {
      item.classList.toggle('is-current', item === link);
      if (item === link) item.setAttribute('aria-current', 'true');
      else item.removeAttribute('aria-current');
    });
    pillRef.classList.toggle('is-shown', !!link);
    if (appears) pillRef.style.transition = 'opacity .2s'; // appear in place, do not fly in
    placePill();
    if (appears) {
      void pillRef.offsetWidth;
      pillRef.style.transition = '';
    }
  };

  onScrollFrame(update);
  document.addEventListener('methodchange', update);
  window.addEventListener('resize', () => {
    update();
    placePill();
  });
  document.fonts.ready.then(placePill);
  update();
}
