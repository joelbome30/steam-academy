import React, { useEffect, useRef, useState } from 'react';

export function SiteHeader({ home = false, brandHref, logoSrc, cta, children }) {
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const navigation = useRef(null);

  useEffect(() => {
    if (!home || !open) return;

    const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = matchMedia('(min-width: 801px)');
    const animation = motionPreference.matches ? undefined : navigation.current.animate?.(
      [{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }],
      { duration: 240, easing: 'cubic-bezier(.22,1,.36,1)' },
    );
    const finishAnimation = () => {
      if (motionPreference.matches) animation?.finish();
    };
    const close = () => setOpen(false);
    const closeOutside = event => {
      if (!navigation.current.contains(event.target) && !menu.current.contains(event.target)) close();
    };
    const closeOnEscape = event => {
      if (event.key !== 'Escape') return;
      close();
      menu.current.focus();
    };

    motionPreference.addEventListener('change', finishAnimation);
    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      animation?.cancel();
      motionPreference.removeEventListener('change', finishAnimation);
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [home, open]);

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <header className="header container">
        <a className="brand" href={brandHref} aria-label="STEAM Academy, inicio">
          <img src={logoSrc} width="175" height="64" alt="" fetchPriority={home ? 'high' : undefined} />
        </a>
        <nav
          ref={navigation}
          id="navigation"
          className={open ? 'is-open' : undefined}
          aria-label="Navegación principal"
          onClick={event => { if (event.target.closest('a')) setOpen(false); }}
        >
          {children}
        </nav>
        {cta}
        <button
          ref={menu}
          className="menu-toggle"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(previous => !previous)}
        >
          <span />
          <span />
        </button>
      </header>
    </>
  );
}
