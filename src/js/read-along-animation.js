import { reduceMotion } from './reduced-motion';
import { onScrollFrame } from './scroll';

/* The paragraph darkens word by word as the visitor reads down the page */
const textRef = document.querySelector('.js-read-along');

if (textRef && !reduceMotion) {
  // one span per word; spaces stay as text, so it wraps and reads as before
  const words = [];
  const parts = textRef.textContent.trim().split(/(\s+)/);
  textRef.textContent = '';
  parts.forEach(part => {
    if (!part.trim()) {
      textRef.append(' ');
      return;
    }
    const span = document.createElement('span');
    span.className = 'read-word';
    span.textContent = part;
    words.push(span);
    textRef.append(span);
  });

  let read = 0;
  const update = () => {
    if (read >= words.length) return;
    // starts when the text is well on screen, done by the time it reaches the middle
    const vh = window.innerHeight;
    const { top } = textRef.getBoundingClientRect();
    const k = (vh * 0.82 - top) / (vh * 0.38);
    const target = Math.min(words.length, Math.ceil(k * words.length));
    for (; read < target; read += 1) words[read].classList.add('is-read');
  };
  onScrollFrame(update);
  update();
}
