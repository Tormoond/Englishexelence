import sprite from '../img/icons.svg';

/* Custom dropdowns: progressive enhancement over the native <select> */
const codes = {
  English: 'EN',
  German: 'DE',
  Czech: 'CZ',
  Spanish: 'ES',
  French: 'FR',
  Italian: 'IT',
  Chinese: 'ZH',
  Japanese: 'JA',
};
const chev = `<svg><use href="${sprite}#icon-chevron"></use></svg>`;
const tick = `<svg><use href="${sprite}#icon-check"></use></svg>`;
let closeOpen = null;

document.querySelectorAll('.js-custom-select').forEach(sel => {
  const wrap = document.createElement('div');
  wrap.className = 'cselect';
  sel.parentNode.insertBefore(wrap, sel);
  wrap.appendChild(sel);
  sel.tabIndex = -1;
  sel.setAttribute('aria-hidden', 'true');

  const label = document.querySelector('label[for="' + sel.id + '"]');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'cselect-btn';
  btn.id = sel.id + '-btn';
  btn.setAttribute('role', 'combobox');
  btn.setAttribute('aria-haspopup', 'listbox');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', sel.id + '-list');
  if (label) {
    label.id = label.id || sel.id + '-label';
    label.htmlFor = btn.id;
    btn.setAttribute('aria-labelledby', label.id);
  }
  btn.innerHTML =
    '<span class="cselect-value"></span><span class="cselect-chev">' +
    chev +
    '</span>';
  wrap.appendChild(btn);
  sel._cselectBtn = btn;

  const list = document.createElement('ul');
  list.className = 'cselect-list';
  list.id = sel.id + '-list';
  list.setAttribute('role', 'listbox');
  const opts = Array.from(sel.options).filter(o => o.value !== '');
  opts.forEach((o, i) => {
    const li = document.createElement('li');
    li.className = 'cselect-opt';
    li.id = sel.id + '-opt-' + i;
    li.setAttribute('role', 'option');
    li.dataset.value = o.value;
    li.style.setProperty('--i', i);
    const code = codes[o.value];
    li.innerHTML =
      (code ? '<b>' + code + '</b>' : '') +
      '<span>' +
      o.textContent +
      '</span><i class="cselect-tick">' +
      tick +
      '</i>';
    li.addEventListener('click', () => {
      choose(i);
      close(true);
    });
    li.addEventListener('mousemove', () => setActive(i, false));
    list.appendChild(li);
  });
  wrap.appendChild(list);
  const items = Array.from(list.children);
  let active = -1;

  function render() {
    const o = sel.options[sel.selectedIndex];
    const isPh = !o || o.value === '';
    const val = btn.querySelector('.cselect-value');
    val.textContent = o ? o.textContent : '';
    val.classList.toggle('is-placeholder', isPh);
    items.forEach(li =>
      li.setAttribute(
        'aria-selected',
        String(!isPh && li.dataset.value === sel.value)
      )
    );
  }
  function setActive(i, scroll) {
    active = Math.max(0, Math.min(items.length - 1, i));
    items.forEach((li, k) => li.classList.toggle('is-active', k === active));
    btn.setAttribute('aria-activedescendant', items[active].id);
    if (scroll !== false) items[active].scrollIntoView({ block: 'nearest' });
  }
  function choose(i) {
    sel.value = items[i].dataset.value;
    sel.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function isOpen() {
    return wrap.classList.contains('open');
  }
  function open() {
    if (closeOpen && closeOpen !== close) closeOpen();
    const r = btn.getBoundingClientRect();
    wrap.classList.toggle(
      'drop-up',
      window.innerHeight - r.bottom < 300 && r.top > 320
    );
    wrap.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    const cur = items.findIndex(li => li.dataset.value === sel.value);
    setActive(cur >= 0 ? cur : 0);
    closeOpen = close;
  }
  function close(focusBtn) {
    wrap.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    btn.removeAttribute('aria-activedescendant');
    if (closeOpen === close) closeOpen = null;
    if (focusBtn === true) btn.focus();
  }

  btn.addEventListener('click', () => {
    if (isOpen()) close();
    else open();
  });
  let typed = '';
  let typedT;
  btn.addEventListener('keydown', e => {
    const k = e.key;
    if (
      ['ArrowDown', 'ArrowUp', 'Enter', ' ', 'Home', 'End', 'Escape'].includes(
        k
      )
    )
      e.preventDefault();
    if (!isOpen()) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(k)) open();
      return;
    }
    if (k === 'ArrowDown') setActive(active + 1);
    else if (k === 'ArrowUp') setActive(active - 1);
    else if (k === 'Home') setActive(0);
    else if (k === 'End') setActive(items.length - 1);
    else if (k === 'Enter' || k === ' ') {
      choose(active);
      close(true);
    } else if (k === 'Escape' || k === 'Tab') close();
    else if (k.length === 1) {
      clearTimeout(typedT);
      typed += k.toLowerCase();
      typedT = setTimeout(() => {
        typed = '';
      }, 600);
      const hit = items.findIndex(li =>
        li.textContent.trim().toLowerCase().startsWith(typed)
      );
      if (hit >= 0) setActive(hit);
    }
  });
  sel.addEventListener('change', render);
  document.addEventListener('pointerdown', e => {
    if (isOpen() && !wrap.contains(e.target)) close();
  });
  render();
});
