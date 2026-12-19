import React from 'react';
import { InteriorPage } from '../../InteriorPage.jsx';

export default function Page() {
  return (
    <InteriorPage rootPath="../" pagesPath="../pages/" footerSocialHref="../pages/redes-sociales.html">
      <section className="inner-hero container">
        <p className="eyebrow">Archivo del blog oficial</p>
        <h1>Blog <span className="soft">STEAM.</span></h1>
        <p>20 publicaciones oficiales del blog y tres artículos originales sobre robótica, programación y matemáticas aplicadas.</p>
      </section>
      <section className="blog-list container" aria-label="Artículos del blog">
        <p className="blog-source-note">Publicaciones importadas del <a href="https://www.steamacademy.com.co/blog" target="_blank" rel="noopener noreferrer">blog oficial de STEAM Academy</a>. Las imágenes de las tarjetas son ilustrativas.</p>
        <div className="blog-grid">
          <article className="blog-card blog-card-official"><a href="articulos/steam-control-de-motores-con-transistor-irlz44n.html">
            <img src="https://static.wixstatic.com/media/cae29b_a7346b1c93904b1c817071101443295d~mv2.jpg/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/cae29b_a7346b1c93904b1c817071101443295d~mv2.webp" alt="Portada oficial: Control de motores con transistor IRLZ44N" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Robótica · <time dateTime="2025-11-07">7 nov 2025</time></p>
              <h2>Control de motores con transistor IRLZ44N</h2>
              <p>Un MOSFET permite controlar un motor desde una señal de Arduino. La entrada explica sus terminales y el papel de la alimentación del motor.</p>
              <span className="blog-author">Coachs Desarrollo · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-configuracion-del-esp32-con-micropython-y-code-with-mu.html">
            <img src="https://static.wixstatic.com/media/3ed36b_f81a635fda554b48805fe577b998c997~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/3ed36b_f81a635fda554b48805fe577b998c997~mv2.webp" alt="Portada oficial: Configuración del ESP32 con MicroPython y Code With Mu" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Programación · Electrónica · <time dateTime="2025-09-17">17 sept 2025</time></p>
              <h2>Configuración del ESP32 con MicroPython y Code With Mu</h2>
              <p>Preparación del entorno, instalación de herramientas y primeras pruebas con el LED integrado de una placa ESP32.</p>
              <span className="blog-author">Erick Rios · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-proyecto-ano-bisiesto.html">
            <img src="https://static.wixstatic.com/media/cae29b_6b88fc7de144457fbbbe5107111b92c0~mv2.png/v1/fill/w_292%2Ch_134%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/cae29b_6b88fc7de144457fbbbe5107111b92c0~mv2.webp" alt="Portada oficial: Proyecto: Año Bisiesto" width="292" height="134" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Desarrollo web · <time dateTime="2025-09-08">8 sept 2025</time></p>
              <h2>Proyecto: Año Bisiesto</h2>
              <p>Un ejercicio que enlaza HTML, CSS y JavaScript para recibir un año, aplicar una condición y presentar el resultado.</p>
              <span className="blog-author">Coachs Desarrollo · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-proyecto-calculadora-de-promedio.html">
            <img src="https://static.wixstatic.com/media/cae29b_24190ab03a2147c08d426ef3b5171fc8~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/cae29b_24190ab03a2147c08d426ef3b5171fc8~mv2.webp" alt="Portada oficial: Proyecto: Calculadora de promedio" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Desarrollo web · <time dateTime="2025-09-08">8 sept 2025</time></p>
              <h2>Proyecto: Calculadora de promedio</h2>
              <p>Una calculadora web para practicar formularios, operaciones, condiciones y actualización dinámica de resultados.</p>
              <span className="blog-author">Coachs Desarrollo · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-garra-mecanica-con-arduino-nano.html">
            <img src="https://static.wixstatic.com/media/cae29b_de827f69322f41d9b9cb3dedbe93e1ac~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/cae29b_de827f69322f41d9b9cb3dedbe93e1ac~mv2.webp" alt="Portada oficial: Garra mecánica con Arduino Nano" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Robótica · <time dateTime="2025-08-26">26 ago 2025</time></p>
              <h2>Garra mecánica con Arduino Nano</h2>
              <p>Un proyecto de construcción y control de una garra articulada con Arduino Nano.</p>
              <span className="blog-author">Coachs Desarrollo · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-proyecto-modo-oscuro-dinamico-dale-vida-a-tu-sitio-con-javascript-y-css.html">
            <img src="../assets/blog-cover-modo-oscuro.svg" alt="Ilustración editorial del modo claro y oscuro, creada para este catálogo" width="960" height="640" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Desarrollo web · <time dateTime="2025-08-24">24 ago 2025</time></p>
              <h2>Proyecto Modo Oscuro Dinámico: Dale Vida a Tu Sitio con JavaScript y CSS</h2>
              <p>Una práctica de interfaz para alternar entre temas con estilos CSS y acciones en JavaScript.</p>
              <span className="blog-author">Erick Rios · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-proyecto-e-commerce-construye-tu-tienda-virtual-con-poo.html">
            <img src="https://static.wixstatic.com/media/cae29b_d061f8d9fe2e435eaa3c69e7bcba425f~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/cae29b_d061f8d9fe2e435eaa3c69e7bcba425f~mv2.webp" alt="Portada oficial: Proyecto: “E-Commerce” - ¡Construye tu Tienda Virtual con POO!" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Programación · Python · <time dateTime="2025-08-19">19 ago 2025</time></p>
              <h2>Proyecto: “E-Commerce” - ¡Construye tu Tienda Virtual con POO!</h2>
              <p>Un proyecto de programación orientada a objetos para representar los componentes y operaciones de una tienda.</p>
              <span className="blog-author">Coachs Desarrollo · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-proyecto-fondo-sin-filtro-gestion-de-fondos-dinamicos-con-poo.html">
            <img src="https://static.wixstatic.com/media/cae29b_a2d8728d04be4bcf844d2f7bee32f867~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/cae29b_a2d8728d04be4bcf844d2f7bee32f867~mv2.webp" alt="Portada oficial: Proyecto: “Fondo sin filtro” - Gestión de Fondos Dinámicos con POO" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Programación · Python · <time dateTime="2025-08-19">19 ago 2025</time></p>
              <h2>Proyecto: “Fondo sin filtro” - Gestión de Fondos Dinámicos con POO</h2>
              <p>Una práctica visual que combina cambios de interfaz con organización de código mediante objetos.</p>
              <span className="blog-author">Coachs Desarrollo · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-proyecto-contrasena-fuerte-construye-un-generador-de-contrasenas-seguras-con-poo.html">
            <img src="https://static.wixstatic.com/media/cae29b_3c77f6de8cae4a568676c3e395be2155~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/cae29b_3c77f6de8cae4a568676c3e395be2155~mv2.webp" alt="Portada oficial: Proyecto: “Contraseña Fuerte” - Construye un Generador de Contraseñas Seguras con POO" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Programación · Python · <time dateTime="2025-08-19">19 ago 2025</time></p>
              <h2>Proyecto: “Contraseña Fuerte” - Construye un Generador de Contraseñas Seguras con POO</h2>
              <p>Un ejercicio de programación para organizar la lógica de un generador de contraseñas.</p>
              <span className="blog-author">Coachs Desarrollo · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-funciones-en-python.html">
            <img src="https://static.wixstatic.com/media/cae29b_e915d073d9c5487da2d47f2200ae4a06~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/cae29b_e915d073d9c5487da2d47f2200ae4a06~mv2.webp" alt="Portada oficial: Funciones en Python" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Programación · Python · <time dateTime="2025-08-19">19 ago 2025</time></p>
              <h2>Funciones en Python</h2>
              <p>Una introducción a las funciones como bloques reutilizables para ordenar instrucciones y resultados.</p>
              <span className="blog-author">Coachs Desarrollo · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-manejo-de-errores-en-python.html">
            <img src="https://static.wixstatic.com/media/cae29b_ea7e3b5daf6f4ed2abef0d0dfe4615b1~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/cae29b_ea7e3b5daf6f4ed2abef0d0dfe4615b1~mv2.webp" alt="Portada oficial: Manejo de Errores en Python" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Programación · Python · <time dateTime="2025-08-19">19 ago 2025</time></p>
              <h2>Manejo de Errores en Python</h2>
              <p>Una guía sobre errores de ejecución y formas de preparar respuestas controladas en un programa.</p>
              <span className="blog-author">Coachs Desarrollo · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-colecciones-en-python.html">
            <img src="https://static.wixstatic.com/media/cae29b_be4525441e494b9390658b42af5ab0a6~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/cae29b_be4525441e494b9390658b42af5ab0a6~mv2.webp" alt="Portada oficial: Colecciones en Python" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Programación · Python · <time dateTime="2025-08-19">19 ago 2025</time></p>
              <h2>Colecciones en Python</h2>
              <p>Un recorrido por estructuras para guardar, consultar y organizar grupos de datos.</p>
              <span className="blog-author">Coachs Desarrollo · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-proyecto-inventario-de-productos.html">
            <img src="https://static.wixstatic.com/media/cae29b_5ccf297bed1f4bb6aeb3afd3c3079b24~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/cae29b_5ccf297bed1f4bb6aeb3afd3c3079b24~mv2.webp" alt="Portada oficial: Proyecto: Inventario de Productos" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Programación · Python · <time dateTime="2025-08-19">19 ago 2025</time></p>
              <h2>Proyecto: Inventario de Productos</h2>
              <p>Una aplicación de práctica para representar productos y gestionar un inventario.</p>
              <span className="blog-author">Coachs Desarrollo · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-proyecto-lista-de-contactos.html">
            <img src="https://static.wixstatic.com/media/cae29b_eca851bb1ec44f1bb75f14dd76dc38be~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/cae29b_eca851bb1ec44f1bb75f14dd76dc38be~mv2.webp" alt="Portada oficial: Proyecto: Lista de Contactos" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Programación · Python · <time dateTime="2025-08-19">19 ago 2025</time></p>
              <h2>Proyecto: Lista de Contactos</h2>
              <p>Un proyecto para organizar datos de contactos y las operaciones de una lista consultable.</p>
              <span className="blog-author">Coachs Desarrollo · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-proyecto-sistema-de-biblioteca.html">
            <img src="https://static.wixstatic.com/media/cae29b_81c98d2acf7e44338b56cb7edd530f37~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/cae29b_81c98d2acf7e44338b56cb7edd530f37~mv2.webp" alt="Portada oficial: Proyecto: Sistema de Biblioteca" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Programación · Python · <time dateTime="2025-08-19">19 ago 2025</time></p>
              <h2>Proyecto: Sistema de Biblioteca</h2>
              <p>Una práctica de modelado de libros y operaciones de una biblioteca mediante programación.</p>
              <span className="blog-author">Coachs Desarrollo · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-proyecto-reproductor-de-youtube-crea-tu-propio-video-player-responsivo-con-html-y-css.html">
            <img src="https://static.wixstatic.com/media/3ed36b_912b5c44fca84ae9bf90cca2ec0a87ed~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/3ed36b_912b5c44fca84ae9bf90cca2ec0a87ed~mv2.webp" alt="Portada oficial: Proyecto Reproductor de YouTube: Crea tu Propio Video Player Responsivo con HTML y CSS" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Desarrollo web · <time dateTime="2025-08-19">19 ago 2025</time></p>
              <h2>Proyecto Reproductor de YouTube: Crea tu Propio Video Player Responsivo con HTML y CSS</h2>
              <p>Una guía de maquetación para organizar una interfaz de reproducción y adaptarla a diferentes pantallas.</p>
              <span className="blog-author">Erick Rios · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-proyecto-flash-cards-interactivas-aprende-con-estilo-y-funcionalidad.html">
            <img src="https://static.wixstatic.com/media/3ed36b_1ff1078e1df74656837f9673512349a0~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/3ed36b_1ff1078e1df74656837f9673512349a0~mv2.webp" alt="Portada oficial: Proyecto Flash Cards Interactivas: Aprende con Estilo y Funcionalidad" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Desarrollo web · <time dateTime="2025-08-19">19 ago 2025</time></p>
              <h2>Proyecto Flash Cards Interactivas: Aprende con Estilo y Funcionalidad</h2>
              <p>Una actividad de interfaz para crear tarjetas de estudio que revelan información al interactuar.</p>
              <span className="blog-author">Erick Rios · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-proyecto-clon-de-tinkercad-crea-tu-propia-landing-page-responsiva-con-html-y-css.html">
            <img src="https://static.wixstatic.com/media/3ed36b_2d40ba9930fe4ecf98cc5217b23d9acc~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/3ed36b_2d40ba9930fe4ecf98cc5217b23d9acc~mv2.webp" alt="Portada oficial: Proyecto Clon de Tinkercad: Crea tu Propia Landing Page Responsiva con HTML y CSS" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Diseño web · <time dateTime="2025-08-17">17 ago 2025</time></p>
              <h2>Proyecto Clon de Tinkercad: Crea tu Propia Landing Page Responsiva con HTML y CSS</h2>
              <p>Una práctica de diseño web para estructurar una página de presentación adaptable a móvil y escritorio.</p>
              <span className="blog-author">Erick Rios · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-matriz-led-8x8.html">
            <img src="https://static.wixstatic.com/media/3ed36b_815537183dae4c22b635fb27c19a14de~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/3ed36b_815537183dae4c22b635fb27c19a14de~mv2.webp" alt="Portada oficial: Matriz LED 8x8" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Electrónica · Programación · <time dateTime="2025-06-26">26 jun 2025</time></p>
              <h2>Matriz LED 8x8</h2>
              <p>Una publicación sobre matrices LED y un recurso de simulación para explorar patrones luminosos.</p>
              <span className="blog-author">coach steam · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card blog-card-official"><a href="articulos/steam-radar-con-ultrasonido-simulador.html">
            <img src="https://static.wixstatic.com/media/cae29b_ff4cd54108aa4c6582fcb727e6932dd7~mv2.png/v1/fill/w_292%2Ch_390%2Cfp_0.50_0.50%2Cq_85%2Cenc_avif%2Cquality_auto/cae29b_ff4cd54108aa4c6582fcb727e6932dd7~mv2.webp" alt="Portada oficial: Radar con ultrasonido (simulador)" width="292" height="390" loading="lazy" decoding="async" />
            <div className="blog-card-copy">
              <p className="eyebrow">Robótica · Simulación · <time dateTime="2025-04-20">20 abr 2025</time></p>
              <h2>Radar con ultrasonido (simulador)</h2>
              <p>Un simulador para representar visualmente las lecturas de distancia de un sensor ultrasónico.</p>
              <span className="blog-author">Coachs Desarrollo · Publicación oficial</span>
              <span className="text-link">Leer en STEAM Academy ↗</span>
            </div>
          </a></article>
          <article className="blog-card"><a href="articulos/robot-que-sigue-una-linea.html">
            <img src="../assets/course-maker-workshop.webp" alt="Imagen ilustrativa: robótica" width="900" height="600" loading="lazy" />
            <div className="blog-card-copy">
              <p className="eyebrow">Robótica · STEAM</p>
              <h2>De una línea a un robot que decide</h2>
              <p>Cómo se conectan sensores, reglas y pruebas al construir un robot móvil.</p>
              <span className="text-link">Leer artículo ↗</span>
            </div>
          </a></article>
          <article className="blog-card"><a href="articulos/juego-con-reglas-y-creatividad.html">
            <img src="../assets/course-game-photo.webp" alt="Imagen ilustrativa: programación" width="900" height="600" loading="lazy" />
            <div className="blog-card-copy">
              <p className="eyebrow">Programación · STEAM</p>
              <h2>Diseñar un videojuego también es diseñar reglas</h2>
              <p>Una guía breve para convertir una idea de juego en decisiones programables.</p>
              <span className="text-link">Leer artículo ↗</span>
            </div>
          </a></article>
          <article className="blog-card"><a href="articulos/matematicas-que-mueven.html">
            <img src="../assets/learning-robot-photo.webp" alt="Imagen ilustrativa: matemáticas" width="900" height="600" loading="lazy" />
            <div className="blog-card-copy">
              <p className="eyebrow">Matemáticas · STEAM</p>
              <h2>Las matemáticas que hacen moverse a un robot</h2>
              <p>Distancia, tiempo y patrones aparecen cada vez que un robot recorre una ruta.</p>
              <span className="text-link">Leer artículo ↗</span>
            </div>
          </a></article>
        </div>
      </section>
    </InteriorPage>
  );
}
