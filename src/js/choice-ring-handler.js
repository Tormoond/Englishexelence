/* Option tiles: one frame travels to the chosen tile, like the pill in the navigation */
document.querySelectorAll('.js-choices').forEach(groupRef => {
  const ringRef = document.createElement('span');
  ringRef.className = 'choice-ring';
  ringRef.setAttribute('aria-hidden', 'true');
  groupRef.appendChild(ringRef);
  groupRef.classList.add('has-ring');

  let shown = false;
  const place = () => {
    const tile = groupRef.querySelector('input:checked')?.parentElement;
    ringRef.classList.toggle('is-shown', !!tile);
    if (!tile) {
      shown = false;
      return;
    }
    if (!shown) ringRef.style.transition = 'opacity .2s'; // the first choice appears in place
    ringRef.style.width = `${tile.offsetWidth}px`;
    ringRef.style.height = `${tile.offsetHeight}px`;
    ringRef.style.transform = `translate(${tile.offsetLeft}px, ${tile.offsetTop}px)`;
    if (!shown) {
      void ringRef.offsetWidth;
      ringRef.style.transition = '';
      shown = true;
    }
  };
  groupRef.addEventListener('change', place);
  new ResizeObserver(place).observe(groupRef);
  place();
});
