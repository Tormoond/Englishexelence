(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header border on scroll */
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile menu */
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');
  const menuMQ = window.matchMedia('(max-width: 1080px)');
  nav.querySelectorAll(':scope > ul > li').forEach((li, i) => li.style.setProperty('--i', i)); // stagger order
  const setMenu = (open) => {
    if (open && !menuMQ.matches) open = false;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('menu-open', open); // backdrop + scroll lock
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); } });
  /* tap on the dimmed backdrop (or anywhere outside the panel) closes the menu */
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });
  menuMQ.addEventListener('change', () => setMenu(false));

  /* Rotating language word in hero */
  const rotator = document.querySelector('.lang-rotator');
  const word = document.querySelector('.lang-word');
  const langs = ['English', 'German', 'Czech', 'Spanish', 'French', 'Italian', 'Chinese', 'Japanese'];
  let li = 0;
  const fitWidth = () => { rotator.style.width = Math.ceil(word.getBoundingClientRect().width) + 6 + 'px'; };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitWidth); else fitWidth();
  window.addEventListener('resize', fitWidth);

  /* pause decorative loops while they are off-screen (rotator, bubbles, greeting ribbon) */
  let heroInView = true;
  if ('IntersectionObserver' in window) {
    const pauseIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        en.target.classList.toggle('is-paused', !en.isIntersecting);
        if (en.target.classList.contains('hero')) heroInView = en.isIntersecting;
      });
    });
    document.querySelectorAll('.hero, .greetings').forEach((el) => pauseIO.observe(el));
  }

  if (!reduceMotion) {
    setInterval(() => {
      if (document.hidden || !heroInView) return;
      li = (li + 1) % langs.length;
      word.classList.remove('in');
      word.classList.add('out');
      setTimeout(() => {
        word.textContent = langs[li];
        word.classList.remove('out');
        word.classList.add('in');
        fitWidth();
      }, 330);
    }, 2600);
  }

  /* Method tabs */
  const tabs = Array.from(document.querySelectorAll('.method-cards [role="tab"]'));
  const navMethodLinks = document.querySelectorAll('.main-nav [data-method]');
  const selectTab = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !on;
      if (on) {
        panel.classList.remove('is-entering');
        void panel.offsetWidth;
        panel.classList.add('is-entering');
      }
    });
    const key = tab.id.replace('tab-', '');
    navMethodLinks.forEach((a) => a.classList.toggle('is-current', a.dataset.method === key));
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      let n = null;
      if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') n = 0;
      if (e.key === 'End') n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); selectTab(tabs[n], true); }
    });
  });
  document.querySelectorAll('[data-method]').forEach((a) => {
    a.addEventListener('click', () => {
      const tab = document.getElementById('tab-' + a.dataset.method);
      if (tab) selectTab(tab);
    });
  });

  /* Language chips preselect form language */
  const langSelect = document.getElementById('f-lang');
  document.querySelectorAll('[data-lang]').forEach((a) => {
    a.addEventListener('click', () => { langSelect.value = a.dataset.lang; langSelect.dispatchEvent(new Event('change', { bubbles: true })); });
  });

  /* Phone: the price row opens centred on the most popular plan */
  (function () {
    const grid = document.querySelector('.price-grid');
    const featured = grid && grid.querySelector('.plan-featured');
    if (!featured) return;
    const center = () => {
      if (!window.matchMedia('(max-width: 640px)').matches) return;
      grid.scrollLeft = featured.offsetLeft - (grid.clientWidth - featured.offsetWidth) / 2;
    };
    center();
    window.addEventListener('load', center, { once: true });
  })();

  /* Price format switch */
  const switches = document.querySelectorAll('.price-switch [role="radio"]');
  switches.forEach((btn) => {
    btn.addEventListener('click', () => {
      const fmt = btn.dataset.format;
      switches.forEach((b) => b.setAttribute('aria-checked', String(b === btn)));
      document.querySelectorAll('.prices [data-individual]').forEach((el) => {
        el.textContent = el.dataset[fmt];
        if (el.classList.contains('amt')) {
          el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip');
        }
      });
    });
  });

  /* Trial form */
  const form = document.getElementById('trial-form');
  const success = form.querySelector('.form-success');
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const check = (input) => {
    const field = input.closest('.field');
    let ok = input.value.trim() !== '';
    if (input.type === 'email') ok = emailOk(input.value.trim());
    field.classList.toggle('has-error', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    return ok;
  };
  const required = Array.from(form.querySelectorAll('[required]'));
  required.forEach((el) => {
    el.addEventListener('blur', () => { if (el.value) check(el); });
    el.addEventListener('input', () => { if (el.closest('.field').classList.contains('has-error')) check(el); });
    el.addEventListener('change', () => { if (el.closest('.field').classList.contains('has-error')) check(el); });
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = required.filter((el) => !check(el));
    if (bad.length) { (bad[0]._cselectBtn || bad[0]).focus(); return; }
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending…';
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = 'Book my free lesson';
      form.reset();
      form.querySelectorAll('select').forEach((s) => s.dispatchEvent(new Event('change', { bubbles: true })));
      success.hidden = false;
    }, 900);
  });

  /* Custom dropdowns (progressive enhancement over native <select>) */
  (function () {
    const codes = { English: 'EN', German: 'DE', Czech: 'CZ', Spanish: 'ES', French: 'FR', Italian: 'IT', Chinese: 'ZH', Japanese: 'JA' };
    const chev = '<svg viewBox="0 0 24 24"><path d="M6 9.5l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const tick = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    let closeOpen = null;

    document.querySelectorAll('.trial-form select').forEach((sel) => {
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
      btn.innerHTML = '<span class="cselect-value"></span><span class="cselect-chev">' + chev + '</span>';
      wrap.appendChild(btn);
      sel._cselectBtn = btn;

      const list = document.createElement('ul');
      list.className = 'cselect-list';
      list.id = sel.id + '-list';
      list.setAttribute('role', 'listbox');
      const opts = Array.from(sel.options).filter((o) => o.value !== '');
      opts.forEach((o, i) => {
        const li = document.createElement('li');
        li.className = 'cselect-opt';
        li.id = sel.id + '-opt-' + i;
        li.setAttribute('role', 'option');
        li.dataset.value = o.value;
        li.style.setProperty('--i', i);
        const code = codes[o.value];
        li.innerHTML = (code ? '<b>' + code + '</b>' : '') + '<span>' + o.textContent + '</span><i class="cselect-tick">' + tick + '</i>';
        li.addEventListener('click', () => { choose(i); close(true); });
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
        items.forEach((li) => li.setAttribute('aria-selected', String(!isPh && li.dataset.value === sel.value)));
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
      function isOpen() { return wrap.classList.contains('open'); }
      function open() {
        if (closeOpen && closeOpen !== close) closeOpen();
        const r = btn.getBoundingClientRect();
        wrap.classList.toggle('drop-up', window.innerHeight - r.bottom < 300 && r.top > 320);
        wrap.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        const cur = items.findIndex((li) => li.dataset.value === sel.value);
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

      btn.addEventListener('click', () => { if (isOpen()) close(); else open(); });
      let typed = '';
      let typedT;
      btn.addEventListener('keydown', (e) => {
        const k = e.key;
        if (['ArrowDown', 'ArrowUp', 'Enter', ' ', 'Home', 'End', 'Escape'].includes(k)) e.preventDefault();
        if (!isOpen()) {
          if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(k)) open();
          return;
        }
        if (k === 'ArrowDown') setActive(active + 1);
        else if (k === 'ArrowUp') setActive(active - 1);
        else if (k === 'Home') setActive(0);
        else if (k === 'End') setActive(items.length - 1);
        else if (k === 'Enter' || k === ' ') { choose(active); close(true); }
        else if (k === 'Escape' || k === 'Tab') close();
        else if (k.length === 1) {
          clearTimeout(typedT);
          typed += k.toLowerCase();
          typedT = setTimeout(() => { typed = ''; }, 600);
          const hit = items.findIndex((li) => li.textContent.trim().toLowerCase().startsWith(typed));
          if (hit >= 0) setActive(hit);
        }
      });
      sel.addEventListener('change', render);
      document.addEventListener('pointerdown', (e) => { if (isOpen() && !wrap.contains(e.target)) close(); });
      render();
    });
  })();

  /* Teachers: card-shuffle deck on phones */
  (function () {
    const grid = document.querySelector('.teacher-grid');
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll('.teacher'));
    const counter = document.querySelector('[data-deck-current]');
    const mq = window.matchMedia('(max-width: 640px)');
    let order = cards.slice();
    let busy = false;

    const layout = () => {
      if (!mq.matches) {
        cards.forEach((c) => { c.removeAttribute('data-pos'); c.style.transform = ''; c.inert = false; c.removeAttribute('aria-hidden'); });
        return;
      }
      order.forEach((c, i) => {
        c.dataset.pos = String(Math.min(i, 3));
        c.style.transform = '';
        c.inert = i !== 0;
        if (i !== 0) c.setAttribute('aria-hidden', 'true'); else c.removeAttribute('aria-hidden');
      });
      if (counter) counter.textContent = String(cards.indexOf(order[0]) + 1);
    };

    const next = (dir) => {
      if (busy || !mq.matches) return;
      busy = true;
      const top = order[0];
      top.classList.add(dir < 0 ? 'fly-left' : 'fly-right');
      setTimeout(() => {
        order.push(order.shift());
        top.classList.remove('fly-left', 'fly-right');
        layout();
        busy = false;
      }, reduceMotion ? 0 : 320);
    };
    const prev = () => {
      if (busy || !mq.matches) return;
      busy = true;
      const last = order[order.length - 1];
      last.classList.add('enter');
      order.unshift(order.pop());
      layout();
      void last.offsetWidth;
      last.classList.remove('enter');
      setTimeout(() => { busy = false; }, reduceMotion ? 0 : 350);
    };

    document.querySelector('[data-deck-next]')?.addEventListener('click', () => next(-1));
    document.querySelector('[data-deck-prev]')?.addEventListener('click', prev);

    /* drag / swipe the top card */
    let startX = 0, dx = 0, dragging = null;
    grid.addEventListener('pointerdown', (e) => {
      const card = e.target.closest('.teacher');
      if (!mq.matches || busy || card !== order[0]) return;
      dragging = card; startX = e.clientX; dx = 0;
      card.classList.add('is-dragging');
      card.setPointerCapture(e.pointerId);
    });
    grid.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      dx = e.clientX - startX;
      dragging.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
    });
    const end = () => {
      if (!dragging) return;
      const card = dragging; dragging = null;
      card.classList.remove('is-dragging');
      if (Math.abs(dx) > 70) { card.style.transform = ''; next(dx < 0 ? -1 : 1); }
      else card.style.transform = '';
    };
    grid.addEventListener('pointerup', end);
    grid.addEventListener('pointercancel', end);
    grid.addEventListener('keydown', (e) => {
      if (!mq.matches) return;
      if (e.key === 'ArrowRight') next(-1);
      if (e.key === 'ArrowLeft') prev();
    });

    mq.addEventListener('change', layout);
    layout();
  })();

  /* Reviews carousel */
  document.querySelectorAll('[data-carousel]').forEach((car) => {
    const track = car.querySelector('.review-track');
    const items = Array.from(track.children);
    const dotsBox = car.querySelector('.car-dots');
    const prevBtn = car.querySelector('[data-prev]');
    const nextBtn = car.querySelector('[data-next]');
    let positions = [];

    const step = () => {
      const a = items[0].getBoundingClientRect();
      const b = items[1] ? items[1].getBoundingClientRect() : a;
      return b.left - a.left || a.width;
    };
    const perView = () => Math.max(1, Math.round((track.clientWidth + 1) / step()));
    const current = () => Math.round(track.scrollLeft / step());

    const build = () => {
      const pages = Math.max(1, items.length - perView() + 1);
      positions = Array.from({ length: pages }, (_, i) => i);
      dotsBox.innerHTML = '';
      positions.forEach((i) => {
        const d = document.createElement('button');
        d.type = 'button';
        d.setAttribute('role', 'tab');
        d.setAttribute('aria-label', `Review ${i + 1}`);
        d.addEventListener('click', () => go(i));
        dotsBox.appendChild(d);
      });
      sync();
    };
    const go = (i) => {
      const max = positions.length - 1;
      i = Math.max(0, Math.min(max, i));
      track.scrollTo({ left: items[i].offsetLeft - items[0].offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    const sync = () => {
      const c = Math.min(current(), positions.length - 1);
      Array.from(dotsBox.children).forEach((d, i) => d.setAttribute('aria-selected', String(i === c)));
      prevBtn.disabled = c <= 0;
      nextBtn.disabled = c >= positions.length - 1;
    };

    prevBtn.addEventListener('click', () => go(current() - 1));
    nextBtn.addEventListener('click', () => go(current() + 1));
    let t;
    track.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(sync, 60); }, { passive: true });
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
    });
    window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(build, 150); });
    build();
  });

  /* Scroll animations: reveal on scroll, hero parallax, progress bar */
  (function () {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    const root = document.documentElement;
    const isPhone = window.matchMedia('(max-width: 640px)').matches;

    const groups = [
      ['.hero-copy > *', 'up', true],
      ['.about-photo', 'left', false],
      ['.about-copy', 'up', false],
      ['.about-facts li', 'right', true],
      ['.center-head', 'up', false],
      ['.why-grid li', 'up', true],
      ['.method-card', 'up', true],
      ['.panel-text', 'up', false],
      ['.panel-demo', 'right', false],
      [isPhone ? '.teacher-grid' : '.teacher', 'up', true],
      ['.deck-nav', 'up', false],
      ['.price-switch-row', 'up', false],
      ['.plan', 'up', true],
      ['.price-foot', 'up', false],
      ['.review-track', 'up', false],
      ['.carousel-nav', 'up', false],
      ['.trial-info > *', 'up', true],
      ['.trial-form', isPhone ? 'up' : 'right', false],
      ['.footer-row > *', 'up', true],
      ['.footer-bottom', 'up', false]
    ];

    const els = [];
    groups.forEach(([sel, kind, stagger]) => {
      const counters = new Map();
      document.querySelectorAll(sel).forEach((el) => {
        if (el.hasAttribute('data-reveal')) return;
        el.setAttribute('data-reveal', kind);
        if (stagger) {
          const n = counters.get(el.parentNode) || 0;
          counters.set(el.parentNode, n + 1);
          el.style.setProperty('--d', Math.min(n, 8));
        }
        els.push(el);
      });
    });

    root.classList.add('reveal-on');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => io.observe(el));
    /* clean up the will-change/blur once an element has finished revealing */
    document.addEventListener('transitionend', (e) => {
      if (e.target.classList && e.target.classList.contains('is-in')) e.target.classList.add('is-done');
    });

    /* progress bar + hero parallax */
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    const hero = document.querySelector('.hero');
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
      if (hero && y < window.innerHeight * 1.2) hero.style.setProperty('--sy', y.toFixed(1));
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  })();

  /* Custom cursor: .dot (8px) + .ring (32px) with lerp lag.
     On links/buttons the ring wraps the element, the dot hides and a pointing hand appears. */
  (function () {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const root = document.documentElement;
    const make = (cls) => {
      const el = document.createElement('div');
      el.className = cls;
      el.setAttribute('aria-hidden', 'true');
      document.body.appendChild(el);
      return el;
    };
    const ring = make('ring');
    const dot = make('dot');
    const hand = make('hand');
    hand.innerHTML = '<svg viewBox="0 0 24 24"><path d="M10 9.5V4a2 2 0 0 0-4 0v10l-1.6-1.6a2 2 0 0 0-2.83 2.82l3.6 3.6C6.66 20.3 8.4 22 12 22h2a8 8 0 0 0 8-8v-3a2 2 0 0 0-4 0v-1a2 2 0 0 0-4 0v-.5a2 2 0 0 0-4 0z"/><path d="M10 9.5V12M14 10v2M18 11v1.5"/></svg>';
    root.classList.add('has-cursor');

    const LINKS = 'a, button, [role="tab"], [role="radio"], .cselect-opt, .levels label';
    const TEXT = 'input:not([type="radio"]):not([type="checkbox"]), textarea';
    const SIZE = 32;
    const PAD = 6;
    let targetX = -100, targetY = -100;
    let currentX = -100, currentY = -100;
    let w = SIZE, h = SIZE, r = SIZE / 2;
    let link = null;
    let shown = false;
    let running = false;
    let radiusFor = null, radiusVal = 0;

    /* corner radius is read once per hovered element, not every frame */
    const radiusOf = (el) => {
      if (el !== radiusFor) { radiusFor = el; radiusVal = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0; }
      return radiusVal;
    };
    /* the animation loop only runs while something is moving */
    const kick = () => { if (!running) { running = true; requestAnimationFrame(loop); } };
    window.addEventListener('scroll', () => { if (link) kick(); }, { passive: true });
    window.addEventListener('resize', kick, { passive: true });

    document.addEventListener('mousemove', (e) => {
      kick();
      targetX = e.clientX;
      targetY = e.clientY;
      if (!shown) {
        shown = true;
        currentX = targetX;
        currentY = targetY;
        root.classList.add('cursor-shown');
      }
      const t = e.target;
      link = (t.closest && t.closest(LINKS)) || null;
      if (link && link.disabled) link = null;
      root.classList.toggle('cursor-hover', !!link);
      root.classList.toggle('cursor-text', !!(t.closest && t.closest(TEXT)));
    }, { passive: true });
    document.addEventListener('mouseleave', () => { shown = false; root.classList.remove('cursor-shown'); });
    document.addEventListener('mousedown', () => root.classList.add('cursor-down'));
    document.addEventListener('mouseup', () => root.classList.remove('cursor-down'));

    const loop = () => {
      /* where the ring should be: around the hovered element, or a 32px circle on the mouse */
      let tx = targetX, ty = targetY, tw = SIZE, th = SIZE, tr = SIZE / 2;
      if (link && link.isConnected) {
        const b = link.getBoundingClientRect();
        if (b.width <= 720 && b.height <= 420) {
          tx = b.left + b.width / 2;
          ty = b.top + b.height / 2;
          tw = b.width + PAD * 2;
          th = b.height + PAD * 2;
          tr = Math.min(radiusOf(link) + PAD, th / 2);
        } else {
          tw = th = SIZE * 2;
          tr = SIZE;
        }
      }
      currentX += (tx - currentX) * 0.12;
      currentY += (ty - currentY) * 0.12;
      w += (tw - w) * 0.2;
      h += (th - h) * 0.2;
      r += (tr - r) * 0.2;
      ring.style.width = w.toFixed(2) + 'px';
      ring.style.height = h.toFixed(2) + 'px';
      ring.style.borderRadius = r.toFixed(2) + 'px';
      ring.style.transform = 'translate3d(' + (currentX - w / 2).toFixed(2) + 'px,' + (currentY - h / 2).toFixed(2) + 'px,0)';
      dot.style.transform = 'translate3d(' + targetX + 'px,' + targetY + 'px,0)';
      hand.style.transform = 'translate3d(' + (targetX - 9) + 'px,' + (targetY - 2) + 'px,0)';
      /* settled? stop until the next mousemove / scroll (hovered elements may still move, e.g. lift on hover) */
      const settled = Math.abs(tx - currentX) < 0.1 && Math.abs(ty - currentY) < 0.1 &&
                      Math.abs(tw - w) < 0.1 && Math.abs(th - h) < 0.1 && Math.abs(tr - r) < 0.1;
      if (settled && !link) { running = false; return; }
      requestAnimationFrame(loop);
    };
    kick();
  })();

  /* Logo (header + footer): scroll to the very top.
     #top is the sticky header, so the browser's own anchor jump would not move. */
  document.querySelectorAll('a.logo, a[href="#top"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      if (typeof setMenu === 'function') setMenu(false);
    });
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
