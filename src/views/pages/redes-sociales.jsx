import React from 'react';
import { InteriorPage } from '../../InteriorPage.jsx';

export default function Page() {
  return (
    <InteriorPage rootPath="../" pagesPath="">
      <section className="social-hub container" aria-labelledby="social-title">
        <div className="social-profile">
          <img src="../assets/logo.png" alt="Logotipo de STEAM Academy" width="175" height="64" />
          <p className="eyebrow">STEAM Academy · Barranquilla</p>
          <h1 id="social-title">Conectemos.</h1>
          <p>Sigue nuestros canales y descubre más sobre ciencia, tecnología, creación y aprendizaje.</p>
        </div>
        <div className="social-hub-links" aria-label="Canales oficiales de STEAM Academy">{"\n    "}<a className="social-hub-link" href="https://www.instagram.com/steamacademy.co/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
        </svg><span><strong>Instagram</strong><small>@steamacademy.co</small></span><b aria-hidden="true">↗</b></a>{"\n    "}<a className="social-hub-link" href="https://www.tiktok.com/@steamacademy.co" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.1V2h-4.2v13.67a2.91 2.91 0 1 1-2.9-3.1c.3 0 .6.03.88.12V8.4a7.1 7.1 0 1 0 6.23 7.05V9.1a8.96 8.96 0 0 0 5.24 1.68V6.6c-.5.1-1 .13-1.48.09Z" />
        </svg><span><strong>TikTok</strong><small>@steamacademy.co</small></span><b aria-hidden="true">↗</b></a>{"\n    "}<a className="social-hub-link" href="https://wa.me/573006388207?text=%C2%A1Hola!%20Quisiera%20recibir%20informaci%C3%B3n%20sobre%20STEAM%20Academy%20y%20sus%20cursos." target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M20.52 3.48A11.8 11.8 0 0 0 12.13 0C5.6 0 .29 5.3.29 11.84c0 2.08.55 4.1 1.59 5.88L.2 24l6.43-1.68a11.82 11.82 0 0 0 5.5 1.36h.01c6.53 0 11.84-5.31 11.84-11.84 0-3.16-1.23-6.13-3.46-8.36ZM12.14 21.7h-.01a9.8 9.8 0 0 1-4.99-1.36l-.36-.21-3.82 1 1.02-3.72-.24-.38a9.83 9.83 0 1 1 8.4 4.67Zm5.39-7.36c-.3-.15-1.8-.89-2.08-.99-.28-.1-.48-.15-.68.15-.2.3-.78.99-.96 1.19-.17.2-.35.23-.65.08-.3-.15-1.26-.46-2.4-1.46-.89-.8-1.49-1.79-1.66-2.09-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.64-.93-2.25-.24-.59-.49-.5-.68-.51h-.58c-.2 0-.53.08-.81.38-.28.3-1.06 1.04-1.06 2.53s1.09 2.93 1.24 3.13c.15.2 2.14 3.27 5.18 4.59.72.31 1.29.5 1.73.64.73.23 1.4.2 1.92.12.59-.09 1.8-.74 2.05-1.44.25-.71.25-1.32.18-1.44-.08-.13-.28-.2-.58-.35Z" />
        </svg><span><strong>WhatsApp</strong><small>Escríbenos para recibir información</small></span><b aria-hidden="true">↗</b></a>{"\n  "}</div>
        <p className="social-hub-footnote">Perfiles vinculados desde los canales oficiales de STEAM Academy.</p>
      </section>
    </InteriorPage>
  );
}
