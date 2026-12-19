import React from 'react';
import { InteriorPage } from '../../../InteriorPage.jsx';

export default function Page() {
  return (
    <InteriorPage rootPath="../../" pagesPath="../" footerSocialHref="../redes-sociales.html" currentBlog>
      <article className="article-page container">
        <a className="breadcrumb" href="../blog.html">← Volver al blog</a>
        <header className="article-header">
          <p className="eyebrow">Diseño web · 17 ago 2025 · Erick Rios</p>
          <h1>Proyecto Clon de Tinkercad: Crea tu Propia Landing Page Responsiva con HTML y CSS</h1>
          <p className="detail-intro">Una práctica de diseño web para estructurar una página de presentación adaptable a móvil y escritorio.</p>
        </header>
        <figure className="article-image article-image-official"><img src="https://static.wixstatic.com/media/3ed36b_2d40ba9930fe4ecf98cc5217b23d9acc~mv2.png/v1/fill/w_640%2Ch_855%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/3ed36b_2d40ba9930fe4ecf98cc5217b23d9acc~mv2.webp" alt="Portada oficial del artículo: Proyecto Clon de Tinkercad: Crea tu Propia Landing Page Responsiva con HTML y CSS" width="640" height="855" decoding="async" fetchPriority="high" /></figure>
        <div className="article-copy">
          <h2>Sobre esta publicación</h2>
          <p>Una práctica de diseño web para estructurar una página de presentación adaptable a móvil y escritorio.</p>
          <p>Esta ficha reúne el título, la fecha y la descripción publicados por STEAM Academy. El desarrollo completo, los pasos y los recursos se consultan en el artículo original.</p>
          <a className="button button-dark" href="https://www.steamacademy.com.co/post/proyecto-clon-de-tinkercad-crea-tu-propia-landing-page-responsiva-con-html-y-css" target="_blank" rel="noopener noreferrer">Leer publicación completa en STEAM Academy <span aria-hidden="true">↗</span></a>
        </div>
        <a className="text-link" href="../blog.html">Volver al archivo del blog ←</a>
      </article>
    </InteriorPage>
  );
}
