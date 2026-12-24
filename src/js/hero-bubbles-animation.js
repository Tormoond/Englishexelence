import { GREETINGS } from './greeting-words';
import { reduceMotion } from './reduced-motion';

/*
 * The headline writes a language, a speech bubble answers in it. The two bubbles take
 * turns: one draws back into its tail, then speaks the new greeting out of it.
 */
const bubbleRefs = document.querySelectorAll('.js-bubble');

if (bubbleRefs.length && !reduceMotion) {
  const ANSWER_AFTER = 860; // the word is almost written by then
  let turn = 0;

  // the hero intro moves the bubbles itself until it has finished
  const inIntro = ref =>
    document.documentElement.classList.contains('hero-anim-pending') ||
    ref.style.opacity !== '' ||
    ref.style.scale !== '';

  const answer = async (ref, { says, lang }) => {
    if (inIntro(ref)) return;
    turn += 1;
    const transformOrigin = ref.dataset.tail;
    const leave = ref.animate(
      [
        { scale: 1, opacity: 1, transformOrigin },
        { scale: 0.3, opacity: 0, transformOrigin },
      ],
      {
        duration: 150,
        easing: 'cubic-bezier(0.5, 0, 0.75, 0)',
        fill: 'forwards',
      }
    );
    await leave.finished;
    ref.textContent = says;
    ref.lang = lang;
    ref.animate(
      [
        { scale: 0.3, opacity: 0, transformOrigin },
        { opacity: 1, offset: 0.35 },
        { scale: 1, opacity: 1, transformOrigin },
      ],
      { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
    );
    leave.cancel();
  };

  document.addEventListener('headlinelanguage', ({ detail }) => {
    setTimeout(
      () => answer(bubbleRefs[turn % bubbleRefs.length], GREETINGS[detail]),
      ANSWER_AFTER
    );
  });
}
