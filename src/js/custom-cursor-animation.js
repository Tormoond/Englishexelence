import sprite from '../img/icons.svg';

/*
 * Mouse only: a dot with a lagging ring. On links and buttons the ring wraps
 * the element and a pointing hand replaces the dot.
 */
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const root = document.documentElement;
  const make = cls => {
    const el = document.createElement('div');
    el.className = cls;
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
    return el;
  };
  const ringRef = make('ring');
  const dotRef = make('dot');
  const handRef = make('hand');
  handRef.innerHTML = `<svg><use href="${sprite}#icon-hand"></use></svg>`;
  root.classList.add('has-cursor');

  const LINKS =
    'a, button, [role="tab"], [role="radio"], .cselect-opt, .levels label';
  const TEXT = 'input:not([type="radio"]):not([type="checkbox"]), textarea';
  const SIZE = 32;
  const PAD = 6;
  let targetX = -100,
    targetY = -100;
  let currentX = -100,
    currentY = -100;
  let w = SIZE,
    h = SIZE,
    r = SIZE / 2;
  let link = null;
  let shown = false;
  let running = false;
  let radiusFor = null,
    radiusVal = 0;

  /* corner radius is read once per hovered element, not every frame */
  const radiusOf = el => {
    if (el !== radiusFor) {
      radiusFor = el;
      radiusVal = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
    }
    return radiusVal;
  };
  /* the animation loop only runs while something is moving */
  const kick = () => {
    if (!running) {
      running = true;
      requestAnimationFrame(loop);
    }
  };
  window.addEventListener(
    'scroll',
    () => {
      if (link) kick();
    },
    { passive: true }
  );
  window.addEventListener('resize', kick, { passive: true });

  document.addEventListener(
    'mousemove',
    e => {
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
    },
    { passive: true }
  );
  document.addEventListener('mouseleave', () => {
    shown = false;
    root.classList.remove('cursor-shown');
  });
  document.addEventListener('mousedown', () =>
    root.classList.add('cursor-down')
  );
  document.addEventListener('mouseup', () =>
    root.classList.remove('cursor-down')
  );

  const loop = () => {
    /* where the ring should be: around the hovered element, or a 32px circle on the mouse */
    let tx = targetX,
      ty = targetY,
      tw = SIZE,
      th = SIZE,
      tr = SIZE / 2;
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
    ringRef.style.width = w.toFixed(2) + 'px';
    ringRef.style.height = h.toFixed(2) + 'px';
    ringRef.style.borderRadius = r.toFixed(2) + 'px';
    ringRef.style.transform =
      'translate3d(' +
      (currentX - w / 2).toFixed(2) +
      'px,' +
      (currentY - h / 2).toFixed(2) +
      'px,0)';
    dotRef.style.transform =
      'translate3d(' + targetX + 'px,' + targetY + 'px,0)';
    handRef.style.transform =
      'translate3d(' + (targetX - 9) + 'px,' + (targetY - 2) + 'px,0)';
    /* settled? stop until the next mousemove / scroll (hovered elements may still move, e.g. lift on hover) */
    const settled =
      Math.abs(tx - currentX) < 0.1 &&
      Math.abs(ty - currentY) < 0.1 &&
      Math.abs(tw - w) < 0.1 &&
      Math.abs(th - h) < 0.1 &&
      Math.abs(tr - r) < 0.1;
    if (settled && !link) {
      running = false;
      return;
    }
    requestAnimationFrame(loop);
  };
  kick();
}
