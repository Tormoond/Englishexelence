import { reduceMotion } from './reduced-motion';

/* Teachers: a card-shuffle deck on phones (swipe, buttons, arrow keys) */
const deckRef = document.querySelector('.js-teachers-deck');

if (deckRef) {
  const cardRefs = Array.from(deckRef.querySelectorAll('.js-teacher'));
  const counterRef = document.querySelector('.js-deck-current');
  const phoneQuery = window.matchMedia('(max-width: 640px)');
  let order = cardRefs.slice();
  let busy = false;

  const layout = () => {
    if (!phoneQuery.matches) {
      cardRefs.forEach(c => {
        c.removeAttribute('data-pos');
        c.style.transform = '';
        c.inert = false;
        c.removeAttribute('aria-hidden');
      });
      return;
    }
    order.forEach((c, i) => {
      c.dataset.pos = String(Math.min(i, 3));
      c.style.transform = '';
      c.inert = i !== 0;
      if (i !== 0) c.setAttribute('aria-hidden', 'true');
      else c.removeAttribute('aria-hidden');
    });
    if (counterRef)
      counterRef.textContent = String(cardRefs.indexOf(order[0]) + 1);
  };

  const next = dir => {
    if (busy || !phoneQuery.matches) return;
    busy = true;
    const top = order[0];
    top.classList.add(dir < 0 ? 'fly-left' : 'fly-right');
    setTimeout(
      () => {
        order.push(order.shift());
        top.classList.remove('fly-left', 'fly-right');
        layout();
        busy = false;
      },
      reduceMotion ? 0 : 320
    );
  };
  const prev = () => {
    if (busy || !phoneQuery.matches) return;
    busy = true;
    const last = order[order.length - 1];
    last.classList.add('enter');
    order.unshift(order.pop());
    layout();
    void last.offsetWidth;
    last.classList.remove('enter');
    setTimeout(
      () => {
        busy = false;
      },
      reduceMotion ? 0 : 350
    );
  };

  document
    .querySelector('.js-deck-next')
    ?.addEventListener('click', () => next(-1));
  document.querySelector('.js-deck-prev')?.addEventListener('click', prev);

  /* drag / swipe the top card */
  let startX = 0,
    dx = 0,
    dragging = null;
  deckRef.addEventListener('pointerdown', e => {
    const card = e.target.closest('.js-teacher');
    if (!phoneQuery.matches || busy || card !== order[0]) return;
    dragging = card;
    startX = e.clientX;
    dx = 0;
    card.classList.add('is-dragging');
    card.setPointerCapture(e.pointerId);
  });
  deckRef.addEventListener('pointermove', e => {
    if (!dragging) return;
    dx = e.clientX - startX;
    dragging.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
  });
  const end = () => {
    if (!dragging) return;
    const card = dragging;
    dragging = null;
    card.classList.remove('is-dragging');
    if (Math.abs(dx) > 70) {
      card.style.transform = '';
      next(dx < 0 ? -1 : 1);
    } else card.style.transform = '';
  };
  deckRef.addEventListener('pointerup', end);
  deckRef.addEventListener('pointercancel', end);
  deckRef.addEventListener('keydown', e => {
    if (!phoneQuery.matches) return;
    if (e.key === 'ArrowRight') next(-1);
    if (e.key === 'ArrowLeft') prev();
  });

  phoneQuery.addEventListener('change', layout);
  layout();
}
