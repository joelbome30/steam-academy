import React from 'react';
import { InteriorPage } from '../../../InteriorPage.jsx';

export default function Page() {
  return (
    <InteriorPage rootPath="../../" pagesPath="../../pages/" footerSocialHref="../../pages/redes-sociales.html">
      <article className="article-page container">
        <a className="breadcrumb" href="../blog.html">← Volver al blog</a>
        <header className="article-header">
          <p className="eyebrow">Matemáticas · <time dateTime="2026-10-19">19 de octubre de 2026</time></p>
          <h1>Las matemáticas que hacen moverse a un robot</h1>
          <p className="detail-intro">Distancia, tiempo y patrones aparecen cada vez que un robot recorre una ruta.</p>
        </header>
        <figure className="article-image"><img src="../../assets/learning-robot-photo.webp" alt="Imagen ilustrativa relacionada con matemáticas" width="900" height="600" /></figure>
        <div className="article-copy">
          <p>Programar un recorrido es una oportunidad para usar matemáticas con un propósito visible. Si un robot avanza cierta distancia en un segundo, medir cuánto tarda en cubrir una ruta permite estimar su velocidad y anticipar dónde girará.</p>
          <h2>Medir antes de ajustar</h2>
          <p>Marca una distancia corta y registra cuánto tarda el robot en recorrerla varias veces. Compara los resultados: si no son idénticos, el suelo, la batería o las ruedas pueden influir. Las mediciones reales rara vez son perfectas, y esa variación también enseña.</p>
          <h2>Convertir una ruta en pasos</h2>
          <p>Una ruta puede describirse con segmentos y giros. Por ejemplo, avanzar tres unidades, girar y avanzar dos más. Al representar cada tramo con números, el recorrido se vuelve más fácil de comunicar, repetir y depurar.</p>
          <h2>La predicción se contrasta</h2>
          <p>Calcula dónde debería terminar el robot y luego observa dónde llega. Si hay diferencia, revisa las unidades, la distancia por movimiento o el giro. Matemáticas, ingeniería y programación se encuentran en ese ciclo de estimar, probar y corregir.</p>
          <p className="article-disclaimer">Lectura educativa independiente. Las actividades y programas disponibles en STEAM Academy pueden consultarse directamente con su equipo.</p>
        </div>
        <a className="text-link" href="../blog.html">Explorar más artículos ←</a>
      </article>
    </InteriorPage>
  );
}
