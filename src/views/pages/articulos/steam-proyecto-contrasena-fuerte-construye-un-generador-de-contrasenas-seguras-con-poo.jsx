import React from 'react';
import { InteriorPage } from '../../../InteriorPage.jsx';

export default function Page() {
  return (
    <InteriorPage rootPath="../../" pagesPath="../" footerSocialHref="../redes-sociales.html" currentBlog>
      <article className="article-page container">
        <a className="breadcrumb" href="../blog.html">← Volver al blog</a>
        <header className="article-header">
          <p className="eyebrow">Programación · 19 ago 2025 · Coachs Desarrollo</p>
          <h1>Proyecto: “Contraseña Fuerte” - Construye un Generador de Contraseñas Seguras con POO</h1>
          <p className="detail-intro">Un ejercicio de programación para organizar la lógica de un generador de contraseñas.</p>
        </header>
        <figure className="article-image article-image-official"><img src="https://static.wixstatic.com/media/cae29b_3c77f6de8cae4a568676c3e395be2155~mv2.png/v1/fill/w_640%2Ch_855%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/cae29b_3c77f6de8cae4a568676c3e395be2155~mv2.webp" alt="Portada oficial del artículo: Proyecto: “Contraseña Fuerte” - Construye un Generador de Contraseñas Seguras con POO" width="640" height="855" decoding="async" fetchPriority="high" /></figure>
        <div className="article-copy">
          <h2>Sobre esta publicación</h2>
          <p>Un ejercicio de programación para organizar la lógica de un generador de contraseñas.</p>
          <p>Esta ficha reúne el título, la fecha y la descripción publicados por STEAM Academy. El desarrollo completo, los pasos y los recursos se consultan en el artículo original.</p>
          <a className="button button-dark" href="https://www.steamacademy.com.co/post/proyecto-contrase%C3%B1a-fuerte-construye-un-generador-de-contrase%C3%B1as-seguras-con-poo" target="_blank" rel="noopener noreferrer">Leer publicación completa en STEAM Academy <span aria-hidden="true">↗</span></a>
        </div>
        <a className="text-link" href="../blog.html">Volver al archivo del blog ←</a>
      </article>
    </InteriorPage>
  );
}
