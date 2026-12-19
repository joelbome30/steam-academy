import React, { useEffect } from 'react';
import { AnimatedDisclosure } from '../AnimatedDisclosure.jsx';
import { useCookiesDialog } from '../useCookiesDialog.js';
import { RobotWorkbench } from '../RobotWorkbench.jsx';
import { CourseExplorer } from '../CourseExplorer.jsx';
import { SiteHeader } from '../SiteHeader.jsx';
import { initializeHomeInteractions } from '../home-interactions.js';

export default function HomePage() {
  useEffect(initializeHomeInteractions, []);
  const cookies = useCookiesDialog();

  return (
    <>
      <SiteHeader home brandHref="#home" logoSrc="assets/logo.png" cta={<a className="nav-cta" href="#experiencia">Experiencia STEAM <span aria-hidden="true">↗</span></a>}>
        <a href="#home">Home</a>
        <a href="#cursos">Cursos</a>
        <a href="#metodologia">Sobre STEAM</a>
        <a href="#comunidad">Comunidad</a>
        <a href="#experiencia">Experiencia STEAM</a>
        <a href="pages/blog.html">Blog</a>
        <a href="pages/redes-sociales.html">Redes sociales</a>
      </SiteHeader>
      <main id="contenido" tabIndex="-1">
        <DarkStage />
        <LightStage />
        <Methodology />
        <FrequentlyAskedQuestions />
        <Experience />
      </main>
      <ContactDialog />
      <HomeFooter cookies={cookies} />
      <CookiesDialog cookies={cookies} />
    </>
  );
}

function DarkStage() {
  return (
    <div className="dark-stage" id="home">
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">STEAM Academy · Barranquilla</p>
          <h1 id="hero-title"><span>Aprender</span><em>haciendo.</em></h1>
        </div>
        <div className="hero-visual" id="robot-scene">
          <div className="robot-loading-art" aria-hidden="true">
            <img src="assets/model.png" alt="" width="1920" height="1080" fetchPriority="high" />
            <div className="robot-progress" hidden>{"\n              "}<svg className="robot-progress-svg" viewBox="0 0 36 36" aria-hidden="true">
              <path className="robot-progress-bg" d="M18 2.0845a15.9155 15.9155 0 1 1 0 31.831a15.9155 15.9155 0 1 1 0-31.831" fill="none" strokeWidth="2.8" />
              <path className="robot-progress-circle" d="M18 2.0845a15.9155 15.9155 0 1 1 0 31.831a15.9155 15.9155 0 1 1 0-31.831" fill="none" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="100" strokeDashoffset="100" />
            </svg>{"\n              "}<span className="robot-progress-text">Cargando robot 3D…</span>{"\n            "}</div>
          </div>
          <canvas id="robot-canvas" aria-hidden="true" />
          <div className="hero-visual-note" aria-hidden="true"><span>Sensor ultrasónico</span><span>Arrastra para explorar</span></div>
          <p className="robot-status sr-only" role="status" aria-live="polite">Modelo de un robot de ruedas con sensores y circuitos.</p>
          <div className="robot-controls" role="group" aria-label="Explorar el robot 3D">
            <button type="button" id="robot-left" aria-label="Girar el robot a la izquierda">↶</button>
            <button type="button" id="robot-pause" aria-label="Pausar movimiento" aria-pressed="false" title="Pausar movimiento">{"\n              "}<svg className="robot-pause-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path className="icon-pause" d="M8 5v14M16 5v14" />
              <path className="icon-play" d="m9 5 11 7-11 7z" />
            </svg>{"\n            "}</button>
            <button type="button" id="robot-right" aria-label="Girar el robot a la derecha">↷</button>
          </div>
        </div>
        <div className="hero-intro">
          <p>Robótica y programación para niños y jóvenes. De la primera pregunta al primer proyecto.</p>
          <div className="hero-links"><a className="hero-courses" href="#cursos">Encuentre su curso <span aria-hidden="true">↓</span></a><a className="button button-lime" href="#experiencia"><span>Conozca la academia</span><span className="button-arrow" aria-hidden="true">↗</span></a></div>
        </div>
      </section>
    </div>
  );
}

