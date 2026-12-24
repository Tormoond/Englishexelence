/* Shared: the visitor asked the system for less motion */
export const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;
