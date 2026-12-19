import React from 'react';
import { InteriorPage } from '../../../InteriorPage.jsx';

export default function Page() {
  return (
    <InteriorPage rootPath="../../" pagesPath="../" footerSocialHref="../redes-sociales.html" currentBlog>
      <article className="article-page container">
        <a className="breadcrumb" href="../blog.html">← Volver al blog</a>
        <header className="article-header">
          <p className="eyebrow">Programación · 19 ago 2025 · Coachs Desarrollo</p>
          <h1>Manejo de Errores en Python</h1>
          <p className="detail-intro">Una guía sobre errores de ejecución y formas de preparar respuestas controladas en un programa.</p>
        </header>
        <figure className="article-image article-image-official"><img src="https://static.wixstatic.com/media/cae29b_ea7e3b5daf6f4ed2abef0d0dfe4615b1~mv2.png/v1/fill/w_640%2Ch_855%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/cae29b_ea7e3b5daf6f4ed2abef0d0dfe4615b1~mv2.webp" alt="Portada oficial del artículo: Manejo de Errores en Python" width="640" height="855" decoding="async" fetchPriority="high" /></figure>
        <div className="article-copy">
          <h2>Sobre esta publicación</h2>
          <p>Una guía sobre errores de ejecución y formas de preparar respuestas controladas en un programa.</p>
          <p>Esta ficha reúne el título, la fecha y la descripción publicados por STEAM Academy. El desarrollo completo, los pasos y los recursos se consultan en el artículo original.</p>
          <a className="button button-dark" href="https://www.steamacademy.com.co/post/manejo-de-errores-en-python" target="_blank" rel="noopener noreferrer">Leer publicación completa en STEAM Academy <span aria-hidden="true">↗</span></a>
        </div>
        <a className="text-link" href="../blog.html">Volver al archivo del blog ←</a>
      </article>
    </InteriorPage>
  );
}
