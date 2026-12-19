import React from 'react';
import { InteriorPage } from '../../../InteriorPage.jsx';

export default function Page() {
  return (
    <InteriorPage rootPath="../../" pagesPath="../../pages/" footerSocialHref="../../pages/redes-sociales.html">
      <article className="detail-page container">
        <a className="breadcrumb" href="../cursos.html">← Catálogo de cursos</a>
        <div className="detail-hero">
          <div>
            <p className="eyebrow">Robótica · 7 a 17 años</p>
            <h1>Robótica Maker</h1>
            <p className="detail-intro">Construye y programa robots mientras exploras electrónica, sensores y lógica con proyectos.</p>
            <a className="button button-lime" href="https://wa.me/573006388207?text=%C2%A1Hola!%20Quisiera%20recibir%20informaci%C3%B3n%20sobre%20STEAM%20Academy%20y%20sus%20cursos." target="_blank" rel="noopener noreferrer">Consultar inscripción <span aria-hidden="true">↗</span></a>
          </div>
          <img src="../../assets/course-maker-workshop.webp" alt="Imagen ilustrativa de actividades relacionadas con robótica" width="900" height="600" />
        </div>
        <div className="detail-layout">
          <div className="detail-main">
            <section>
              <p className="eyebrow">Sobre la ruta</p>
              <h2>Aprender creando.</h2>
              <p>La información pública presenta esta ruta como una experiencia práctica de creación de robots, electrónica y programación.</p>
            </section>
            <section>
              <p className="eyebrow">Objetivos</p>
              <h2>Una meta concreta.</h2>
              <p>Relacionar construcción, electrónica y programación al crear y probar robots. Los retos concretos se confirman con la academia.</p>
            </section>
            <section>
              <p className="eyebrow">Áreas de aprendizaje</p>
              <h2>Lo que se explora.</h2>
              <ul className="detail-list">
                <li>Construcción de robots</li>
                <li>Electrónica</li>
                <li>Programación</li>
                <li>Sensores y lógica</li>
              </ul>
            </section>
            <section>
              <p className="eyebrow">Al terminar</p>
              <h2>Habilidades.</h2>
              <ul className="detail-list">
                <li>Creatividad</li>
                <li>Lógica</li>
                <li>Resolución de problemas</li>
                <li>Comprensión de sistemas</li>
              </ul>
            </section>
          </div>
          <aside className="detail-aside">
            <h2>Para quién</h2>
            <p>Curiosos que disfrutan construir y entender cómo funciona la tecnología.</p>
            <h3>Edad publicada</h3>
            <p>7 a 17 años</p>
            <h3>Duración</h3>
            <p>No indicada en la información pública consultada.</p>
            <h3>Requisitos</h3>
            <p>La información pública consultada no indica requisitos previos.</p>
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
