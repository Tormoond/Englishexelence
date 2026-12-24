import { reduceMotion } from './reduced-motion';

/* Each method demo performs a few seconds of a lesson when seen, and again when its tab is reopened */
const demoRefs = document.querySelectorAll('.js-method-demo');

if (demoRefs.length && !reduceMotion) {
  // order of the waveform bars, and of the verb endings (down each column)
  document
    .querySelectorAll('.js-demo-wave i')
    .forEach((bar, i) => bar.style.setProperty('--i', i));
  const endingRefs = document.querySelectorAll('.js-demo-verbs b');
  endingRefs.forEach((ending, i) => {
    const column = (i % 2) * (endingRefs.length / 2);
    ending.style.setProperty('--i', Math.floor(i / 2) + column);
  });

  const timeRef = document.querySelector('.js-demo-time');
  const timeText = timeRef.textContent;
  const total = timeText.split('/')[1];
  let frame = 0;
  const runClock = () => {
    cancelAnimationFrame(frame);
    const start = performance.now();
    const tick = now => {
      const k = Math.min(1, Math.max(0, (now - start) / 2450));
      const seconds = String(Math.floor(42 * k)).padStart(2, '0');
      timeRef.textContent = k < 1 ? `0:${seconds} /${total}` : timeText;
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(({ target: demo, isIntersecting }) => {
        if (demo.closest('[role="tabpanel"]').hidden) {
          demo.classList.remove('is-live');
          return;
        }
        if (!isIntersecting || demo.classList.contains('is-live')) return;
        demo.classList.add('is-live');
        if (demo.contains(timeRef)) runClock();
      });
    },
    { threshold: 0.45 }
  );
  demoRefs.forEach(demo => observer.observe(demo));
}
