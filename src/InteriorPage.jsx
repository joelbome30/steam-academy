import React from 'react';
import { SiteHeader } from './SiteHeader.jsx';

export function InteriorPage({ rootPath, pagesPath, footerSocialHref, currentBlog = false, children }) {
  const home = `${rootPath}index.html`;
  const contact = (
    <a className="nav-cta" href={`${home}#experiencia`}>
      Hable con el equipo <span aria-hidden="true">↗</span>
    </a>
  );

  return (
    <>
      <SiteHeader brandHref={home} logoSrc={`${rootPath}assets/logo.png`} cta={contact}>
        <a href={home}>Home</a>
        <a href={`${pagesPath}cursos.html`}>Cursos</a>
        <a href={`${home}#metodologia`}>Sobre STEAM</a>
        <a href={`${pagesPath}blog.html`} aria-current={currentBlog ? 'page' : undefined}>Blog</a>
        <a href={`${pagesPath}redes-sociales.html`}>Redes sociales</a>
      </SiteHeader>
      <main id="contenido" tabIndex="-1">{children}</main>
      {footerSocialHref && (
        <footer className="inner-footer">
          <div className="container">
            <a className="text-link" href={home}>← Volver a STEAM Academy</a>
            <p>Robótica y programación para aprender creando.</p>
            <a href={footerSocialHref}>Redes sociales</a>
          </div>
        </footer>
      )}
    </>
  );
}
