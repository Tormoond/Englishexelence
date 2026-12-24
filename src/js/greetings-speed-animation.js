import { reduceMotion } from './reduced-motion';
import { onScrollFrame } from './scroll';

/* The greeting ribbon hurries with the scroll and calms down after it */
const ribbonRef = document.querySelector('.js-greetings');
const trackRef = document.querySelector('.js-greetings-track');
const animation = trackRef?.getAnimations?.()[0];

if (animation && !reduceMotion) {
  let rate = 1;
  let target = 1;
  let running = false;
  let lastY = window.scrollY;

  const ease = () => {
    rate += (target - rate) * 0.12;
    target += (1 - target) * 0.08;
    const calm = Math.abs(rate - 1) < 0.02 && Math.abs(target - 1) < 0.02;
    if (calm) {
      rate = 1;
      target = 1;
      running = false;
    }
    animation.playbackRate = rate;
    if (!calm) requestAnimationFrame(ease);
  };

  onScrollFrame(() => {
    const distance = Math.abs(window.scrollY - lastY);
    lastY = window.scrollY;
    if (ribbonRef.classList.contains('is-paused')) return;
    target = Math.max(target, 1 + Math.min(4, distance / 14));
    if (!running && target > 1.05) {
      running = true;
      requestAnimationFrame(ease);
    }
  });
}
