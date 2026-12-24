import { rewriteWord } from './rewrite-word';

/* "Start your language journey today!" names the language chosen in the form */
const noteRef = document.querySelector('.js-trial-note');
const noteWordRef = document.querySelector('.js-trial-note-word');
const languageRef = document.getElementById('f-lang');

if (noteRef && noteWordRef && languageRef) {
  let visible = false;
  let written = noteWordRef.textContent;

  // out of sight nothing is rewritten: the visitor sees the pen when the note is on screen
  const update = () => {
    const language = languageRef.value;
    if (!visible || !language || language === written) return;
    written = language;
    rewriteWord(noteWordRef, language);
  };
  languageRef.addEventListener('change', update);
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      update();
    },
    { threshold: 0.9 }
  ).observe(noteRef);
}
