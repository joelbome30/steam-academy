import React from 'react';
import { InteriorPage } from '../../../InteriorPage.jsx';

export default function Page() {
  return (
    <InteriorPage rootPath="../../" pagesPath="../../pages/" footerSocialHref="../../pages/redes-sociales.html">
      <article className="detail-page container">
        <a className="breadcrumb" href="../cursos.html">← Catálogo de cursos</a>
        <div className="detail-hero">
          <div>
            <p className="eyebrow">Programación · 12+ años</p>
            <h1>Developer Junior 360</h1>
            <p className="detail-intro">Una ruta de iniciación al desarrollo de software. Consulta con el equipo el plan vigente y el punto de partida recomendado.</p>
            <a className="button button-lime" href="https://wa.me/573006388207?text=%C2%A1Hola!%20Quisiera%20recibir%20informaci%C3%B3n%20sobre%20STEAM%20Academy%20y%20sus%20cursos." target="_blank" rel="noopener noreferrer">Consultar inscripción <span aria-hidden="true">↗</span></a>
          </div>
          <img src="../../assets/course-developer-photo.webp" alt="Imagen ilustrativa de actividades relacionadas con programación" width="900" height="600" />
        </div>
        <div className="detail-layout">
          <div className="detail-main">
            <section>
              <p className="eyebrow">Sobre la ruta</p>
              <h2>Aprender creando.</h2>
              <p>La oferta oficial incluye Developer Junior 360 entre las opciones de formación juvenil. La ficha pública consultada no expone un temario detallado.</p>
            </section>
            <section>
              <p className="eyebrow">Objetivos</p>
              <h2>Una meta concreta.</h2>
              <p>La fuente pública consultada no detalla objetivos de aprendizaje; consúltalos con el equipo académico.</p>
            </section>
            <section>
              <p className="eyebrow">Áreas de aprendizaje</p>
              <h2>Lo que se explora.</h2>
              <ul className="detail-list">
                <li>Consulta el plan vigente con el equipo académico.</li>
              </ul>
            </section>
            <section>
              <p className="eyebrow">Al terminar</p>
              <h2>Habilidades.</h2>
              <ul className="detail-list">
                <li>Desarrollo de software: habilidades y proyectos por confirmar con la academia.</li>
              </ul>
            </section>
          </div>
          <aside className="detail-aside">
            <h2>Para quién</h2>
            <p>Jóvenes interesados en dar sus primeros pasos en desarrollo de software.</p>
            <h3>Edad publicada</h3>
            <p>12+ años</p>
            <h3>Duración</h3>
            <p>No indicada en la información pública consultada.</p>
            <h3>Requisitos</h3>
            <p>Confirma con el equipo si el grupo requiere conocimientos o herramientas previas.</p>
            <a className="text-link" href="https://www.steamacademy.com.co/escuelas2" target="_blank" rel="noopener noreferrer">Ver fuente oficial ↗</a>
          </aside>
        </div>
        <div className="detail-contact">
          <p>¿Quieres conocer el grupo y su disponibilidad?</p>
          <a className="button button-dark" href="https://wa.me/573006388207?text=%C2%A1Hola!%20Quisiera%20recibir%20informaci%C3%B3n%20sobre%20STEAM%20Academy%20y%20sus%20cursos." target="_blank" rel="noopener noreferrer">Escribir por WhatsApp ↗</a>
        </div>
      </article>
    </InteriorPage>
  );
}
