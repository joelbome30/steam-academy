# STEAM Academy — Rediseño de Pagina Web
Este es el Rediseño de la Pagina Web de Steam Academy
## Cómo abrir el proyecto

Instala las dependencias y abre la URL que muestra Vite. El proyecto requiere Node.js 20.19+ dentro de la serie 20, o Node.js 22.12+.

```sh
npm ci
npm run dev
```

Para generar y revisar la versión de producción:

```sh
npm run build
npm run preview
```

Publica el contenido de `dist/` en el alojamiento estático. La compilación incluye un HTML por ruta, los recursos locales y los módulos React. Conserva las URLs `.html` y funciona bajo una subcarpeta como `/steam-academy/`.

El visor usa PlayCanvas Engine 2.23.3 con WebGL2 y la resolución nativa del dispositivo. Carga automáticamente `robot-fast.glb` con el decodificador Draco local. Si falla esa carga, intenta el modelo original; la imagen de respaldo permanece visible durante la carga o si WebGL2 falla. El modelo original se conserva para ese caso. El procedimiento de medición física está en [`BENCHMARK.md`](BENCHMARK.md).

## Archivos

- `index.html` y `pages/**/*.html`: entradas y metadatos de las rutas existentes.
- `src/views/`: portada, catálogo, fichas, blog, artículos y redes sociales en JSX.
- `styles.css`: diseño, adaptación a pantallas y robot de respaldo.
- `src/`: navegación, pestañas de cursos, simulador, diálogos y animaciones de la portada.
- `robot-viewer.js`: escena PlayCanvas, carga del GLB, iluminación, controles y medición FPS.
- `assets/`: logotipo y fotografías. `estudiantes.png` pertenece a la primera propuesta y ya no se utiliza.
- `vendor/`: PlayCanvas Engine 2.23.3, decodificador Draco y sus licencias.
- `model/`: Modelo 3d .glb.

Las fuentes se sirven localmente desde `assets/fonts/`, con alternativa del sistema y licencias SIL OFL 1.1 incluidas. El logotipo y los textos proceden de https://www.stemacademy.com.co/; las fotografías visibles son ilustrativas, se sirven localmente y se acreditan en `assets/SOURCES.md`. PlayCanvas conserva su licencia MIT y el decodificador Draco su licencia Apache 2.0; ninguna cubre los derechos del modelo 3D.

Esta copia estática no envía solicitudes de inscripción. El enlace de contacto abre WhatsApp con el número publicado por STEAM Academy; cualquier agendamiento real debe gestionarse directamente con la academia. El propietario confirmó el 18 de octubre de 2026 que la sede vigente es Cra. 41D #76-281, Las Mercedes, Barranquilla. La política de datos enlazada todavía muestra otra dirección y requiere actualización por su responsable.

Las cuatro rutas del catálogo tienen fichas internas. Cada ficha enlaza la fuente pública consultada y señala los detalles que no aparecen publicados; la consulta de grupos e inscripción abre WhatsApp.

La paleta toma el azul `#116DFF`, el gris `#303232` y el blanco del sitio oficial. La cabecera es fija al desplazarse; la portada se distribuye según la altura disponible de la ventana, con desplazamiento normal en alturas muy pequeñas o al ampliar el texto.

## Revisión de privacidad y accesibilidad

- Esta copia no tiene formularios de captura, pagos, analíticas, cookies propias ni almacenamiento de visitantes. El enlace del pie de página explica este uso real en un diálogo; no se creó un consentimiento ficticio.
- El visor PlayCanvas pausa el render fuera de pantalla y respeta la preferencia de movimiento reducido. La ilustración permanece visible durante la carga y si WebGL2 o el modelo fallan. El diálogo de cookies restaura el foco al cerrarse.
- La política enlazada es la versión 1.0, vigente desde el 1 de marzo de 2025. Confirmar su aplicación a esta copia, la identidad jurídica y los proveedores/conservación del tratamiento real. La web oficial publica `steamacademi@gmail.com` y Cra. 41D #76-281; el PDF publica `hello@steamacademy.com.co` y Cra. 46 #74-16. La dirección de la web fue confirmada por el propietario, pero el PDF sigue desactualizado.
- Las cuatro ofertas y edades coinciden con la página oficial consultada. No hay estrellas, reseñas ni cifras de resultados en esta copia.
- Antes de publicar, confirmar permisos del logo y los modelos: véase `assets/SOURCES.md`. Las fotos originales de menores se conservan, pero ya no se muestran en la página actual.
- Pesos medidos: ilustración PNG de respaldo 44 KB; modelo comprimido 1.583.136 bytes y modelo original de respaldo 43.272.164 bytes. El GLB original solo se solicita si falla el comprimido. No se midieron Web Vitals en producción.

Esta revisión técnica local no certifica cumplimiento jurídico ni conformidad integral con WCAG. Las condiciones de contratación de cursos fuera de esta página deben validarse con la academia; aquí no se formalizan reservas ni compras.

## Catálogo interno, blog y redes

- `index.html` permanece en la raíz para conservar la URL principal de GitHub Pages.
- `pages/cursos.html` reúne las cuatro rutas de formación publicadas; las fichas individuales viven en `pages/cursos/` y comparten `pages.css`.
- `pages/blog.html` presenta 20 publicaciones oficiales y tres artículos originales; `pages/articulos/` contiene una página individual para cada una. Las publicaciones oficiales conservan fecha, autor y enlace fuente solo cuando estaban identificados en el original. Para añadir contenido, actualiza `src/views/pages/blog.jsx` y añade la entrada HTML y su vista JSX con la misma ruta relativa en `pages/articulos/` y `src/views/pages/articulos/`, respectivamente.
- El acceso de contacto del pie abre WhatsApp con el teléfono publicado que ya usaba el proyecto. El pie enlaza Instagram y TikTok oficiales, identificados desde el Linktree STEAM Academy.
- Las fichas indican de forma explícita cuando duración, requisitos u otros detalles no están disponibles en las fuentes públicas consultadas. Las rutas siguen enlazadas a WhatsApp para confirmar grupos y vigencia.

Los nombres de programa se alinearon con el catálogo actual consultado: Robótica Maker, Héroes del código, Game Maker Developer y Developer Junior 360. No se incorporaron cursos adicionales porque las fuentes oficiales enlazadas presentan esas cuatro rutas juveniles. Los artículos nuevos son material educativo original y no se atribuyen a un autor institucional.
