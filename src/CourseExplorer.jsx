import React, { Children, cloneElement, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animateUI } from './motion.js';

export function CourseExplorer({ tabs, children }) {
  const [interactive, setInteractive] = useState(false);
  const [active, setActive] = useState(0);
  const previousActive = useRef(0);
  const tabList = useRef(null);
  const panelList = useRef(null);
  const tabCount = Children.count(tabs);

  useLayoutEffect(() => setInteractive(true), []);
  useEffect(() => {
    if (active === previousActive.current) return;
    previousActive.current = active;
    const animation = animateUI(panelList.current.children[active], [
      { opacity: 0, transform: 'translateY(16px) scale(.985)' },
      { opacity: 1, transform: 'none' },
    ], 420);
    return () => animation?.cancel();
  }, [active]);

  function handleKey(event, index) {
    let next;
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        next = (index + 1) % tabCount;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        next = (index + tabCount - 1) % tabCount;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = tabCount - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActive(next);
    tabList.current.children[next].focus();
  }

  return (
    <div className={interactive ? 'course-explorer is-interactive' : 'course-explorer'}>
      <div ref={tabList} className="course-tabs" role="tablist" aria-label="Elija un curso" hidden={!interactive}>
        {Children.map(tabs, (tab, index) => cloneElement(tab, {
          'aria-selected': index === active,
          tabIndex: index === active ? (interactive ? 0 : undefined) : -1,
          onClick: () => setActive(index),
          onKeyDown: event => handleKey(event, index),
        }))}
      </div>
      <div className="course-grid" ref={panelList}>
        {Children.map(children, (panel, index) => interactive ? cloneElement(panel, {
          role: 'tabpanel',
          'aria-labelledby': tabs[index].props.id,
          tabIndex: 0,
          hidden: index !== active,
        }) : panel)}
      </div>
    </div>
  );
}
