export function animateUI(element, frames, duration = 320, delay = 0, fill = 'auto') {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if (!element?.animate || preference.matches) return;
  const animation = element.animate(frames, { duration, delay, fill, easing: 'cubic-bezier(.22,1,.36,1)' });
  const finish = event => { if (event.matches) animation.finish(); };
  preference.addEventListener('change', finish);
  const cleanup = () => preference.removeEventListener('change', finish);
  animation.addEventListener('finish', cleanup, { once: true });
  animation.addEventListener('cancel', cleanup, { once: true });
  return animation;
}
