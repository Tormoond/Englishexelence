/* html.hero-anim-pending is set in the <head> before first paint, only when the intro is worth it */
if (document.documentElement.classList.contains('hero-anim-pending')) {
  import('./hero-intro-animation').catch(() => {
    document.documentElement.classList.remove('hero-anim-pending');
  });
}
