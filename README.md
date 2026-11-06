# Colegio Michelangelo · Rediseño del sitio

Propuesta de mejora de [michelangelo.cl](https://michelangelo.cl/) completo: las 18 páginas y las 95 noticias, como sitio estático (HTML, CSS y JS, sin librerías). Conserva el contenido, las fotos, los colores de la marca y las URL actuales. No reemplaza por sí solo al WordPress en producción.

## Ver y publicar

```bash
npm run build
```

```bash
npm run serve
```

El sitio queda en `docs/` y se ve en http://localhost:5173. Para publicarlo con GitHub Pages: *Settings → Pages → Deploy from a branch → `main` / `/docs`*.

Otros comandos:

- `npm run fetch`: vuelve a descargar las noticias desde el WordPress actual y las limpia.
- `npm run check`: busca enlaces internos rotos, imágenes sin `alt` y páginas sin título, descripción o `<h1>`. Con `npm run check -- --remote` también comprueba cada imagen en michelangelo.cl; son cientos de consultas al sitio real, así que conviene usarlo poco.

## Estructura

- `src/pages.mjs`: contenido de cada página. Aquí se editan los textos.
- `src/layout.mjs`: plantilla común (head, menú, pie) y datos de contacto.
- `src/assets/`: estilos y JavaScript.
- `src/data/posts.json`: noticias ya limpias.
- `scripts/`: descarga, generación y revisión.
- `docs/`: sitio generado. No se edita a mano.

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

- Las imágenes se cargan desde `michelangelo.cl/wp-content/uploads/`. Si se da de baja el WordPress, hay que copiarlas antes.
- Las etiquetas `canonical` apuntan a michelangelo.cl, para que una copia en GitHub Pages no compita con el sitio real en buscadores.
- Sin un servidor no hay formularios: el contacto es por correo y teléfono, y las citas de matrícula siguen en Calendly.
