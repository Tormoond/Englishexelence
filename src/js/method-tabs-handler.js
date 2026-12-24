/*
 * Learning methods: tabs that switch the panel below.
 * Fires "methodchange" on document, so the navigation can follow.
 */
const listRef = document.querySelector('.js-method-list');

if (listRef) {
  const tabRefs = Array.from(listRef.querySelectorAll('[role="tab"]'));
  const panelRefs = tabRefs.map(tab =>
    document.getElementById(tab.getAttribute('aria-controls'))
  );

  // one frame travels between the cards
  const ringRef = document.createElement('span');
  ringRef.className = 'method-ring';
  ringRef.setAttribute('aria-hidden', 'true');
  listRef.appendChild(ringRef);

  const activeTab = () =>
    tabRefs.find(tab => tab.getAttribute('aria-selected') === 'true');
  const placeRing = () => {
    const tab = activeTab();
    ringRef.style.width = `${tab.offsetWidth}px`;
    ringRef.style.height = `${tab.offsetHeight}px`;
    ringRef.style.transform = `translate(${tab.offsetLeft}px, ${tab.offsetTop}px)`;
  };
  listRef.classList.add('has-ring');
  placeRing();
  new ResizeObserver(placeRing).observe(listRef);

  const selectTab = (tab, focus) => {
    const dir = Math.sign(tabRefs.indexOf(tab) - tabRefs.indexOf(activeTab()));
    if (focus) tab.focus();
    if (dir === 0) return;
    tabRefs.forEach((item, i) => {
      const on = item === tab;
      const panel = panelRefs[i];
      item.setAttribute('aria-selected', String(on));
      item.tabIndex = on ? 0 : -1;
      panel.hidden = !on;
      if (on) {
        panel.style.setProperty('--dir', dir); // enter from the side the visitor moved towards
        panel.classList.remove('is-entering');
        void panel.offsetWidth;
        panel.classList.add('is-entering');
      }
    });
    placeRing();
    document.dispatchEvent(new CustomEvent('methodchange'));
  };

  tabRefs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', e => {
      const last = tabRefs.length - 1;
      const next = {
        ArrowRight: i === last ? 0 : i + 1,
        ArrowLeft: i === 0 ? last : i - 1,
        Home: 0,
        End: last,
      }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      selectTab(tabRefs[next], true);
    });
  });

  // links elsewhere on the page that open a method
  document.querySelectorAll('[data-method]').forEach(link => {
    link.addEventListener('click', () => {
      const tab = document.getElementById(`tab-${link.dataset.method}`);
      if (tab) selectTab(tab);
    });
  });

  // wide screens: all panels share the tallest height, so switching never moves the page below
  const levelPanels = () => {
    panelRefs.forEach(panel => {
      panel.style.minHeight = '';
    });
    if (!window.matchMedia('(min-width: 961px)').matches) return;
    const heights = panelRefs.map(panel => {
      const wasHidden = panel.hidden;
      panel.hidden = false;
      const height = panel.offsetHeight;
      panel.hidden = wasHidden;
      return height;
    });
    panelRefs.forEach(panel => {
      panel.style.minHeight = `${Math.max(...heights)}px`;
    });
  };
  levelPanels();
  document.fonts.ready.then(levelPanels);
  let levelTimer;
  window.addEventListener('resize', () => {
    clearTimeout(levelTimer);
    levelTimer = setTimeout(levelPanels, 150);
  });
}
