import { reduceMotion } from './reduced-motion';

/* Shared: a handwritten word (.script-word) is wiped away and the next one is written */
const timers = new WeakMap();
const WIPE = 330;

export const rewriteWord = (wordRef, text) => {
  clearTimeout(timers.get(wordRef));
  if (reduceMotion) {
    wordRef.textContent = text;
    return;
  }
  wordRef.classList.remove('in');
  wordRef.classList.add('out');
  timers.set(
    wordRef,
    setTimeout(() => {
      wordRef.textContent = text;
      wordRef.classList.remove('out');
      wordRef.classList.add('in');
    }, WIPE)
  );
};
