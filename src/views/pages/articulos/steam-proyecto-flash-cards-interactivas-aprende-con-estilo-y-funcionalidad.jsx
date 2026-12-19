import React from 'react';
import { InteriorPage } from '../../../InteriorPage.jsx';

export default function Page() {
  return (
    <InteriorPage rootPath="../../" pagesPath="../" footerSocialHref="../redes-sociales.html" currentBlog>
      <article className="article-page container">
        <a className="breadcrumb" href="../blog.html">← Volver al blog</a>
        <header className="article-header">
          <p className="eyebrow">Desarrollo web · 19 ago 2025 · Erick Rios</p>
          <h1>Proyecto Flash Cards Interactivas: Aprende con Estilo y Funcionalidad</h1>
          <p className="detail-intro">Una actividad de interfaz para crear tarjetas de estudio que revelan información al interactuar.</p>
        </header>
        <figure className="article-image article-image-official"><img src="https://static.wixstatic.com/media/3ed36b_1ff1078e1df74656837f9673512349a0~mv2.png/v1/fill/w_640%2Ch_855%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/3ed36b_1ff1078e1df74656837f9673512349a0~mv2.webp" alt="Portada oficial del artículo: Proyecto Flash Cards Interactivas: Aprende con Estilo y Funcionalidad" width="640" height="855" decoding="async" fetchPriority="high" /></figure>
        <div className="article-copy">
          <h2>Sobre esta publicación</h2>
          <p>Una actividad de interfaz para crear tarjetas de estudio que revelan información al interactuar.</p>
          <p>Esta ficha reúne el título, la fecha y la descripción publicados por STEAM Academy. El desarrollo completo, los pasos y los recursos se consultan en el artículo original.</p>
          <a className="button button-dark" href="https://www.steamacademy.com.co/post/proyecto-flash-cards-interactivas-aprende-con-estilo-y-funcionalidad" target="_blank" rel="noopener noreferrer">Leer publicación completa en STEAM Academy <span aria-hidden="true">↗</span></a>
        </div>
        <a className="text-link" href="../blog.html">Volver al archivo del blog ←</a>
      </article>
    </InteriorPage>
  );
}
