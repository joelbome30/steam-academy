import { useRef } from 'react';
import { animateUI } from './motion.js';

export function useCookiesDialog() {
  const dialog = useRef(null);
  const trigger = useRef(null);
  const closeButton = useRef(null);
  const closing = useRef(false);

  function show() {
    dialog.current.showModal();
    closeButton.current.focus();
    animateUI(dialog.current, [
      { opacity: 0, transform: 'translateY(12px)' },
      { opacity: 1, transform: 'none' },
    ], 240);
  }

  async function close() {
    const element = dialog.current;
    if (!element.open || closing.current) return;
    closing.current = true;
    const animation = animateUI(element, [
      { opacity: 1, transform: 'none' },
      { opacity: 0, transform: 'translateY(8px)' },
    ], 180);
    if (animation) await animation.finished.catch(() => {});
    element.close();
    closing.current = false;
  }

  return { dialog, trigger, closeButton, show, close };
}
