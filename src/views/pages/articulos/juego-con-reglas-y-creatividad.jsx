import React from 'react';
import { InteriorPage } from '../../../InteriorPage.jsx';

export default function Page() {
  return (
    <InteriorPage rootPath="../../" pagesPath="../../pages/" footerSocialHref="../../pages/redes-sociales.html">
      <article className="article-page container">
        <a className="breadcrumb" href="../blog.html">← Volver al blog</a>
        <header className="article-header">
          <p className="eyebrow">Programación · <time dateTime="2026-10-19">19 de octubre de 2026</time></p>
          <h1>Diseñar un videojuego también es diseñar reglas</h1>
          <p className="detail-intro">Una guía breve para convertir una idea de juego en decisiones programables.</p>
        </header>
        <figure className="article-image"><img src="../../assets/course-game-photo.webp" alt="Imagen ilustrativa relacionada con programación" width="900" height="600" /></figure>
        <div className="article-copy">
          <p>Una idea de videojuego puede empezar con una imagen: un personaje que cruza un laberinto, una nave que evita obstáculos o una criatura que busca recursos. Para convertir esa imagen en un juego, hay que decidir qué puede hacer quien juega y cómo responde el mundo.</p>
          <h2>Define una acción y una consecuencia</h2>
          <p>Elige una acción central, como saltar o recoger un objeto. Después define una consecuencia que se pueda comprobar: al presionar una tecla, el personaje cambia de posición; al tocar un objeto, aumenta el marcador. Esa relación clara es una primera regla programable.</p>
          <h2>Haz un prototipo pequeño</h2>
          <p>Construye una sola pantalla y prueba la mecánica antes de añadir niveles, efectos o una historia extensa. Si la acción principal no se entiende o no resulta interesante, un prototipo pequeño permite cambiarla con poco esfuerzo.</p>
          <h2>Prueba con otra persona</h2>
          <p>Pide a alguien que juegue sin explicarle las reglas. Observa dónde se detiene o qué intenta hacer. Esa observación aporta información concreta para mejorar controles e instrucciones, y convierte la retroalimentación en parte del proceso de diseño.</p>
          <p className="article-disclaimer">Lectura educativa independiente. Las actividades y programas disponibles en STEAM Academy pueden consultarse directamente con su equipo.</p>
        </div>
        <a className="text-link" href="../blog.html">Explorar más artículos ←</a>
      </article>
    </InteriorPage>
  );
}
