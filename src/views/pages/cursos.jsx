import React from 'react';
import { InteriorPage } from '../../InteriorPage.jsx';

export default function Page() {
  return (
    <InteriorPage rootPath="../" pagesPath="../pages/" footerSocialHref="../index.html#redes-sociales">
      <section className="inner-hero container">
        <p className="eyebrow">STEAM Academy · Barranquilla</p>
        <h1>Cursos para <span className="soft">aprender haciendo.</span></h1>
        <p>Explora las rutas publicadas y consulta con el equipo los grupos y detalles vigentes.</p>
      </section>
      <section className="inner-catalog container">
        <div className="course-grid">
          <article className="course-card">
            <div className="course-content">
              <div className="course-visual"><img src="../assets/course-maker-workshop.webp" alt="Imagen ilustrativa relacionada con robótica" width="900" height="600" loading="lazy" /></div>
              <div className="course-meta"><span>Robótica</span><span className="age">7 a 17 años</span></div>
              <h2>Robótica Maker</h2>
              <p>Construye y programa robots mientras exploras electrónica, sensores y lógica con proyectos.</p>
              <a href="cursos/robotica-maker.html">Conocer el curso <span aria-hidden="true">↗</span></a>
            </div>
          </article>
          <article className="course-card">
            <div className="course-content">
              <div className="course-visual"><img src="../assets/course-heroes-classroom.webp" alt="Imagen ilustrativa relacionada con programación" width="900" height="600" loading="lazy" /></div>
              <div className="course-meta"><span>Programación</span><span className="age">7 a 11 años</span></div>
              <h2>Héroes del código</h2>
              <p>Crea juegos y resuelve retos mientras desarrollas lógica, concentración y pensamiento estructurado.</p>
              <a href="cursos/heroes-de-codigo.html">Conocer el curso <span aria-hidden="true">↗</span></a>
            </div>
          </article>
          <article className="course-card">
            <div className="course-content">
              <div className="course-visual"><img src="../assets/course-game-photo.webp" alt="Imagen ilustrativa relacionada con videojuegos" width="900" height="600" loading="lazy" /></div>
              <div className="course-meta"><span>Videojuegos</span><span className="age">12+ años</span></div>
              <h2>Game Maker Developer</h2>
              <p>Explora el desarrollo de videojuegos con proyectos que fortalecen la lógica y la creatividad.</p>
              <a href="cursos/game-maker-developer.html">Conocer el curso <span aria-hidden="true">↗</span></a>
            </div>
          </article>
          <article className="course-card">
            <div className="course-content">
              <div className="course-visual"><img src="../assets/course-developer-photo.webp" alt="Imagen ilustrativa relacionada con programación" width="900" height="600" loading="lazy" /></div>
              <div className="course-meta"><span>Programación</span><span className="age">12+ años</span></div>
              <h2>Developer Junior 360</h2>
              <p>Una ruta de iniciación al desarrollo de software. Consulta con el equipo el plan vigente y el punto de partida recomendado.</p>
              <a href="cursos/developer-junior-360.html">Conocer el curso <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        </div>
        <p className="source-note">Nombres y edades se muestran según la información disponible en el catálogo de STEAM Academy. Los detalles no publicados se indican en cada ficha.</p>
      </section>
    </InteriorPage>
  );
}
