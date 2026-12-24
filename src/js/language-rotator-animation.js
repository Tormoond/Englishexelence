import { GREETINGS } from './greeting-words';
import { reduceMotion } from './reduced-motion';
import { rewriteWord } from './rewrite-word';

/*
 * The language in the headline is wiped away and the next one is written.
 * Fires "headlinelanguage" on document, so the speech bubbles can answer.
 */
const rotatorRef = document.querySelector('.js-lang-rotator');
const wordRef = document.querySelector('.js-lang-word');
const heroRef = document.querySelector('.js-hero');

const LANGUAGES = Object.keys(GREETINGS);

if (rotatorRef && wordRef) {
  // reserve room for the longest language, so the headline never re-wraps
  const fitWidth = () => {
    const probe = wordRef.cloneNode();
    probe.className = '';
    probe.style.cssText =
      'position:absolute;visibility:hidden;white-space:nowrap';
    rotatorRef.appendChild(probe);
    const widths = LANGUAGES.map(language => {
      probe.textContent = language;
      return probe.getBoundingClientRect().width;
    });
    probe.remove();
    rotatorRef.style.width = `${Math.ceil(Math.max(...widths)) + 6}px`;
  };
  document.fonts.ready.then(fitWidth);
  window.addEventListener('resize', fitWidth);

  if (!reduceMotion) {
    let index = 0;
    setInterval(() => {
      if (document.hidden || heroRef?.classList.contains('is-paused')) return;
      index = (index + 1) % LANGUAGES.length;
      rewriteWord(wordRef, LANGUAGES[index]);
      document.dispatchEvent(
        new CustomEvent('headlinelanguage', { detail: LANGUAGES[index] })
      );
    }, 2600);
  }
}