function LightStage() {
  return (
    <div className="light-stage">
      <section className="courses-section container section" id="cursos" aria-labelledby="courses-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="section-index">01</span> Cursos</p>
            <h2 id="courses-title">Encuentre <span className="soft">su curso.</span></h2>
          </div>
          <p className="section-lead">Robots, juegos y software para aprender creando.</p>
        </div>
        <CourseExplorer tabs={[
            <button type="button" role="tab" key="1" id="course-tab-1" aria-controls="course-panel-1" aria-selected="true"><span>Robótica Maker</span><small>7 a 17 años</small></button>,
            <button type="button" role="tab" key="2" id="course-tab-2" aria-controls="course-panel-2"><span>Héroes de código</span><small>7 a 11 años</small></button>,
            <button type="button" role="tab" key="3" id="course-tab-3" aria-controls="course-panel-3"><span>Game Maker Developer</span><small>12+ años</small></button>,
            <button type="button" role="tab" key="4" id="course-tab-4" aria-controls="course-panel-4"><span>Developer Junior 360</span><small>12+ años</small></button>,
            <button type="button" role="tab" key="5" id="course-tab-5" aria-controls="course-panel-5"><span>Exploradores STEAM</span><small>Consultar edades</small></button>,
            <button type="button" role="tab" key="6" id="course-tab-6" aria-controls="course-panel-6"><span>Seguidor de Línea</span><small>Desde 12 años</small></button>,
        ]}>
            <article className="course-card" id="course-panel-1">
              <div className="course-content">
                <div className="course-visual"><img src="assets/course-maker-workshop.webp" alt="Estudiantes y docente construyen robots en un taller; imagen ilustrativa" width="900" height="600" loading="lazy" decoding="async" /></div>
                <div className="course-meta"><span>01 / Robótica</span><span className="age">7 a 17 años</span></div>
                <h3>Robótica Maker</h3>
                <p>Construyen y programan robots mientras aprenden electrónica, sensores y lógica mediante proyectos.</p>
                <a href="pages/cursos/robotica-maker.html">Conozca Robótica Maker <span aria-hidden="true">→</span></a>
              </div>
            </article>
            <article className="course-card" id="course-panel-2">
              <div className="course-content">
                <div className="course-visual"><img src="assets/course-heroes-classroom.webp" alt="Estudiantes colaboran frente a un computador; imagen ilustrativa" width="900" height="600" loading="lazy" decoding="async" /></div>
                <div className="course-meta"><span>02 / Programación</span><span className="age">7 a 11 años</span></div>
                <h3>Héroes de código</h3>
                <p>Desarrollan pensamiento lógico creando juegos, resolviendo retos y programando proyectos interactivos.</p>
                <a href="pages/cursos/heroes-de-codigo.html">Conozca Héroes de código <span aria-hidden="true">→</span></a>
              </div>
            </article>
            <article className="course-card" id="course-panel-3">
              <div className="course-content">
                <div className="course-visual"><img src="assets/course-game-photo.webp" alt="Portátil con un juego en desarrollo y un control; imagen ilustrativa" width="900" height="600" loading="lazy" decoding="async" /></div>
                <div className="course-meta"><span>03 / Videojuegos</span><span className="age">12+ años</span></div>
                <h3>Game Maker Developer</h3>
                <p>Aprenden programación, diseño y narrativa mientras crean sus propios videojuegos desde cero.</p>
                <a href="pages/cursos/game-maker-developer.html">Conozca Game Maker Developer <span aria-hidden="true">→</span></a>
              </div>
            </article>
            <article className="course-card" id="course-panel-4">
              <div className="course-content">
                <div className="course-visual"><img src="assets/course-developer-photo.webp" alt="Persona programando en un portátil; imagen ilustrativa" width="900" height="600" loading="lazy" decoding="async" /></div>
                <div className="course-meta"><span>04 / Desarrollo de software</span><span className="age">12+ años</span></div>
                <h3>Developer Junior 360</h3>
                <p>Dan sus primeros pasos en desarrollo de software con estructuras de código y herramientas tecnológicas.</p>
                <a href="pages/cursos/developer-junior-360.html">Conozca Developer Junior 360 <span aria-hidden="true">→</span></a>
              </div>
            </article>
            <article className="course-card" id="course-panel-5">
              <div className="course-content">
                <div className="course-visual"><img src="assets/learning-together-photo.webp" alt="Estudiantes colaboran frente a un computador; imagen ilustrativa" width="900" height="600" loading="lazy" decoding="async" /></div>
                <div className="course-meta"><span>05 / Exploración STEAM</span><span className="age">Consultar edades</span></div>
                <h3>Exploradores STEAM</h3>
                <p>Una experiencia para descubrir la tecnología y aprender creando con actividades prácticas.</p>
                <a href="https://www.stemacademy.com.co/exploradores-steam">Conozca Exploradores STEAM <span aria-hidden="true">↗</span></a>
              </div>
            </article>
            <article className="course-card" id="course-panel-6">
              <div className="course-content">
                <div className="course-visual"><img src="assets/learning-robot-photo.webp" alt="Robot móvil educativo usado en un taller de robótica; imagen ilustrativa" width="900" height="648" loading="lazy" decoding="async" /></div>
                <div className="course-meta"><span>06 / Robótica móvil</span><span className="age">Desde 12 años</span></div>
                <h3>Taller Seguidor de Línea</h3>
                <p>Diseñan, construyen y programan un robot autónomo con Arduino, sensores y fabricación digital.</p>
                <a href="https://www.stemacademy.com.co/seguilinea">Conozca el taller <span aria-hidden="true">↗</span></a>
              </div>
            </article>
        </CourseExplorer>
        <div className="course-outcomes" aria-label="Proyectos que se trabajan en las rutas">
          <p>Del taller salen ideas que se pueden mostrar.</p>
          <ul>
            <li>Robots móviles y electrónica</li>
            <li>Videojuegos y experiencias interactivas</li>
            <li>Proyectos explicados por sus creadores</li>
          </ul>
        </div>
      </section>
      <section className="community-section container section" id="comunidad">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="section-index">02</span> Aprender en acción</p>
            <h2>Explorar. <br /><span className="soft">Crear juntos.</span></h2>
          </div>
          <div className="community-note">
            <p>Realidad virtual, colaboración y robots: imágenes ilustrativas de actividades STEAM.</p>
            <a className="text-link" href="https://www.instagram.com/steamacademy.co/" target="_blank" rel="noopener noreferrer">Vea la comunidad real de STEAM Academy <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="photo-grid">
          <figure>
            <img src="assets/learning-vr-photo.webp" alt="Dos escolares exploran una escena con visores de realidad virtual; imagen ilustrativa" width="900" height="601" loading="lazy" decoding="async" />
            <figcaption><span>01 / Explorar</span>Realidad virtual</figcaption>
          </figure>
          <figure>
            <img src="assets/learning-together-photo.webp" alt="Dos jóvenes trabajan juntos frente a un portátil; imagen ilustrativa" width="900" height="600" loading="lazy" decoding="async" />
            <figcaption><span>02 / Colaborar</span>Ideas compartidas</figcaption>
          </figure>
          <figure>
            <img src="assets/learning-robot-photo.webp" alt="Robot educativo de ruedas sobre una mesa; imagen ilustrativa" width="900" height="648" loading="lazy" decoding="async" />
            <figcaption><span>03 / Construir</span>Robótica en marcha</figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}

function Methodology() {
  return (
    <section className="method-section section" id="metodologia">
      <div className="container method-grid">
        <div className="method-heading">
          <p className="eyebrow"><span className="section-index">03</span> Una metodología para crear</p>
          <h2>Construir. <br />Probar. <em>Entender.</em></h2>
          <p>Cada reto lleva a construir, probar y mejorar una idea con ayuda del equipo docente.</p>
        </div>
        <RobotWorkbench />
        <div className="method-list">
          <AnimatedDisclosure initiallyOpen answerClass="method-answer" summary={(
              <>
                <span>01</span>
                <h3>Aprendizaje basado en proyectos</h3>
                <b aria-hidden="true">+</b>
              </>
            )}>
              <p>La teoría cobra sentido cuando el estudiante construye, programa, prueba, se equivoca y mejora una solución propia.</p>
          </AnimatedDisclosure>
          <AnimatedDisclosure answerClass="method-answer" summary={(
              <>
                <span>02</span>
                <h3>Acompañamiento de coaches</h3>
                <b aria-hidden="true">+</b>
              </>
            )}>
              <p>Orientación cercana para que cada estudiante avance, comprenda y gane autonomía.</p>
          </AnimatedDisclosure>
          <AnimatedDisclosure answerClass="method-answer" summary={(
              <>
                <span>03</span>
                <h3>Rutas por edad y nivel</h3>
                <b aria-hidden="true">+</b>
              </>
            )}>
              <p>Retos adaptados al momento de aprendizaje y a los intereses del estudiante.</p>
          </AnimatedDisclosure>
          <AnimatedDisclosure answerClass="method-answer" summary={(
              <>
                <span>04</span>
                <h3>Habilidades para la vida</h3>
                <b aria-hidden="true">+</b>
              </>
            )}>
              <p>Lógica, creatividad, comunicación, trabajo en equipo y resolución de problemas.</p>
          </AnimatedDisclosure>
        </div>
      </div>
    </section>
  );
}

function FrequentlyAskedQuestions() {
  return (
    <section className="faq-section section" id="preguntas" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-heading">
          <p className="eyebrow"><span className="section-index">04</span> Para las familias</p>
          <h2 id="faq-title">Antes de <span className="soft">empezar.</span></h2>
          <p>Respuestas a las dudas más comunes antes de elegir una ruta.</p>
        </div>
        <div className="faq-list" aria-label="Preguntas frecuentes">
          <AnimatedDisclosure className="faq-item" initiallyOpen answerClass="faq-answer" summary={(
              <>
                <span className="faq-index" aria-hidden="true">01</span>
                <h3>¿Desde qué edad pueden participar?</h3>
                <span className="faq-toggle" aria-hidden="true">+</span>
              </>
            )}>
              <p>Los cursos de esta página comienzan a los 7 años. La academia también anuncia experiencias desde los 5; consulte cuáles están disponibles para estudiantes de 5 o 6 años.</p>
          </AnimatedDisclosure>
          <AnimatedDisclosure className="faq-item" answerClass="faq-answer" summary={(
              <>
                <span className="faq-index" aria-hidden="true">02</span>
                <h3>¿Necesitan conocimientos previos?</h3>
                <span className="faq-toggle" aria-hidden="true">+</span>
              </>
            )}>
              <p>No. El equipo orienta a cada estudiante desde su punto de partida.</p>
          </AnimatedDisclosure>
          <AnimatedDisclosure className="faq-item" answerClass="faq-answer" summary={(
              <>
                <span className="faq-index" aria-hidden="true">03</span>
                <h3>¿Robótica o programación?</h3>
                <span className="faq-toggle" aria-hidden="true">+</span>
              </>
            )}>
              <p>En robótica construyen dispositivos con electrónica y código. En programación crean juegos, aplicaciones y otros proyectos digitales.</p>
          </AnimatedDisclosure>
          <AnimatedDisclosure className="faq-item" answerClass="faq-answer" summary={(
              <>
                <span className="faq-index" aria-hidden="true">04</span>
                <h3>¿Qué es la Experiencia STEAM?</h3>
                <span className="faq-toggle" aria-hidden="true">+</span>
              </>
            )}>
              <p>Una visita gratuita y sin compromiso con orientación y una actividad práctica para conocer la metodología.</p>
          </AnimatedDisclosure>
          <AnimatedDisclosure className="faq-item" answerClass="faq-answer" summary={(
              <>
                <span className="faq-index" aria-hidden="true">05</span>
                <h3>¿Dónde se realizan las actividades?</h3>
                <span className="faq-toggle" aria-hidden="true">+</span>
              </>
            )}>
              <p>En Cra. 41D #76-281, barrio Las Mercedes, Barranquilla.</p>
          </AnimatedDisclosure>
          <AnimatedDisclosure className="faq-item" answerClass="faq-answer" summary={(
              <>
                <span className="faq-index" aria-hidden="true">06</span>
                <h3>¿Deben llevar computador?</h3>
                <span className="faq-toggle" aria-hidden="true">+</span>
              </>
            )}>
              <p>Se recomienda para algunas actividades. Si no cuentan con uno, consulten al equipo antes de la visita.</p>
          </AnimatedDisclosure>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience-section section" id="experiencia">
      <div className="container experience-grid">
        <div>
          <p className="eyebrow"><span className="section-index">05</span> Venga a conocer STEAM Academy</p>
          <h2>Venga a <br /><span>conocernos.</span></h2>
        </div>
        <div className="experience-map">
          <iframe title="Ubicación de STEAM Academy en Google Maps" src="https://www.google.com/maps?q=Cra.%2041D%20%2376-281%2C%20Las%20Mercedes%2C%20Barranquilla&amp;output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </div>
    </section>
  );
}

function ContactDialog() {
  return (
    <div id="booking-modal" className="modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="contact-title" tabIndex="-1">
      <div className="modal-backdrop" data-close="true" />
      <div className="modal-panel">
        <div className="modal-heading">
          <div>
            <p className="modal-kicker"><span /> Contacto directo</p>
            <h2 id="contact-title">Hable con<br /><em>STEAM Academy</em></h2>
          </div>
          <button className="modal-close" type="button" aria-label="Cerrar ventana de contacto">×</button>
        </div>
        <div className="modal-layout">
          <div className="contact-options">
            <p className="modal-intro">Esta página no recibe solicitudes. Para preguntar por una visita, comuníquese directamente con el equipo de la academia. No comparta datos del estudiante aquí.</p>
            <a className="button button-lime" href="https://wa.me/573006388207?text=%C2%A1Hola!%20Quisiera%20recibir%20informaci%C3%B3n%20sobre%20STEAM%20Academy%20y%20sus%20cursos." target="_blank" rel="noopener noreferrer"><span className="phone-action"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              <path d="M20.52 3.48A11.8 11.8 0 0 0 12.13 0C5.6 0 .29 5.3.29 11.84c0 2.08.55 4.1 1.59 5.88L.2 24l6.43-1.68a11.82 11.82 0 0 0 5.5 1.36h.01c6.53 0 11.84-5.31 11.84-11.84 0-3.16-1.23-6.13-3.46-8.36ZM12.14 21.7h-.01a9.8 9.8 0 0 1-4.99-1.36l-.36-.21-3.82 1 1.02-3.72-.24-.38a9.83 9.83 0 1 1 8.4 4.67Zm5.39-7.36c-.3-.15-1.8-.89-2.08-.99-.28-.1-.48-.15-.68.15-.2.3-.78.99-.96 1.19-.17.2-.35.23-.65.08-.3-.15-1.26-.46-2.4-1.46-.89-.8-1.49-1.79-1.66-2.09-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.64-.93-2.25-.24-.59-.49-.5-.68-.51h-.58c-.2 0-.53.08-.81.38-.28.3-1.06 1.04-1.06 2.53s1.09 2.93 1.24 3.13c.15.2 2.14 3.27 5.18 4.59.72.31 1.29.5 1.73.64.73.23 1.4.2 1.92.12.59-.09 1.8-.74 2.05-1.44.25-.71.25-1.32.18-1.44-.08-.13-.28-.2-.58-.35Z" />
            </svg>Hablar con el equipo por WhatsApp</span><span className="button-arrow" aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </div>
  );
}

function HomeFooter({ cookies }) {
  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="brand" href="#home" aria-label="STEAM Academy, inicio"><img src="assets/logo.png" width="175" height="64" alt="" loading="lazy" /></a>
            <p>Robótica y programación<br />para aprender creando.</p>
          </div>
          <div className="footer-details">
            <div>
              <span className="footer-label">Visítenos</span>
              <address className="footer-address"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg><span>Cra. 41D #76-281<br />Las Mercedes, Barranquilla</span></address>
            </div>
            <div><span className="footer-label">Hablemos</span><a className="footer-phone" href="tel:+573006388207"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-2.95-8.67A2 2 0 0 1 4.23 1.17h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.68 2.81a2 2 0 0 1-.45 2.11L8.19 9.08a16 16 0 0 0 6 6l1.27-1.26a2 2 0 0 1 2.11-.45c.91.32 1.85.55 2.81.68A2 2 0 0 1 22 16.92Z" />
            </svg>300 638 8207</a><a href="mailto:hello@steamacademy.com.co">hello@steamacademy.com.co</a></div>
          </div>
          <div className="footer-social" id="redes-sociales">
            <span className="footer-label">Redes sociales</span>
            <div className="social-links"><a href="https://www.instagram.com/steamacademy.co/" target="_blank" rel="noopener noreferrer" aria-label="Instagram oficial de STEAM Academy, abre en una pestaña nueva"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
            </svg><span>Instagram</span></a><a href="https://www.tiktok.com/@steamacademy.co" target="_blank" rel="noopener noreferrer" aria-label="TikTok oficial de STEAM Academy, abre en una pestaña nueva"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.1V2h-4.2v13.67a2.91 2.91 0 1 1-2.9-3.1c.3 0 .6.03.88.12V8.4a7.1 7.1 0 1 0 6.23 7.05V9.1a8.96 8.96 0 0 0 5.24 1.68V6.6c-.5.1-1 .13-1.48.09Z" />
            </svg><span>TikTok</span></a><a href="https://wa.me/573006388207?text=%C2%A1Hola!%20Quisiera%20recibir%20informaci%C3%B3n%20sobre%20STEAM%20Academy%20y%20sus%20cursos." target="_blank" rel="noopener noreferrer" aria-label="WhatsApp de STEAM Academy, abre en una pestaña nueva"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              <path d="M20.52 3.48A11.8 11.8 0 0 0 12.13 0C5.6 0 .29 5.3.29 11.84c0 2.08.55 4.1 1.59 5.88L.2 24l6.43-1.68a11.82 11.82 0 0 0 5.5 1.36h.01c6.53 0 11.84-5.31 11.84-11.84 0-3.16-1.23-6.13-3.46-8.36ZM12.14 21.7h-.01a9.8 9.8 0 0 1-4.99-1.36l-.36-.21-3.82 1 1.02-3.72-.24-.38a9.83 9.83 0 1 1 8.4 4.67Zm5.39-7.36c-.3-.15-1.8-.89-2.08-.99-.28-.1-.48-.15-.68.15-.2.3-.78.99-.96 1.19-.17.2-.35.23-.65.08-.3-.15-1.26-.46-2.4-1.46-.89-.8-1.49-1.79-1.66-2.09-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.64-.93-2.25-.24-.59-.49-.5-.68-.51h-.58c-.2 0-.53.08-.81.38-.28.3-1.06 1.04-1.06 2.53s1.09 2.93 1.24 3.13c.15.2 2.14 3.27 5.18 4.59.72.31 1.29.5 1.73.64.73.23 1.4.2 1.92.12.59-.09 1.8-.74 2.05-1.44.25-.71.25-1.32.18-1.44-.08-.13-.28-.2-.58-.35Z" />
            </svg><span>WhatsApp</span></a><a className="social-all" href="pages/redes-sociales.html">Ver todas las redes <span aria-hidden="true">↗</span></a></div>
          </div>
          <a className="back-top" href="#home" aria-label="Volver al inicio">↑</a>
        </div>
        <div className="footer-bottom">
          <span>© STEAM Academy.</span>
          <div className="footer-legal">
            <a href="https://www.steamacademy.com.co/_files/ugd/3ed36b_459591f26558480da16a9f91e3c90976.pdf">Política de datos personales (PDF) ↗</a>
            <button type="button" id="open-cookies" ref={cookies.trigger} onClick={cookies.show} aria-haspopup="dialog" aria-controls="cookies-dialog">Información sobre cookies</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function CookiesDialog({ cookies }) {
  return (
    <dialog
      id="cookies-dialog"
      className="cookies-dialog"
      aria-labelledby="cookies-title"
      ref={cookies.dialog}
      onCancel={event => { event.preventDefault(); cookies.close(); }}
      onClose={() => cookies.trigger.current?.focus()}
    >
      <div className="cookies-heading">
        <h2 id="cookies-title">Cookies en esta página</h2>
        <button type="button" className="modal-close" id="close-cookies" ref={cookies.closeButton} onClick={cookies.close} aria-label="Cerrar información sobre cookies">×</button>
      </div>
      <p>El código de esta página no crea cookies ni guarda información en el almacenamiento del navegador. Tampoco incluye analítica, publicidad o videos incrustados.</p>
    </dialog>
  );
}
