// Contenido de cada página. Los textos vienen de michelangelo.cl, con las erratas corregidas.
import {
  UP, PHONE, PHONE_HREF, EMAIL, ADMISSIONS, ADDRESS, MAPS, INSTAGRAM, FACEBOOK, FICHA_BASICA, FICHA_MEDIA,
  pageHero, admissionCta, newsCard,
} from './layout.mjs';

const initials = (name) => name.split(' ').slice(0, 2).map((w) => w[0]).join('');

const ficha = (href, label) => `<a class="btn btn-primary" href="${href}" target="_blank" rel="noopener">${label}</a>`;

const gallery = (images) => `<div class="photo-grid">${images.map(([src, alt]) => `<figure><img src="${src}" alt="${alt}" loading="lazy" decoding="async"></figure>`).join('')}</div>`;

// bio: ficha biográfica en imagen, que se abre aparte porque tiene mucho texto
const tutorCard = ([name, role, photo, bio]) => `<li class="tutor">
            ${photo
    ? `<img src="${UP}/${photo}" alt="${name}" loading="lazy" decoding="async">`
    : `<div class="tutor-initials" aria-hidden="true">${initials(name)}</div>`}
            <h3>${name}</h3>
            <p>${role}</p>
            ${bio ? `<a class="link-arrow" href="${UP}/${bio}" target="_blank" rel="noopener" aria-label="Ver perfil de ${name} (imagen)">Ver perfil</a>` : ''}
          </li>`;

const TUTORES_BASICA = [
  ['Constanza Cabezas', 'Tutora 2° Básico', '2024/11/1°-BASICO-768x1147.jpg'],
  ['Celeste Becerra', 'Tutora 3° Básico', '2024/11/2°-BASICO-768x1147.jpg'],
  ['Lilian Pizarro', 'Tutora 4° Básico', null],
  ['María Isabel Ramírez', 'Tutora 5° Básico', '2024/11/4°-BASICO-768x1147.jpg'],
  ['Ana María Forero', 'Tutora 6° Básico', '2024/11/5°-BASICO-768x1147.jpg'],
];
const TUTORES_MEDIA = [
  ['Katherine Jeldrés', 'Tutora 7° Básico', '2024/11/6°-BASICO-768x1147.jpg', '2025/11/Katherine-Jeldres-7°-scaled.jpg'],
  ['María Victoria Venegas', 'Tutora 8° Básico', null, '2025/11/Maria-Victoria-Venegas-8°-scaled.jpg'],
  ['Rafael Basualto', 'Tutor 8° Básico', '2024/11/8°-BASICO-768x1147.jpg', '2025/11/Rafael-Basualto-8°-1-scaled.jpg'],
  ['María Laura Ceci', 'Tutora I Medio', '2024/11/1°-MEDIO-768x1147.jpg', '2025/11/Maria-Laura-Ceci-1°-medio-scaled.jpg'],
  ['Vanny Smith', 'Tutora II Medio', '2025/11/vanny-3-768x1024.jpeg'],
  ['Gabriela Llanos', 'Tutora III Medio', '2024/11/2°-MEDIO-768x1147.jpg', '2025/11/Gabriela-Llanos-3°-medio-scaled.jpg'],
  ['Christina Mc-Leod', 'Tutora IV Medio', '2024/11/3°-4°-MEDIO-768x1147.jpg'],
];

