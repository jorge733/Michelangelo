# Colegio Michelangelo · Rediseño del sitio

Demostración de un rediseño completo de michelangelo.cl: las 18 páginas y las 95 noticias, como sitio estático (HTML, CSS y JS, sin librerías). Está publicada en **https://colegiomichelangelo.vercel.app**.

Es autónoma: todas las imágenes, videos y audios están en `docs/archivos/`, y ninguna página enlaza ni carga nada desde michelangelo.cl (solo quedan los correos de contacto @michelangelo.cl). Al ser una demo, cada página muestra el aviso «Sitio de demostración» y le pide a los buscadores que no la indexen.

## Ver y publicar

```bash
npm run build
```

```bash
npm run serve
```

El sitio queda en `docs/` y se ve en http://localhost:5173. Vercel lo publica solo con cada push a `main`: `vercel.json` le indica que ejecute `npm run build` y sirva `docs/`.

Variables opcionales para `npm run build`:

- `SITE_URL`: dirección pública, usada en canonical, Open Graph y sitemap (por defecto `https://colegiomichelangelo.vercel.app`).
- `DEMO=0`: quita el aviso de demostración y el `noindex`, para publicarlo como sitio oficial.

Para actualizar el contenido desde el WordPress actual:

1. `npm run fetch`: descarga y limpia las noticias.
2. `npm run build`: genera el sitio y anota en `src/data/media-used.json` qué archivos usa.
3. `npm run media`: descarga los archivos que falten (de a dos y con pausas, para no sobrecargar el servidor).
4. `npm run optimize`: achica los videos de más de 20 MB (ffmpeg, 720p) y las fotos de más de 500 KB (Pillow, 1600 px, respetando la orientación EXIF). Los PNG sin transparencia pasan a JPG. Lo ya procesado no se vuelve a comprimir.
5. `npm run build` otra vez y `npm run check`.

`npm run check` verifica que no quede ninguna referencia a michelangelo.cl y que no haya enlaces ni archivos rotos, imágenes sin `alt`, ni páginas sin título, descripción o `<h1>`.

## Estructura

- `src/pages.mjs`: contenido de cada página. Aquí se editan los textos.
- `src/layout.mjs`: plantilla común (head, menú, pie) y datos de contacto.
- `src/assets/`: estilos y JavaScript.
- `src/data/posts.json`: noticias ya limpias.
- `src/data/media-used.json`, `media-map.json` y `media-optimized.json`: archivos que usa el sitio, los PNG convertidos a JPG y los ya optimizados.
- `scripts/`: descarga, generación, optimización y revisión.
- `docs/`: sitio generado. No se edita a mano, salvo `docs/archivos/`, que guarda las imágenes, videos y audios.

## Problemas encontrados y cómo se resolvieron

| Problema en michelangelo.cl | Mejora en esta versión |
|---|---|
| La portada no tiene `<title>` y las demás páginas lo tienen incompleto («Quienes Somos -») | Título y descripción propios en cada página, Open Graph, datos estructurados y `sitemap.xml` |
| `/contacto/` está vacía | Página de contacto con teléfono, correos, dirección, redes y mapa |
| `/pedagogia-waldorf/` solo tiene dos botones | Página con resumen, cifras y acceso a Historia y Septenios |
| `/guarderia-y-jardin/` da error 404 y está enlazada desde la portada, Niveles y Admisión | Enlaces corregidos a Casa Waldorf y redirección desde la URL antigua |
| Formularios de comentarios abiertos en Matrícula, Políticas y las páginas de Tutores | Eliminados |
| Tres páginas de tutores con datos distintos | Una sola página, con los datos de las dos más recientes y redirecciones desde las antiguas |
| Contadores de Historia que se muestran en «0» sin JavaScript | Cifras fijas: +60 países y +1.000 escuelas |
| Enlaces de Facebook y LinkedIn genéricos en casi todas las páginas | Solo los perfiles reales de Instagram y Facebook, en todo el sitio |
| Teléfono y correo sin enlace | Enlaces `tel:` y `mailto:`; la dirección abre Google Maps |
| Erratas: «Comenezamos», «adolscente», «oficilamente», «nuetra», «Contactanos», «la y la naturaleza», frase cortada en «responsabilida» | Corregidas |
| Noticias con marcado pesado de Elementor, carruseles que repiten fotos y título cortado («…enriquecer la exper») | Noticias limpias con galerías, fecha, navegación entre noticias y título completo |
| Sin buscador de noticias | Búsqueda y filtro por año en Comunidad |
| Admisión y Matrícula difíciles de seguir | Pasos numerados, fichas por nivel y tarjetas de fechas |
| Foto de Historia enlazada a una carpeta equivocada (`2024/10` en vez de `2024/11`), por lo que no se ve | Enlazada a la ruta correcta |
| Videos de hasta 130 MB y fotos de hasta 15 MB | Videos en 720p (el de Casa Abierta pasa de 130 MB a 5 MB) y fotos de 1600 px: los archivos bajan de 680 MB a 140 MB |
| Imágenes sin texto alternativo | Todas con `alt`; en las noticias sin descripción se usa el título de la noticia |

También incluye menú accesible por teclado, enlace «Saltar al contenido», foco visible, respeto a `prefers-reduced-motion` y diseño sin desplazamiento horizontal a 375 px.

## Pendiente de confirmar con el colegio

- **Teléfono:** Historia y Niveles muestran +56 9 5705 2919; el resto, +56 2 2222 9397. Se usa este último.
- **Tutores:** no aparece tutor de 1° Básico, y Lilian Pizarro y María Victoria Venegas no tienen retrato. En `/basica-2/`, la ficha enlazada a Constanza Cabezas es un archivo llamado `Rafaela-Puntaje-PAES-1.jpeg`, que parece equivocado; aquí no se usa. Las biografías son imágenes con texto, que los lectores de pantalla no pueden leer: conviene tenerlas también como texto.
- **Admisión:** «Recepción de fichas» menciona «los criterios ya expuestos», pero la página no los expone. También falta confirmar si la frase «Solo para postulación a educación Media» se refiere a los informes o a la observación en aula.
- **Fichas:** Casa Waldorf usa el mismo archivo que 1° a 6° Básico.
- **Matrícula:** la URL dice `matricula-2026`, pero el contenido es de 2027. Se mantuvo para no romper enlaces. Las fechas no indican el año.
- **Formación Waldorf:** no tiene página propia y el afiche es de 2024. La tarjeta lleva a Contacto.
- **WordPress:** sigue publicada la entrada de ejemplo «Hello world!» (no se incluyó).

## Notas técnicas

- Las imágenes se guardan con la misma estructura de carpetas que en WordPress (`archivos/AAAA/MM/nombre`), así que se puede rastrear el origen de cada una.
- En modo demo, `robots.txt` y la etiqueta `noindex` evitan que esta copia compita en buscadores con el sitio real.
- Siguen siendo externos los servicios que no son del sitio oficial: fichas en Google Drive, citas en Calendly, videos en YouTube, podcast en Spotify, radio ADN, mapa de Google y redes sociales.
- Sin un servidor no hay formularios: el contacto es por correo y teléfono, y las citas de matrícula siguen en Calendly.
