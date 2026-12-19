import React from 'react';
import { InteriorPage } from '../../../InteriorPage.jsx';

export default function Page() {
  return (
    <InteriorPage rootPath="../../" pagesPath="../../pages/" footerSocialHref="../../pages/redes-sociales.html">
      <article className="article-page container">
        <a className="breadcrumb" href="../blog.html">← Volver al blog</a>
        <header className="article-header">
          <p className="eyebrow">Robótica · <time dateTime="2026-10-19">19 de octubre de 2026</time></p>
          <h1>De una línea a un robot que decide</h1>
          <p className="detail-intro">Cómo se conectan sensores, reglas y pruebas al construir un robot móvil.</p>
        </header>
        <figure className="article-image"><img src="../../assets/course-maker-workshop.webp" alt="Imagen ilustrativa relacionada con robótica" width="900" height="600" /></figure>
        <div className="article-copy">
          <p>Un robot que sigue una línea parece obedecer una instrucción sencilla: mantenerse sobre el camino. Para lograrlo, necesita observar el entorno, interpretar una señal y ajustar su movimiento muchas veces.</p>
          <h2>La secuencia: percibir, decidir, actuar</h2>
          <p>Un sensor devuelve una lectura sobre el contraste entre la línea y la superficie. El programa compara esa lectura con una condición y ordena mover uno u otro motor. Esa secuencia convierte una idea abstracta en algo visible: el robot corrige su trayectoria cuando cambia la lectura.</p>
          <h2>Probar también es parte del diseño</h2>
          <p>Si el robot oscila demasiado, se sale en una curva o reacciona tarde, cada resultado da una pista. Cambiar una variable a la vez ayuda a entender qué efecto tuvo el ajuste. No hace falta que la primera versión sea perfecta; hace falta poder observarla y mejorarla.</p>
          <h2>Una pregunta para el próximo ensayo</h2>
          <p>¿Qué cambiaría si la pista tuviera curvas más cerradas? Antes de modificar el robot, predice qué parte del sistema necesitaría responder más rápido y luego contrasta la predicción con una prueba.</p>
          <p className="article-disclaimer">Lectura educativa independiente. Las actividades y programas disponibles en STEAM Academy pueden consultarse directamente con su equipo.</p>
        </div>
        <a className="text-link" href="../blog.html">Explorar más artículos ←</a>
      </article>
    </InteriorPage>
  );
}