export function buildPages(posts) {
  const years = [...new Set(posts.map((p) => p.date.slice(0, 4)))];
  return [
    /* ---------- Inicio ---------- */
    {
      path: '/',
      home: true,
      title: 'Colegio Michelangelo · Pedagogía Waldorf en Providencia',
      description: 'Colegio Michelangelo: educación integral basada en la Pedagogía Waldorf en Providencia, Santiago. Casa Waldorf, Enseñanza Básica y Media. Proceso de Admisión 2027 abierto.',
      body: `    <a class="notice" href="/admision/"><span class="container"><strong>Proceso de Admisión 2027 abierto.</strong> Conoce cómo postular →</span></a>

    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">Colegio Waldorf en Providencia</p>
          <h1>Educar la cabeza, el corazón y las manos</h1>
          <p class="lead">Acompañamos el proceso de desarrollo de niños, niñas y adolescentes, basados en la Pedagogía Waldorf.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="/admision/">Admisión 2027</a>
            <a class="btn btn-ghost" href="/pedagogia-waldorf/">Conoce la pedagogía</a>
          </div>
          <ul class="hero-facts" aria-label="Datos destacados">
            <li><strong>2017</strong> inicio de clases</li>
            <li><strong>+120</strong> familias en la comunidad</li>
          </ul>
        </div>
        <figure class="hero-media">
          <img src="${UP}/2024/11/frontis-michealngelo-e1730746760133-768x621.jpg" alt="Frontis de la casona del Colegio Michelangelo en Eliodoro Yáñez, Providencia" width="768" height="621" fetchpriority="high">
        </figure>
      </div>
    </section>

    <section class="section" aria-labelledby="nosotros-title">
      <div class="container split">
        <div class="split-media collage collage-4">
          <img src="${UP}/2024/10/1C9A4050-scaled-e1730810450934-1024x829.jpg" alt="Sala de música con instrumentos y atriles de madera" loading="lazy">
          <img src="${UP}/2024/10/Sin-titulo-1024-x-1024-px-2.png" alt="Mano de un niño tocando las teclas de un piano" loading="lazy">
          <img src="${UP}/2024/11/Sin-titulo-1024-x-1024-px-1.png" alt="Alumnos pintando con acuarela en la sala de clases" loading="lazy">
          <img src="${UP}/2024/10/pizarrones-MA-e1729198466614-1024x886.jpg" alt="Pizarrones dibujados a tiza por los profesores, característicos de la Pedagogía Waldorf" loading="lazy">
        </div>
        <div class="split-copy">
          <p class="eyebrow">Sobre nosotros</p>
          <h2 id="nosotros-title">Una educación integral en el corazón de Providencia</h2>
          <p>Ofrecemos una educación integral basada en la Pedagogía Waldorf. Buscamos formar personas creativas, observadoras, críticas y autónomas, con un profundo respeto por el entorno y preparadas para contribuir positivamente a la sociedad a través del reconocimiento de sus propias potencialidades.</p>
          <a class="link-arrow" href="/quienes-somos/">Conoce más sobre nosotros</a>
        </div>
      </div>
    </section>

    <section class="section section-tint" aria-labelledby="ciclos-title">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">Nuestros ciclos</p>
          <h2 id="ciclos-title">Acompañamos a cada estudiante en todas sus etapas</h2>
        </header>
        <ul class="cards">
          <li class="card">
            <img src="${UP}/2024/11/ninos2.jpg" alt="Niños jugando en una estructura de troncos en el patio de Casa Waldorf" loading="lazy">
            <div class="card-body">
              <span class="card-tag">Primera infancia</span>
              <h3>Casa Waldorf</h3>
              <p>Conoce cómo guiamos la educación en los primeros años de nuestros estudiantes.</p>
              <a class="link-arrow stretched" href="/casa-waldorf/">Ver Casa Waldorf</a>
            </div>
          </li>
          <li class="card">
            <img src="${UP}/elementor/thumbs/1C9A4035-scaled-e1730313072710-qwjhjkwjx94mlwjv3vm6tn7c7vulnd51i1zvu6b7e8.jpg" alt="Sala de Enseñanza Básica con pizarrón y una pintura de un volcán" loading="lazy">
            <div class="card-body">
              <span class="card-tag">1° a 8° Básico</span>
              <h3>Enseñanza Básica</h3>
              <p>Conoce cómo desarrollamos la Enseñanza Básica en Michelangelo Pedagogía Waldorf.</p>
              <a class="link-arrow stretched" href="/basica/">Ver Enseñanza Básica</a>
            </div>
          </li>
          <li class="card">
            <img src="${UP}/elementor/thumbs/IMG_0908-scaled-qwkq57toa54gue9wbf8vjyu6hrvd6aeml7vyszm8mo.jpg" alt="Grupo de estudiantes de Enseñanza Media en el patio" loading="lazy">
            <div class="card-body">
              <span class="card-tag">I a IV Medio</span>
              <h3>Enseñanza Media</h3>
              <p>Nos distingue nuestro enfoque en el desarrollo de los adolescentes. ¡Conoce más!</p>
              <a class="link-arrow stretched" href="/media/">Ver Enseñanza Media</a>
            </div>
          </li>
          <li class="card">
            <img src="${UP}/2024/11/SEMINARIO-WALDORF.jpg" alt="Afiche del Seminario de formación en Antroposofía y Pedagogía Waldorf" loading="lazy">
            <div class="card-body">
              <span class="card-tag">Para docentes</span>
              <h3>Formación Waldorf</h3>
              <p>Formación de docentes, para quienes quieran impartir la Pedagogía Waldorf.</p>
              <a class="link-arrow stretched" href="/contacto/">Consulta por la Formación</a>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <section class="section" aria-labelledby="por-que-title">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">¿Por qué elegirnos?</p>
          <h2 id="por-que-title">Lo que nos distingue</h2>
        </header>
        <ul class="pillars">
          <li class="pillar">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3c-4 4-6 7-6 10a6 6 0 0 0 12 0c0-3-2-6-6-10Z"/><path d="M12 21v-7"/></svg>
            <h3>Educación integral</h3>
            <p>Acompañamos el proceso de desarrollo fortaleciendo sus capacidades cognitivas, su autocontrol emocional y brindando espacios para el desarrollo de su creatividad.</p>
          </li>
          <li class="pillar">
            <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="m15 9-4 2-2 4 4-2 2-4Z"/></svg>
            <h3>Pensamiento crítico</h3>
            <p>Preparamos a los jóvenes para ser agentes de cambio positivo, capaces de enfrentar el mundo con creatividad y empatía, a través de procesos reflexivos, críticos y autocríticos.</p>
          </li>
          <li class="pillar">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 20c2-6 6-10 16-16-2 10-6 14-12 16"/><path d="M4 20l6-6"/></svg>
            <h3>Aprendizaje vivencial</h3>
            <p>Aprendizaje a través de experiencias, tanto prácticas como reflexivas, integrando el arte, las ciencias, las humanidades y la naturaleza.</p>
          </li>
          <li class="pillar">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z"/></svg>
            <h3>Acompañamiento</h3>
            <p>Acompañamos a nuestros estudiantes en cada etapa del desarrollo, promoviendo un entorno social amoroso y de confianza, a través de la comprensión del momento del desenvolvimiento humano que transitan.</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="section section-dark" aria-labelledby="testimonios-title">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">Testimonios de exalumnos</p>
          <h2 id="testimonios-title">Lo que se llevan al egresar</h2>
        </header>
        <div class="quotes">
          <figure class="quote">
            <blockquote><p>“Estar en Michelangelo me enseñó a observar el aprendizaje como un proceso activo, y no solo como un esquema basado en memorizar o mecanizar. Considero esto una diferencia clave respecto a otros colegios. Esta mentalidad fue muy útil a la hora de preparar la PAES y ha sido muy útil en la universidad, donde los temas son más complejos y requieren una comprensión profunda.”</p></blockquote>
            <figcaption>
              <img src="${UP}/2024/11/Valentina-Pena-Michelangelo.jpg" alt="" width="56" height="56" loading="lazy">
              <span><strong>Valentina Peña</strong>Ingeniería UC · Puntaje Nacional Matemática (M1) 2023</span>
            </figcaption>
          </figure>
          <figure class="quote">
            <blockquote><p>“La comunidad Michelangelo me entregó una bonita experiencia, sobre todo en los últimos años, preparándome para la PAES. Disponer de una base de apoyo emocional es muy relevante para rendir adecuadamente en la educación. Creo que el apoyo por parte de los profesores, preocupados por nuestro día a día como alumnos, fue clave en mi estadía.”</p></blockquote>
            <figcaption>
              <img src="${UP}/2024/10/Image-Testemonials-1.jpeg" alt="" width="56" height="56" loading="lazy">
              <span><strong>José Tomás Gutiérrez</strong>Ingeniería UC · Puntaje Nacional Matemática (M1) 2022</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="noticias-title">
      <div class="container">
        <header class="section-head section-head-row">
          <div>
            <p class="eyebrow">Comunidad</p>
            <h2 id="noticias-title">Últimas noticias</h2>
          </div>
          <a class="link-arrow" href="/comunidad/">Ver todas las noticias</a>
        </header>
        <ul class="news-grid">
          ${posts.slice(0, 3).map((p) => newsCard(p)).join('\n          ')}
        </ul>
      </div>
    </section>

${admissionCta(undefined, undefined, { poster: true })}`,
    },

    /* ---------- Somos ---------- */
    {
      path: '/quienes-somos/',
      title: 'Quiénes somos',
      description: 'Somos una fundación sin fines de lucro creada en 2017 para ofrecer educación integral basada en la Pedagogía Waldorf. Conoce nuestra historia, misión y visión.',
      body: `${pageHero({
        trail: [[null, 'Quiénes somos']],
        eyebrow: 'Fundación sin fines de lucro',
        title: 'Quiénes somos',
        lead: 'Un grupo de profesionales con diversas experiencias en la antroposofía y la pedagogía Waldorf, en Chile y el extranjero, que quiso crear un nuevo espacio educativo.',
        image: `${UP}/elementor/thumbs/1C9A4043-scaled-qwkqakil76g8ygi028je947o9rhm08nlnpmi6poj74.jpg`,
        alt: 'Espacio del Colegio Michelangelo',
      })}

    <section class="section section-tight">
      <div class="container prose-columns">
        <p>Somos una fundación sin fines de lucro, creada en 2017. Motivados por nuestra convicción de que la educación debe ser más que una simple transmisión de conocimientos e inspirados por los principios pedagógicos entregados por Rudolf Steiner, quisimos crear un nuevo espacio educativo, donde cada niño pueda desarrollarse libremente, respetando sus propios ritmos y necesidades.</p>
        <p>Nuestro propósito es ofrecer una educación integral que fomente el desarrollo libre y creativo de cada estudiante, respetando sus ritmos y acompañando su crecimiento físico, emocional y espiritual. Trabajamos en comunidad, con un enfoque en la colaboración entre profesores, padres y estudiantes, para formar seres humanos capaces de contribuir al mundo con empatía y responsabilidad.</p>
      </div>
    </section>

    <section class="section section-tint" aria-labelledby="camino-title">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">Nuestro camino</p>
          <h2 id="camino-title">De 30 a más de 120 familias</h2>
        </header>
        <ul class="feature-grid">
          <li><span class="feature-mark">2017</span><h3>Inicios</h3><p>Comenzamos a impartir clases en aula el 6 de marzo de 2017, fecha del natalicio de Michelangelo Buonarroti. Comenzamos con 30 familias que confiaron en nosotros y compartían nuestra visión de una educación integral y respetuosa con el desarrollo humano. Sabíamos que este camino requeriría esfuerzo, pero estábamos convencidos de su potencial y necesidad.</p></li>
          <li><span class="feature-mark">+120</span><h3>Crecimiento</h3><p>A lo largo de estos años, hemos crecido junto a nuestra comunidad. Lo que comenzó como un pequeño grupo se ha expandido a una comunidad de más de 120 familias, con alumnos desde la guardería hasta la enseñanza media. Este crecimiento ha sido posible gracias al compromiso inquebrantable de nuestros profesores, padres y estudiantes.</p></li>
          <li><h3>Pedagogía Waldorf</h3><p>Nos une la profunda convicción de que la Pedagogía Waldorf es una propuesta educativa moderna y actual, acorde y respetuosa con el desarrollo del ser humano integral, en estos tiempos. Creemos que cada etapa de la vida merece un acompañamiento respetuoso y amoroso, y estamos comprometidos a seguir perfeccionándonos como educadores.</p><a class="link-arrow" href="/pedagogia-waldorf/">Conoce la pedagogía</a></li>
          <li><h3>Docentes Waldorf</h3><p>En el corazón de la Pedagogía Waldorf está el desarrollo de seres humanos libres y creativos, capaces de aportar al mundo con empatía, ética y consciencia. Los docentes de Michelangelo también participan en procesos de especialización y formación, en Chile y el extranjero, buscando su propio crecimiento personal para poder guiar a los estudiantes hacia la libertad interior.</p><a class="link-arrow" href="/nuestro-equipo/">Conoce a los tutores</a></li>
        </ul>
      </div>
    </section>

    <section class="section section-dark" aria-label="Misión y visión">
      <div class="container duo">
        <div class="duo-item">
          <p class="eyebrow">Nuestra misión</p>
          <h2>Formar seres humanos libres, creativos, empáticos, éticos, críticos y conscientes</h2>
          <p>Capaces de desarrollar todo su potencial como individuos. Nos enfocamos en acompañar a los estudiantes en cada etapa de su crecimiento físico, emocional, cognitivo y espiritual, respetando su ritmo individual, basados en los principios de la Pedagogía Waldorf.</p>
          <p>Buscamos promover un entorno que favorezca la creatividad, el respeto por la naturaleza y el aprendizaje vivencial, preparando a los estudiantes para enfrentar el mundo cada vez más complejo, con confianza, compasión y responsabilidad ética.</p>
        </div>
        <div class="duo-item">
          <p class="eyebrow">Nuestra visión</p>
          <h2>Ser un referente en la Pedagogía Waldorf en Chile</h2>
          <p>Formando estudiantes que, a través de un enfoque integral y respetuoso, se desarrollen como individuos comprometidos con el bienestar de la humanidad y del planeta.</p>
          <p>Aspiramos a que nuestros alumnos sean agentes de cambio positivo, capaces de enfrentar los desafíos del mundo moderno con creatividad, libertad y empatía, promoviendo un futuro más justo y equilibrado.</p>
        </div>
      </div>
    </section>

${admissionCta()}`,
    },

    {
      path: '/pedagogia-waldorf/',
      title: 'Pedagogía Waldorf',
      description: 'Qué es la Pedagogía Waldorf: su origen en 1919, su enfoque y las etapas del desarrollo humano que guían la educación en el Colegio Michelangelo.',
      body: `${pageHero({
        trail: [[null, 'Pedagogía Waldorf']],
        eyebrow: 'Conoce la pedagogía',
        title: 'Pedagogía Waldorf',
        lead: 'Desarrollada por Rudolf Steiner a principios del siglo XX, promueve el desarrollo equilibrado de la inteligencia y la creatividad, para formar seres humanos libres, creativos y críticos.',
        image: `${UP}/2024/10/pizarrones-MA-e1729198466614-1024x886.jpg`,
        alt: 'Pizarrones dibujados a tiza por los profesores',
      })}

    <section class="section section-tight" aria-label="La Pedagogía Waldorf en cifras">
      <div class="container">
        <ul class="stats">
          <li><strong>1919</strong> año de la primera Escuela Waldorf, en Stuttgart</li>
          <li><strong>+60</strong> países aplican la Pedagogía Waldorf</li>
          <li><strong>+1.000</strong> escuelas reconocidas oficialmente en el mundo</li>
        </ul>
      </div>
    </section>

    <section class="section section-tint" aria-labelledby="explora-title">
      <div class="container">
        <header class="section-head">
          <h2 id="explora-title">Sigue explorando</h2>
        </header>
        <ul class="link-tiles">
          <li>
            <img src="${UP}/2024/11/figura-humana-alumna-dibujo-768x960.jpg" alt="Dibujo de la figura humana hecho por una alumna" loading="lazy">
            <div>
              <h3>Historia y enfoque</h3>
              <p>Cómo nació la primera Escuela Waldorf y qué principios guían hoy su práctica.</p>
              <a class="link-arrow stretched" href="/historia/">Leer la historia</a>
            </div>
          </li>
          <li>
            <img src="${UP}/2024/10/ninos-3.jpg" alt="Niños de Casa Waldorf" loading="lazy">
            <div>
              <h3>Septenios</h3>
              <p>Los ciclos de siete años que definen las etapas del crecimiento humano y organizan nuestros niveles educativos.</p>
              <a class="link-arrow stretched" href="/niveles-educativos/">Ver los septenios</a>
            </div>
          </li>
        </ul>
      </div>
    </section>

${admissionCta()}`,
    },

    {
      path: '/historia/',
      title: 'Historia y enfoque de la Pedagogía Waldorf',
      description: 'La primera Escuela Waldorf nació en Stuttgart en 1919. Conoce su historia y el enfoque de esta pedagogía, presente hoy en más de 60 países.',
      body: `${pageHero({
        trail: [['/pedagogia-waldorf/', 'Pedagogía Waldorf'], [null, 'Historia y enfoque']],
        eyebrow: 'Pedagogía Waldorf',
        title: 'Historia y enfoque',
        lead: 'La Pedagogía Waldorf se basa en la ciencia del conocimiento del ser humano y el universo, llamada ciencia espiritual o antroposofía.',
      })}

    <section class="section section-tight" aria-labelledby="primera-title">
      <div class="container split">
        <div class="split-copy">
          <p class="eyebrow">Stuttgart, 1919</p>
          <h2 id="primera-title">La primera Escuela Waldorf</h2>
          <p>La primera Escuela Waldorf nace en Stuttgart, Alemania, en septiembre de 1919, al alero de la fábrica de cigarrillos Waldorf-Astoria. El dueño de la compañía, Emil Molt, fue quien permitió que las ideas de Rudolf Steiner sobre el ser humano y el mundo pudieran encontrar una expresión en la pedagogía, a través de la creación de esta escuela destinada a los hijos de los trabajadores de su fábrica.</p>
          <p>Esa primera iniciativa, que incorporaba aspectos muy innovadores para la época como la enseñanza mixta, la incorporación de arte y manualidades como parte de los elementos educativos, la prescindencia de uniformes, textos escolares y libretas de notas como medio selectivo, rápidamente dio paso a otras escuelas Waldorf que comenzaron a abrirse en Europa.</p>
        </div>
        <figure class="framed"><img src="${UP}/2024/11/figura-humana-alumna-dibujo-768x960.jpg" alt="Dibujo de la figura humana hecho por una alumna" loading="lazy"></figure>
      </div>
    </section>

    <section class="section section-tint" aria-labelledby="enfoque-title">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">Enfoque</p>
          <h2 id="enfoque-title">Inteligencia y creatividad en equilibrio</h2>
        </header>
        <div class="prose-columns">
          <p>La Pedagogía Waldorf promueve el desarrollo equilibrado de la inteligencia y la creatividad, evitando la sobreestimulación intelectual prematura que puede dañar el desarrollo emocional y cognitivo. La neurociencia moderna ha validado muchos de los principios que la metodología Waldorf ha puesto en práctica por más de un siglo.</p>
          <p>La Pedagogía Waldorf es desarrollada por docentes en un continuo proceso de autoeducación y formación, que consideran a la libertad, entendida en un sentido profundo, como el mayor valor a ser alcanzado por el ser humano. Busca permitir el desarrollo de seres humanos libres, creativos y críticos, que puedan contribuir a la evolución de nuestra tierra y el universo, partiendo desde un profundo entendimiento de la interrelación entre el ser humano con el ambiente que habita.</p>
        </div>
        <figure class="wide-figure"><img src="${UP}/2024/11/IMG_20240303_211110-scaled.jpg" alt="Dos pizarrones dibujados a tiza con figuras geométricas de colores sobre un cielo estrellado" loading="lazy"></figure>
        <ul class="stats stats-spaced">
          <li><strong>+60</strong> países aplican la Pedagogía Waldorf</li>
          <li><strong>+1.000</strong> escuelas reconocidas oficialmente en el mundo</li>
        </ul>
      </div>
    </section>

${admissionCta()}`,
    },

    {
      path: '/niveles-educativos/',
      title: 'Septenios y niveles educativos',
      description: 'Según la Pedagogía Waldorf, la vida humana se desarrolla en ciclos de siete años. Conoce cómo los septenios organizan nuestros niveles educativos.',
      body: `${pageHero({
        trail: [['/pedagogia-waldorf/', 'Pedagogía Waldorf'], [null, 'Septenios']],
        eyebrow: 'Niveles educativos',
        title: 'Septenios en la educación humana',
        lead: 'Según la Pedagogía Waldorf, la vida humana se desarrolla en ciclos de siete años, llamados septenios, los que definen diferentes etapas del crecimiento humano.',
      })}

    <section class="section section-tight">
      <div class="container">
        <ol class="septenios">
          <li>
            <span class="septenio-age">0–7 años</span>
            <h2>1.<sup>er</sup> septenio</h2>
            <p>Durante esta etapa, el niño se relaciona con el mundo a través de la imitación y el movimiento. El juego es el medio principal de aprendizaje, y las actividades prácticas, como el arte y la jardinería, son esenciales. El entorno debe ser cálido y protector, proporcionando seguridad emocional para el crecimiento físico y motor.</p>
            <a class="link-arrow" href="/casa-waldorf/">Casa Waldorf</a>
          </li>
          <li>
            <span class="septenio-age">7–14 años</span>
            <h2>2.º septenio</h2>
            <p>Este ciclo se enfoca en el desarrollo emocional y la imaginación. Aquí, los niños aprenden mejor a través de narraciones, arte y música, que apelan a sus emociones. Durante esta etapa, la enseñanza es más estructurada, pero siempre con un enfoque artístico y creativo.</p>
            <a class="link-arrow" href="/basica/">Enseñanza Básica</a>
          </li>
          <li>
            <span class="septenio-age">14–21 años</span>
            <h2>3.<sup>er</sup> septenio</h2>
            <p>En la adolescencia se comienza a formar juicios propios y se enfrenta a la madurez física y emocional. El pensamiento crítico y abstracto se desarrolla, y los estudiantes son desafiados intelectualmente a reflexionar sobre temas complejos. La educación en esta etapa se enfoca en la autoconciencia y en entender el lugar del joven en el mundo.</p>
            <a class="link-arrow" href="/media/">Enseñanza Media</a>
          </li>
        </ol>
      </div>
    </section>

${admissionCta()}`,
    },

    {
      path: '/nuestro-equipo/',
      title: 'Tutores',
      description: 'Conoce a los tutores y tutoras que acompañan a cada curso del Colegio Michelangelo, de Enseñanza Básica a IV Medio.',
      body: `${pageHero({
        trail: [[null, 'Tutores']],
        eyebrow: 'Nuestro equipo',
        title: 'Tutores y tutoras',
        lead: 'Quienes acompañan a cada curso a lo largo de su camino escolar.',
      })}

    <section class="section section-tight" id="basica" aria-labelledby="t-basica">
      <div class="container">
        <h2 id="t-basica">Enseñanza Básica</h2>
        <ul class="tutors">
          ${TUTORES_BASICA.map(tutorCard).join('\n          ')}
        </ul>
      </div>
    </section>

    <section class="section section-tint" id="transicion-y-media" aria-labelledby="t-media">
      <div class="container">
        <h2 id="t-media">Transición y Enseñanza Media</h2>
        <ul class="tutors">
          ${TUTORES_MEDIA.map(tutorCard).join('\n          ')}
        </ul>
      </div>
    </section>

${admissionCta()}`,
    },

    {
      path: '/politicas-y-reglamentos/',
      title: 'Políticas y reglamentos',
      description: 'Políticas y protocolos del Colegio Michelangelo para prevenir, abordar y erradicar el acoso y la violencia en el trabajo, según la Ley N° 21.643.',
      body: `${pageHero({
        trail: [[null, 'Políticas y reglamentos']],
        eyebrow: 'Ley N° 21.643',
        title: 'Políticas y reglamentos',
        lead: 'El bienestar y la seguridad de cada integrante de nuestra comunidad laboral son condiciones esenciales para desarrollar una educación viva, respetuosa y coherente con nuestros valores.',
      })}

    <section class="section section-tight">
      <div class="container split split-top">
        <div class="split-copy">
          <p>Contamos con políticas y protocolos que buscan prevenir, abordar y erradicar cualquier forma de acoso, maltrato o violencia en el trabajo, promoviendo entornos de respeto mutuo, colaboración y confianza.</p>
          <p>Estos documentos orientan nuestra actuación institucional y garantizan que cada situación sea tratada con responsabilidad, transparencia y enfoque humano, en consonancia con la Ley N° 21.643 y con nuestro compromiso permanente con el cuidado de las personas.</p>
        </div>
        <div class="doc-panel">
          <h2>Documentos</h2>
          <ul class="doc-list">
            <li>Acta de designación de responsable de implementación Ley N° 21.643</li>
            <li>Manual de procedimiento de investigación de acoso sexual, laboral o de violencia en el trabajo</li>
            <li>Política contra el acoso sexual, acoso laboral y violencia en el trabajo</li>
            <li>Protocolo de prevención del acoso sexual, laboral y violencia en el trabajo</li>
          </ul>
          <a class="btn btn-primary" href="https://drive.google.com/drive/folders/1Cnlk1-N2ptMRBXU08XdZexe4tfVnYZv0?usp=sharing" target="_blank" rel="noopener">Abrir carpeta de documentos</a>
        </div>
      </div>
    </section>`,
    },

    /* ---------- Ciclos ---------- */
    {
      path: '/casa-waldorf/',
      title: 'Casa Waldorf: guardería y jardín',
      description: 'Casa Waldorf es un espacio para el sano desarrollo integral de los niños, con ritmo, juego libre y contacto con la naturaleza en un ambiente hogareño en Providencia.',
      body: `${pageHero({
        trail: [[null, 'Casa Waldorf']],
        eyebrow: 'Primera infancia',
        title: 'Casa Waldorf',
        lead: 'Un espacio para el sano desarrollo integral de los niños en un ambiente de calor, alegría y respeto por sus procesos individuales.',
        image: `${UP}/2024/11/ninos2.jpg`,
        alt: 'Niños jugando en una estructura de troncos en el patio de Casa Waldorf',
        actions: ficha(FICHA_BASICA, 'Ficha de postulación'),
      })}

    <section class="section section-tight">
      <div class="container split split-top">
        <div class="split-copy">
          <p>La Guardería busca brindar un espacio para el sano desarrollo integral de los niños. Esto se logra a través de la imitación, el juego, el libre movimiento y experiencias vitales para el desenvolvimiento de la voluntad.</p>
          <p>La rutina, cuidadosamente proyectada, otorga un ritmo que es suelo firme para sembrar la confianza y la seguridad necesarias para desplegar sus capacidades en un ambiente hogareño.</p>
          <p>Este espacio da también la oportunidad de vivenciar los ciclos de la naturaleza y nuestra relación con ellos, desarrollando amor, agradecimiento y veneración en nuestros corazones hacia la tierra, sus seres y el cosmos.</p>
        </div>
        <div class="doc-panel">
          <h2>En la rutina diaria</h2>
          <ul class="check-list">
            <li>Se hace el pan</li>
            <li>Se lava y corta la fruta que han traído para compartir</li>
            <li>Se ordena y limpia la casa</li>
            <li>Se trabaja en el jardín</li>
            <li>Se riega y cosecha las hierbas del huerto</li>
            <li>Todo acompañado de rondas, versos y canciones acordes a su edad</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section section-tint section-tight" aria-label="Fotografías de Casa Waldorf">
      <div class="container">
        ${gallery([[`${UP}/2024/10/ninos-3.jpg`, 'Niños de Casa Waldorf'], [`${UP}/2024/10/ninos-1.jpg`, 'Niños de Casa Waldorf'], [`${UP}/2024/11/ninos2.jpg`, 'Niños jugando en el patio de Casa Waldorf']])}
      </div>
    </section>

${admissionCta('¿Quieres conocer Casa Waldorf?')}`,
    },

    {
      path: '/basica/',
      title: 'Enseñanza Básica',
      description: 'La Enseñanza Básica Waldorf en Michelangelo: maestro de clase hasta sexto básico, épocas llenas de experiencias significativas, música y un período de transición.',
      body: `${pageHero({
        trail: [[null, 'Enseñanza Básica']],
        eyebrow: '1° a 8° Básico',
        title: 'Enseñanza Básica',
        lead: 'Un período de la biografía humana en el cual el sentir cobra un papel predominante.',
        image: `${UP}/elementor/thumbs/1C9A4035-scaled-e1730313072710-qwjhjkwjx94mlwjv3vm6tn7c7vulnd51i1zvu6b7e8.jpg`,
        alt: 'Sala de Enseñanza Básica con pizarrón y una pintura de un volcán',
        actions: `${ficha(FICHA_BASICA, 'Ficha 1° a 6° Básico')}<a class="btn btn-ghost" href="${FICHA_MEDIA}" target="_blank" rel="noopener">Ficha 7° y 8° Básico</a>`,
      })}

    <section class="section section-tight">
      <div class="container feature-grid-plain">
        <div>
          <h2>Un vínculo real con cada niño</h2>
          <p>Desde la pedagogía Waldorf, cada uno de los procesos anímicos que vive el niño es acompañado por cada una de las materias que se ven durante estos años. En Michelangelo, el maestro de clase acompaña al mismo grupo de niños hasta sexto básico, permitiendo un vínculo real con cada uno de ellos y, por otro lado, el desarrollo de una autoridad amada en los primeros años, muy importante durante este tiempo.</p>
          <p>La determinación de si el profesor de curso continúa acompañando al grupo como tutor dependerá del perfil y características de ese profesor, y será tomada por la coordinación general en conjunto con el profesor respectivo.</p>
        </div>
        <div>
          <h2>Experiencias significativas</h2>
          <p>El currículo de la enseñanza básica es rico en experiencias significativas que van acompañando el proceso de desenvolvimiento de los niños:</p>
          <ul class="chips">
            <li>Época de siembra</li><li>Construcción</li><li>Oficios</li><li>Pentatlón</li><li>Geografía</li><li>Botánica</li><li>Salida astronómica</li>
          </ul>
          <p>Y muchas otras más. Durante la enseñanza básica los niños viven grandes transformaciones; por esto, las asignaturas van variando considerablemente en profundidad, contenidos, diversidad e intensidad, de acuerdo a cada etapa.</p>
        </div>
        <div>
          <h2>La música, parte del proceso educativo</h2>
          <p>Si bien ha estado presente desde la guardería a través de canciones y rondas, para luego complementar con la flauta dulce desde el primer grado, desde tercer año básico los niños comienzan a aprender un instrumento musical de forma individual, con clases semanales, siendo este trabajo musical parte fundamental del proceso educativo de cada uno de los niños.</p>
        </div>
      </div>
    </section>

    <section class="section section-dark" aria-labelledby="transicion-title">
      <div class="container narrow">
        <p class="eyebrow">7° Básico a I Medio</p>
        <h2 id="transicion-title">Transición</h2>
        <p>A partir de séptimo básico y hasta primero medio, en Michelangelo se está en el período de transición. En estos cursos se hace un tránsito paulatino de la estructura de la enseñanza básica hasta la enseñanza media, donde la figura del profesor de clase cede, entrando la del tutor de clase. Esto significa también que varias de las asignaturas serán tomadas por profesores especialistas, sin dejar atrás lo sustancial de las experiencias de la enseñanza básica.</p>
        <p>En Michelangelo comenzamos a implementar este sistema a raíz de la propia experiencia y de la observación de lo que se hace en otras escuelas Waldorf del mundo. Surge como necesidad de poder acompañar adecuadamente los importantes procesos de la adolescencia que se han ido adelantando, donde surgen nuevas necesidades, fundamentalmente ligadas al vínculo con los adultos. Por tanto, en estos años se sigue trabajando el “alma grupal” de cada curso, pero introduciendo delicadamente elementos que serán la tónica en la enseñanza media.</p>
      </div>
    </section>

    <section class="section section-tight" aria-label="Fotografías de Enseñanza Básica">
      <div class="container">
        ${gallery([[`${UP}/2024/10/IMG_20230309_155625-1024x771.jpg`, 'Actividad de estudiantes de Enseñanza Básica'], [`${UP}/2024/11/1C9A4027-683x1024.jpg`, 'Escena de la Enseñanza Básica en Michelangelo'], [`${UP}/2024/11/IMG_20230309_155642-1024x771.jpg`, 'Actividad de estudiantes de Enseñanza Básica'], [`${UP}/2024/11/IMG_20230305_183157-1024x771.jpg`, 'Actividad de estudiantes de Enseñanza Básica']])}
      </div>
    </section>

${admissionCta('¿Quieres postular a Enseñanza Básica?')}`,
    },

    {
      path: '/media/',
      title: 'Enseñanza Media',
      description: 'La Enseñanza Media Waldorf en Michelangelo acompaña el despertar del pensamiento y prepara a los jóvenes para la vida, con maestros cercanos y familias presentes.',
      body: `${pageHero({
        trail: [[null, 'Enseñanza Media']],
        eyebrow: 'I a IV Medio',
        title: 'Enseñanza Media',
        lead: 'El momento de preparar a los jóvenes para la vida: un espacio donde puedan ir encontrando lo distintivo que cada uno trae para hacer las transformaciones que el mundo necesita hoy.',
        image: `${UP}/elementor/thumbs/IMG_0908-scaled-qwkq57toa54gue9wbf8vjyu6hrvd6aeml7vyszm8mo.jpg`,
        alt: 'Grupo de estudiantes de Enseñanza Media en el patio',
        actions: ficha(FICHA_MEDIA, 'Ficha de postulación'),
      })}

    <section class="section section-tight">
      <div class="container">
        <ul class="feature-grid">
          <li><h2>Despertar del pensamiento</h2><p>En la adolescencia se produce el nacimiento del pensamiento en contraste con el desarrollo fisiológico de la sexualidad, algo extremadamente polar que lleva al joven al comienzo de la toma de conciencia de su propio mundo interior, lleno de ideales, y que este se confronta con su naturaleza terrenal.</p><p>Todo este cambio es un conflicto interior de grandes proporciones, y la educación tiene que ayudarlos a encontrar el propio camino para formarse juicios acerca de todos los aspectos del mundo, tanto física como moralmente.</p></li>
          <li><h2>Evolución del pensamiento</h2><p>La capacidad de formarse juicios relacionando todas las asignaturas consigo mismo y el ser humano cambia y evoluciona año a año. Así, en I y II Medio la enseñanza va dirigida en principio a la experiencia exterior, es decir, lo que nos entregan los sentidos. Esto trae como consecuencia el desarrollo de una inteligencia práctica en los jóvenes, primer estadio del desarrollo del pensar.</p><p>Hacia los últimos cursos, en III y IV Medio, el desarrollo de los juicios se encamina a las relaciones abstractas, que permitan reconocer las leyes del pensar y formarse un juicio propio, con el cual ser creativos y activos en el mundo, con confianza y altruismo.</p></li>
          <li><h2>Preparación para la vida</h2><p>Esto no significa que el enfoque educativo mute y se adapte a las exigencias del mercado laboral, que demanda cierto tipo estandarizado de destrezas específicas en detrimento de otras. Muy por el contrario, el énfasis en este importante período de la educación está puesto en que los jóvenes tengan un espacio de desarrollo donde puedan ir encontrando su misión, lo distintivo que cada uno trae para hacer las transformaciones que el mundo necesita hoy.</p></li>
          <li><h2>Maestros y familias</h2><p>Todo esto lo logramos con la compañía de maestros que conozcan y hayan tenido una relación práctica con lo que enseñan, que muestren amorosamente el mundo, que hagan que los jóvenes se interesen por ese mundo.</p><p>Esto tiene, en la base, una actitud de apertura e interés frente a todo lo que nos rodea. No caben aquí los dogmas de ningún tipo, ni la indiferencia. Todos los temas, especialmente aquellos que se plantean con preguntas incómodas por parte de los jóvenes, como la sexualidad, drogas, religión, política, etc., son los que tienen que encontrar un espacio de desarrollo y encuentro con los adultos. Y es clave que las familias acompañen estos procesos.</p></li>
        </ul>
      </div>
    </section>

${admissionCta('¿Quieres postular a Enseñanza Media?')}`,
    },

    /* ---------- Admisión ---------- */
    {
      path: '/admision/',
      title: 'Admisión 2027',
      description: 'Proceso de Admisión 2027 del Colegio Michelangelo: fichas de postulación por nivel, entrevistas, reuniones informativas y observación en aula.',
      body: `${pageHero({
        trail: [[null, 'Admisión 2027']],
        eyebrow: 'Proceso abierto',
        title: 'Proceso de Admisión 2027',
        lead: `Elige el nivel, completa la ficha de postulación y envíala a <a href="mailto:${ADMISSIONS}">${ADMISSIONS}</a>.`,
        image: `${UP}/2026/10/Admision_2027-1024x1024.jpeg`,
        alt: 'Afiche: Proceso Admisión 2027 abierto',
        poster: true,
      })}

    <section class="section section-tint" aria-labelledby="niveles-title">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">Paso 1</p>
          <h2 id="niveles-title">Descarga la ficha de tu nivel</h2>
        </header>
        <ul class="level-grid">
          <li>
            <h3>Guardería y Jardín</h3>
            <a class="link-arrow" href="/casa-waldorf/">Conoce Casa Waldorf</a>
            ${ficha(FICHA_BASICA, 'Ficha de postulación')}
          </li>
          <li>
            <h3>Enseñanza Básica</h3>
            <a class="link-arrow" href="/basica/">Conoce la Enseñanza Básica</a>
            ${ficha(FICHA_BASICA, 'Ficha 1° a 6° Básico')}
            <a class="btn btn-ghost" href="${FICHA_MEDIA}" target="_blank" rel="noopener">Ficha 7° y 8° Básico</a>
          </li>
          <li>
            <h3>Enseñanza Media</h3>
            <a class="link-arrow" href="/media/">Conoce la Enseñanza Media</a>
            ${ficha(FICHA_MEDIA, 'Ficha de postulación')}
          </li>
        </ul>
      </div>
    </section>

    <section class="section" aria-labelledby="etapas-title">
      <div class="container narrow">
        <header class="section-head">
          <p class="eyebrow">Paso 2</p>
          <h2 id="etapas-title">Etapas del proceso</h2>
        </header>
        <ol class="steps">
          <li>
            <h3>Recepción de fichas</h3>
            <p>Respetando el orden de llegada de las fichas de postulación, que deben ser enviadas a <a href="mailto:${ADMISSIONS}">${ADMISSIONS}</a>, y una vez que se han abordado los criterios ya expuestos, en un lapso de una semana desde recibida la ficha se comunicará si la postulación ha sido admitida o, por el contrario, no hay cupo disponible.</p>
          </li>
          <li>
            <h3>Entrevista con los padres</h3>
            <p>De ser seleccionados se da paso a la siguiente etapa, en la cual se cita a una entrevista de padres con dos integrantes de nuestro equipo pedagógico, con el objetivo de conocernos y conversar posibles inquietudes.</p>
          </li>
          <li>
            <h3>Reuniones informativas</h3>
            <p>En el proceso de entrevistas se realizan una o más reuniones, según sea necesario, con ambos padres, con el objetivo de mostrar más en detalle el enfoque de nuestra labor de acompañamiento y los compromisos de todos nosotros, acordes a la etapa de desarrollo en que se encuentra el niño o niña.</p>
          </li>
          <li>
            <h3>Observación en aula</h3>
            <p>El o la postulante puede ser invitado a observar clases en el curso al que postula. Esta visita puede ser desde 3 días a una semana completa.</p>
            <p class="callout"><strong>Solo para postulación a educación Media.</strong> Adicionalmente solicitamos enviar informe de personalidad del colegio anterior (solo si aplica), informe de notas (solo si aplica) y/o informe escrito por psicólogo, terapeuta ocupacional, neurólogo o fonoaudióloga, en caso de estar asistiendo con alguno de ellos.</p>
          </li>
          <li>
            <h3>Comunicación de la decisión</h3>
            <p>Una vez terminado este proceso, el colegio se comunicará con las familias para informar la decisión tomada por el equipo de admisión y comenzar la documentación y formalización de nuestra relación.</p>
          </li>
        </ol>
      </div>
    </section>

${admissionCta('¿Tienes dudas?', `Contáctanos en ${ADMISSIONS} y te orientamos en el proceso.`)}`,
    },

    {
      path: '/matricula-2026/',
      title: 'Matrícula 2027',
      description: 'Proceso de matrícula 2027 del Colegio Michelangelo: fechas clave, lugar, horario y cómo agendar tu cita para concretar la continuidad escolar.',
      body: `${pageHero({
        trail: [['/admision/', 'Admisión 2027'], [null, 'Matrícula 2027']],
        eyebrow: 'Proceso en marcha',
        title: 'Matrícula 2027',
        lead: 'Revisa las fechas clave, cómo agendar tu atención y los pasos necesarios para concretar la continuidad escolar.',
        actions: '<a class="btn btn-primary" href="https://calendly.com/contacto-michelangelo/30min" target="_blank" rel="noopener">Agenda tu cita</a>',
      })}

    <section class="section section-tight" aria-labelledby="fechas-title">
      <div class="container">
        <h2 id="fechas-title">Fechas del proceso de matrícula 2027</h2>
        <ul class="date-cards">
          <li><span class="date-who">Alumnos actuales<br><small>Kínder a IV Medio</small></span><strong>Del 17 al 28 de noviembre</strong></li>
          <li><span class="date-who">Rezagados y lista de espera</span><strong>Del 1 al 5 de diciembre</strong><small>Una vez confirmada la disponibilidad de cupo.</small></li>
          <li><span class="date-who">Alumnos nuevos<br><small>Kínder a IV Medio</small></span><strong>Fechas por confirmar</strong><small>Pronto nuevas fechas e información de lista de espera por curso.</small></li>
        </ul>
      </div>
    </section>

    <section class="section section-tint" aria-labelledby="donde-title">
      <div class="container split split-top">
        <div class="split-copy">
          <h2 id="donde-title">Dónde y cuándo</h2>
          <p>La matrícula se realiza de manera presencial:</p>
          <ul class="check-list">
            <li><a href="${MAPS}" target="_blank" rel="noopener">${ADDRESS}</a> (segundo piso)</li>
            <li>Lunes a viernes, de 8:30 a 15:00 hrs</li>
          </ul>
          <p class="callout"><strong>Importante:</strong> para concretar la matrícula, el apoderado económico debe encontrarse al día en el pago de la colegiatura.</p>
          <p><strong>¡Recuerda que debes agendar tu cita!</strong></p>
          <a class="btn btn-primary" href="https://calendly.com/contacto-michelangelo/30min" target="_blank" rel="noopener">Agenda tu cita</a>
        </div>
        <div class="split-copy">
          <h2>Tu confirmación importa</h2>
          <p>Con alegría y gratitud por la confianza de nuestra comunidad, informamos que el proceso de matrículas 2027 ya está en marcha. Este momento es fundamental para proyectar el próximo año académico, planificar adecuadamente los recursos y asegurar la continuidad del proyecto educativo que compartimos.</p>
          <p>Para quienes aún no han formalizado su matrícula, los invitamos a hacerlo dentro de los plazos establecidos. Contar con su confirmación temprana permite fortalecer la sostenibilidad del colegio y asegurar los cupos y la organización interna de cada curso.</p>
        </div>
      </div>
    </section>`,
    },

    /* ---------- Comunidad ---------- */
    {
      path: '/comunidad/',
      title: 'Noticias de nuestra comunidad',
      description: 'Fiestas, salidas pedagógicas, música, teatro y vida escolar: todas las noticias de la comunidad del Colegio Michelangelo.',
      body: `${pageHero({
        trail: [[null, 'Comunidad']],
        eyebrow: 'Comunidad',
        title: 'Nuestra comunidad',
        lead: 'Fiestas, salidas pedagógicas, música, teatro y la vida diaria del colegio.',
      })}

    <section class="section section-tight" aria-label="Todas las noticias">
      <div class="container" data-news>
        <form class="news-filters" role="search" hidden>
          <label>
            <span>Buscar</span>
            <input type="search" data-news-search placeholder="Ej.: pentatlón, música, Kínder">
          </label>
          <label>
            <span>Año</span>
            <select data-news-year>
              <option value="">Todos</option>
              ${years.map((y) => `<option value="${y}">${y}</option>`).join('')}
            </select>
          </label>
          <p class="news-count" data-news-count role="status"></p>
        </form>
        <ul class="news-grid">
          ${posts.map((p) => newsCard(p, { headingLevel: 2 })).join('\n          ')}
        </ul>
        <p class="news-empty" data-news-empty hidden>No encontramos noticias con esa búsqueda.</p>
        <div class="news-more"><button class="btn btn-ghost" data-news-more hidden>Ver más noticias</button></div>
      </div>
    </section>`,
    },

    {
      path: '/noticias/',
      title: 'Michelangelo en prensa',
      description: 'Entrevistas sobre la Pedagogía Waldorf y el Colegio Michelangelo en ADN Radio, CNN Chile y Radio La Metro.',
      body: `${pageHero({
        trail: [['/comunidad/', 'Comunidad'], [null, 'En prensa']],
        eyebrow: 'En los medios',
        title: 'Michelangelo en prensa',
        lead: 'Conversaciones en radio y televisión para visibilizar la Pedagogía Waldorf en Chile.',
      })}

    <section class="section section-tight">
      <div class="container press-list">
        <article class="press-item">
          <div class="press-media"><iframe src="https://www.youtube-nocookie.com/embed/wW6mbmOjnmU" title="Entrevista en Última Mirada, CNN Chile" loading="lazy" allowfullscreen></iframe></div>
          <div>
            <p class="eyebrow">CNN Chile</p>
            <h2>Última Mirada</h2>
            <p>Estuvimos en «Última Mirada» conversando junto al periodista Fernando Paulsen sobre pedagogía Waldorf, nuestros desafíos y el enfoque educativo que nos diferencia de la pedagogía tradicional.</p>
          </div>
        </article>
        <article class="press-item">
          <div class="press-media press-audio"><img src="${UP}/2025/06/RAFA-ADN-e1751320609563-768x738.jpg" alt="Rafael Basualto en el estudio de ADN Radio" loading="lazy"><iframe src="https://www.adnradio.cl/embed/audio/538/adn_tunuevoadn_bloq_20250613_173000_180000/" title="Entrevista a Rafael Basualto en Tu nuevo ADN, ADN Radio" loading="lazy"></iframe></div>
          <div>
            <p class="eyebrow">ADN Radio</p>
            <h2>Tu nuevo ADN</h2>
            <p>Rafael Basualto, miembro fundador y profesor de nuestro colegio, estuvo conversando sobre la Pedagogía Waldorf junto a Andrea Obaid. Una entrevista que se transforma en otro logro para nosotros, en donde nuevamente logramos visibilizar la Pedagogía Waldorf en Chile.</p>
          </div>
        </article>
        <article class="press-item">
          <div class="press-media"><iframe src="https://www.youtube-nocookie.com/embed/HtHBU9SXl0g" title="Entrevista a María Laura Ceci en Desayuno de Campeones, Radio La Metro" loading="lazy" allowfullscreen></iframe></div>
          <div>
            <p class="eyebrow">Radio La Metro</p>
            <h2>Desayuno de Campeones</h2>
            <p>María Laura Ceci compartió los principios y beneficios de la educación Waldorf y más detalles sobre nuestro proyecto educativo.</p>
          </div>
        </article>
      </div>
      <div class="container press-links">
        <h2>También en Instagram</h2>
        <ul>
          <li><a class="link-arrow" href="https://www.instagram.com/p/DDFyfESRNPa/" target="_blank" rel="noopener">Publicación de Fundación Michelangelo</a></li>
          <li><a class="link-arrow" href="https://www.instagram.com/reel/DCnYhVOxRMa/" target="_blank" rel="noopener">Reel de Fundación Michelangelo</a></li>
        </ul>
      </div>
    </section>`,
    },

    {
      path: '/podcast/',
      title: 'Podcast Michelangelo',
      description: 'Un podcast creado íntegramente por nuestros estudiantes, con reflexiones, experiencias y conversaciones desde su propio recorrido educativo.',
      body: `${pageHero({
        trail: [['/comunidad/', 'Comunidad'], [null, 'Podcast']],
        eyebrow: 'Hecho por estudiantes',
        title: 'Podcast Michelangelo',
        lead: 'Un espacio creado íntegramente por nuestros estudiantes, donde comparten reflexiones, experiencias y conversaciones que nacen desde su propio recorrido educativo.',
      })}

    <section class="section section-tight">
      <div class="container split split-top">
        <div class="split-copy">
          <h2>Nuestra pedagogía desde adentro</h2>
          <p>A través de sus voces podrás descubrir cómo se vive nuestra pedagogía, qué inspira, y de qué manera se expresa el espíritu Michelangelo Waldorf en la vida cotidiana de nuestra comunidad.</p>
          <a class="link-arrow" href="/podcast-estudiantil-transformando-anhelos-en-proyectos/">Lee cómo nació el podcast</a>
        </div>
        <iframe class="spotify" src="https://open.spotify.com/embed/show/6srhIklHXx5NZjMP0GlWFs" title="Podcast Michelangelo en Spotify" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
      </div>
    </section>`,
    },

    /* ---------- Contacto ---------- */
    {
      path: '/contacto/',
      title: 'Contacto',
      description: `Contacta al Colegio Michelangelo: ${PHONE}, ${EMAIL}, ${ADDRESS}, Santiago.`,
      body: `${pageHero({
        trail: [[null, 'Contacto']],
        eyebrow: 'Hablemos',
        title: 'Contacto',
        lead: 'Estamos en Providencia, a tu disposición para resolver tus dudas.',
      })}

    <section class="section section-tight">
      <div class="container split split-top">
        <ul class="contact-cards">
          <li><a href="${PHONE_HREF}"><span class="contact-label">Teléfono</span>${PHONE}</a></li>
          <li><a href="mailto:${EMAIL}"><span class="contact-label">Consultas generales</span>${EMAIL}</a></li>
          <li><a href="mailto:${ADMISSIONS}"><span class="contact-label">Admisión</span>${ADMISSIONS}</a></li>
          <li><a href="${MAPS}" target="_blank" rel="noopener"><span class="contact-label">Dirección</span>${ADDRESS}</a></li>
          <li><a href="${INSTAGRAM}" target="_blank" rel="noopener"><span class="contact-label">Instagram</span>@fundacionmichelangelo</a></li>
          <li><a href="${FACEBOOK}" target="_blank" rel="noopener"><span class="contact-label">Facebook</span>Colegio Waldorf Michelangelo</a></li>
        </ul>
        <iframe class="map" src="https://maps.google.com/maps?q=Eliodoro%20Y%C3%A1%C3%B1ez%202740%2C%20Providencia&amp;t=m&amp;z=15&amp;output=embed" title="Mapa: ${ADDRESS}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </section>`,
    },
  ];
}
