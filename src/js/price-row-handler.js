/* Phone: the swipeable price row opens centred on the most popular plan */
const rowRef = document.querySelector('.js-price-row');
const featuredRef = document.querySelector('.js-price-featured');

if (rowRef && featuredRef) {
  const center = () => {
    if (!window.matchMedia('(max-width: 640px)').matches) return;
    rowRef.scrollLeft =
      featuredRef.offsetLeft -
      (rowRef.clientWidth - featuredRef.offsetWidth) / 2;
  };
  center();
  window.addEventListener('load', center, { once: true });
}
