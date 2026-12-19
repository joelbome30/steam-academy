import React, { useEffect, useRef } from 'react';
import { animateUI } from './motion.js';

export function AnimatedDisclosure({ className, initiallyOpen = false, summary, answerClass, children }) {
  const details = useRef(null);
  const panel = useRef(null);
  const animation = useRef(null);
  const targetOpen = useRef(initiallyOpen);

  useEffect(() => () => {
    animation.current?.cancel();
    animation.current = null;
  }, []);

  function toggle(event) {
    event.preventDefault();
    const element = details.current;
    const answer = panel.current;
    // The native disclosure can already have been used before hydration.
    const shouldOpen = !(animation.current ? targetOpen.current : element.open);
    targetOpen.current = shouldOpen;
    const height = element.open ? answer.getBoundingClientRect().height : 0;
    const opacity = element.open ? Number.parseFloat(getComputedStyle(answer).opacity) || 0 : 0;
    animation.current?.cancel();
    animation.current = null;

    const clearStyles = () => {
      answer.style.height = '';
      answer.style.opacity = '';
      answer.style.overflow = '';
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !answer.animate) {
      element.open = shouldOpen;
      clearStyles();
      return;
    }

    element.open = true;
    answer.style.height = `${height}px`;
    answer.style.opacity = String(opacity);
    answer.style.overflow = 'hidden';
    const transition = animateUI(answer, [
      { height: `${height}px`, opacity },
      { height: shouldOpen ? `${answer.scrollHeight}px` : '0px', opacity: shouldOpen ? 1 : 0 },
    ], 360, 0, 'both');
    if (!transition) {
      element.open = shouldOpen;
      clearStyles();
      return;
    }
    animation.current = transition;
    transition.finished.then(() => {
      if (animation.current !== transition) return;
      animation.current = null;
      element.open = shouldOpen;
      clearStyles();
      transition.cancel();
    }).catch(() => {});
  }

  return (
    <details ref={details} className={className} open={initiallyOpen}>
      <summary onClick={toggle}>{summary}</summary>
      <div ref={panel} className={answerClass}>{children}</div>
    </details>
  );
}
