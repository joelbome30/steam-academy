import React from 'react';
import { InteriorPage } from '../../../InteriorPage.jsx';

export default function Page() {
  return (
    <InteriorPage rootPath="../../" pagesPath="../" footerSocialHref="../redes-sociales.html" currentBlog>
      <article className="article-page container">
        <a className="breadcrumb" href="../blog.html">← Volver al blog</a>
        <header className="article-header">
          <p className="eyebrow">Desarrollo web · 24 ago 2025 · Erick Rios</p>
          <h1>Proyecto Modo Oscuro Dinámico: Dale Vida a Tu Sitio con JavaScript y CSS</h1>
          <p className="detail-intro">Una práctica de interfaz para alternar entre temas con estilos CSS y acciones en JavaScript.</p>
        </header>
        <figure className="article-image article-image-official"><img src="../../assets/blog-cover-modo-oscuro.svg" alt="Ilustración editorial del modo claro y oscuro, creada para este catálogo" width="960" height="640" decoding="async" fetchPriority="high" /></figure>
        <div className="article-copy">
          <h2>Sobre esta publicación</h2>
          <p>Una práctica de interfaz para alternar entre temas con estilos CSS y acciones en JavaScript.</p>
          <p>Esta ficha reúne el título, la fecha y la descripción publicados por STEAM Academy. El desarrollo completo, los pasos y los recursos se consultan en el artículo original.</p>
          <a className="button button-dark" href="https://www.steamacademy.com.co/post/proyecto-modo-oscuro-din%C3%A1mico-dale-vida-a-tu-sitio-con-javascript-y-css" target="_blank" rel="noopener noreferrer">Leer publicación completa en STEAM Academy <span aria-hidden="true">↗</span></a>
        </div>
        <a className="text-link" href="../blog.html">Volver al archivo del blog ←</a>
      </article>
    </InteriorPage>
  );
}
