// data.js – Contenido del temario de Lenguajes 6to Primaria

const UNITS = [
  {
    id: 1,
    emoji: '📰',
    title: 'Medios de Comunicación',
    color: '#7c3aed',
    lessons: [
      {
        id: 'u1l1',
        emoji: '📡',
        title: 'Medios de Comunicación',
        desc: 'Tipos de medios: impresos, digitales, auditivos y visuales',
        learn: [
          {
            title: '¿Qué son los medios de comunicación?',
            color: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
            emoji: '📡',
            content: `
              <p>Los <strong>medios de comunicación</strong> son los que informan acerca de los hechos y las noticias que suceden en la comunidad, el país o el mundo.</p>
              <p>Informarse a través de distintos medios de comunicación permite ampliar lo que se conoce de una misma noticia.</p>
            `,
            tags: [
              { label: '📰 Impresos', type: 'purple', desc: 'Periódicos y revistas' },
              { label: '💻 Digitales', type: 'blue', desc: 'Periódicos en línea, redes sociales y podcast' },
              { label: '📺 Auditivos y Visuales', type: 'pink', desc: 'Radio, televisión y canales de video' },
            ]
          },
          {
            title: '¿Para qué sirven?',
            color: 'linear-gradient(135deg, #2563eb, #60a5fa)',
            emoji: '🌍',
            content: `
              <p>Nos permiten conocer lo que pasa en el mundo. Podemos comparar cómo distintos medios presentan la <strong>misma noticia</strong> de formas diferentes.</p>
            `,
            infoBox: 'Cada medio decide qué información dar y cómo presentarla. Por eso es importante consultar más de un medio de comunicación.'
          }
        ],
        cards: [
          { q: '¿Qué son los medios de comunicación?', a: 'Son los que informan sobre hechos y noticias que suceden en la comunidad, el país o el mundo.' },
          { q: '¿Cuáles son los medios impresos?', a: 'Los periódicos y las revistas.' },
          { q: '¿Cuáles son los medios digitales?', a: 'Periódicos en línea, redes sociales y podcast.' },
          { q: '¿Cuáles son los medios auditivos y visuales?', a: 'La radio, la televisión y los canales de video.' },
          { q: '¿Por qué conviene informarse por varios medios?', a: 'Porque permite ampliar lo que se conoce de una misma noticia, ya que cada medio la presenta diferente.' },
        ],
        quiz: [
          {
            q: '¿Qué tipo de medio es un periódico impreso?',
            options: ['Auditivo', 'Visual', 'Impreso', 'Digital'],
            correct: 2,
            exp: '¡Correcto! El periódico impreso es un medio impreso, junto con las revistas.'
          },
          {
            q: '¿Cuál de estos es un medio DIGITAL?',
            options: ['Radio', 'Periódico de papel', 'Redes sociales', 'Televisión'],
            correct: 2,
            exp: 'Las redes sociales son medios digitales, junto con los periódicos en línea y los podcast.'
          },
          {
            q: '¿Por qué es útil informarse por distintos medios de comunicación?',
            options: ['Para gastar más tiempo', 'Para ampliar lo que sabemos de una noticia', 'Porque los medios siempre dicen lo mismo', 'Para no ver televisión'],
            correct: 1,
            exp: 'Informarse por distintos medios permite ampliar lo que conocemos sobre una misma noticia.'
          },
          {
            q: '¿La televisión y la radio son medios…?',
            options: ['Impresos', 'Digitales', 'Auditivos y visuales', 'Escolares'],
            correct: 2,
            exp: 'La televisión y la radio son medios auditivos y visuales.'
          }
        ]
      },
      {
        id: 'u1l2',
        emoji: '📝',
        title: 'La Nota Informativa',
        desc: 'Características y partes de una nota informativa',
        learn: [
          {
            title: '¿Qué es una nota informativa?',
            color: 'linear-gradient(135deg, #ec4899, #f9a8d4)',
            emoji: '📝',
            content: `
              <p>Las <strong>notas informativas</strong> comunican un hecho actual. La información que contienen tiene que ser veraz y clara.</p>
              <p>La información de la nota responde a las preguntas: <strong>¿Qué pasó? ¿A quién (o a quiénes) le ocurrió? ¿Cuándo? ¿Dónde? ¿Cómo? ¿Por qué?</strong></p>
            `
          },
          {
            title: 'Partes de una nota informativa',
            color: 'linear-gradient(135deg, #f59e0b, #fcd34d)',
            emoji: '🗂️',
            content: `<p>Una nota informativa tiene <strong>4 partes principales</strong>:</p>`,
            partes: [
              { icon: '🏷️', name: 'TÍTULO', color: '#7c3aed', desc: 'Busca llamar la atención que contiene el contenido y menciona el contenido de la noticia.' },
              { icon: '⚡', name: 'ENTRADA o ENTRADILLA', color: '#ec4899', desc: 'Incluye la información más importante del hecho.' },
              { icon: '📄', name: 'CUERPO DE LA NOTA', color: '#2563eb', desc: 'Contiene más datos que explican el hecho.' },
              { icon: '🔒', name: 'REMATE o CIERRE', color: '#16a34a', desc: 'Concluye la información.' },
            ],
            extra: '🖼️ IMÁGENES: Fotografías o elementos visuales que ayudan a reforzar la información.'
          }
        ],
        cards: [
          { q: '¿Qué son las notas informativas?', a: 'Comunican un hecho actual. La información tiene que ser veraz y clara.' },
          { q: '¿A qué preguntas responde una nota informativa?', a: '¿Qué pasó? ¿A quién le ocurrió? ¿Cuándo? ¿Dónde? ¿Cómo? ¿Por qué?' },
          { q: '¿Qué es el TÍTULO de una nota?', a: 'Busca llamar la atención y menciona el contenido de la noticia.' },
          { q: '¿Qué es la ENTRADA o ENTRADILLA?', a: 'Incluye la información más importante del hecho.' },
          { q: '¿Qué es el CUERPO DE LA NOTA?', a: 'Contiene más datos que explican el hecho.' },
          { q: '¿Qué es el REMATE o CIERRE?', a: 'Concluye la información de la nota.' },
          { q: '¿Para qué sirven las IMÁGENES en una nota?', a: 'Fotografías o elementos visuales que ayudan a reforzar la información.' },
        ],
        quiz: [
          {
            q: '¿Cuántas partes principales tiene una nota informativa?',
            options: ['2', '3', '4', '6'],
            correct: 2,
            exp: 'Una nota informativa tiene 4 partes: título, entrada/entradilla, cuerpo de la nota y remate/cierre.'
          },
          {
            q: '¿Qué parte de la nota INCLUYE LA INFORMACIÓN MÁS IMPORTANTE?',
            options: ['Título', 'Entrada o Entradilla', 'Cuerpo de la nota', 'Remate o Cierre'],
            correct: 1,
            exp: 'La entrada o entradilla incluye la información más importante del hecho.'
          },
          {
            q: '¿Qué parte de la nota CONCLUYE la información?',
            options: ['Título', 'Entrada', 'Cuerpo de la nota', 'Remate o Cierre'],
            correct: 3,
            exp: 'El remate o cierre es la parte que concluye la información de la nota.'
          },
          {
            q: 'Una nota informativa debe ser…',
            options: ['Entretenida y divertida', 'Veraz y clara', 'Larga y detallada', 'Con muchas opiniones'],
            correct: 1,
            exp: 'La información de la nota informativa tiene que ser veraz (verdadera) y clara.'
          },
          {
            q: '¿Cuál pregunta NO responde una nota informativa?',
            options: ['¿Qué pasó?', '¿Dónde ocurrió?', '¿Cuánto cuesta?', '¿Por qué pasó?'],
            correct: 2,
            exp: 'Las notas informativas responden ¿qué?, ¿quién?, ¿cuándo?, ¿dónde?, ¿cómo? y ¿por qué?. No necesariamente el costo.'
          }
        ]
      },
      {
        id: 'u1l3',
        emoji: '⚖️',
        title: 'Una Noticia en Distintos Medios',
        desc: 'Cómo cambia una noticia según el medio que la publica',
        learn: [
          {
            title: 'La misma noticia, distintos medios',
            color: 'linear-gradient(135deg, #0d9488, #5eead4)',
            emoji: '⚖️',
            content: `
              <p>Una misma <strong>noticia</strong> puede ser publicada de forma <strong>diferente</strong> por los distintos medios de comunicación.</p>
              <p>Eso dependerá de lo que cada uno quiera resaltar. Por ejemplo:</p>
              <ul style="padding-left:1.2rem;margin-top:0.5rem;line-height:2">
                <li>Algunos preferirán darle mayor relevancia a lo que sucedió.</li>
                <li>Otros elegirán primero informar quiénes estuvieron involucrados.</li>
                <li>Otros decidirán dar más contexto y datos de fondo.</li>
              </ul>
            `,
            infoBox: '📺 La televisión decide cuánto tiempo durará la información. 📰 El periódico decide cuánto espacio le dará y qué quiere destacar.'
          }
        ],
        cards: [
          { q: '¿Puede la misma noticia publicarse diferente en cada medio?', a: 'Sí. Cada medio elige qué información resaltar y cómo presentarla.' },
          { q: '¿De qué depende cómo presenta una noticia cada medio?', a: 'De lo que cada medio de comunicación quiera resaltar o destacar.' },
          { q: '¿Cómo decide la televisión presentar una noticia?', a: 'Decide cuánto tiempo durará la información de la noticia.' },
          { q: '¿Cómo decide el periódico presentar una noticia?', a: 'Decide cuánto espacio le dará y lo que quiere destacar.' },
        ],
        quiz: [
          {
            q: '¿Una misma noticia siempre se publica igual en todos los medios?',
            options: ['Sí, siempre es igual', 'No, cada medio la presenta diferente', 'Solo en medios impresos es diferente', 'Solo en televisión cambia'],
            correct: 1,
            exp: 'Una misma noticia puede ser publicada de forma diferente por los distintos medios de comunicación.'
          },
          {
            q: '¿De qué depende que cada medio presente la noticia diferente?',
            options: ['Del precio del periódico', 'Del tiempo que tiene el periodista', 'De lo que el medio quiera resaltar', 'Del idioma en que se escribe'],
            correct: 2,
            exp: 'Depende de lo que cada medio de comunicación quiera resaltar o dar importancia.'
          }
        ]
      },
      {
        id: 'u1l4',
        emoji: '🔍',
        title: 'Fuentes de Información',
        desc: 'Testimonios, entrevistas y agencias de noticias',
        learn: [
          {
            title: 'Fuentes de información',
            color: 'linear-gradient(135deg, #f59e0b, #fcd34d)',
            emoji: '🔍',
            content: `
              <p>Las noticias contienen <strong>información</strong> de distintas <strong>fuentes confiables</strong>.</p>
              <p>Algunas fuentes orales son los <strong>testimonios</strong> y las <strong>entrevistas</strong> a quienes estuvieron presentes en el hecho.</p>
              <p>Otra fuente es una <strong>agencia de noticias</strong>, que transmite información de distintas partes del mundo.</p>
            `
          }
        ],
        cards: [
          { q: '¿Qué son las fuentes de información?', a: 'Son las distintas fuentes confiables de las que proviene la información de una noticia.' },
          { q: '¿Qué son los testimonios?', a: 'Fuentes orales de personas que estuvieron presentes en el hecho.' },
          { q: '¿Qué son las entrevistas en las noticias?', a: 'Fuentes orales de personas a quienes se les pregunta sobre el hecho.' },
          { q: '¿Qué es una agencia de noticias?', a: 'Es una fuente que transmite información de distintas partes del mundo.' },
        ],
        quiz: [
          {
            q: '¿Cuál es un ejemplo de fuente ORAL en una noticia?',
            options: ['Una fotografía', 'Un testimonio', 'Un gráfico', 'Una agencia de noticias'],
            correct: 1,
            exp: 'Los testimonios y las entrevistas son fuentes orales porque provienen de personas que hablan.'
          },
          {
            q: '¿Qué hace una agencia de noticias?',
            options: ['Vende periódicos', 'Transmite información de distintas partes del mundo', 'Escribe poemas', 'Entrevista a deportistas'],
            correct: 1,
            exp: 'Una agencia de noticias es una fuente que transmite información de distintas partes del mundo.'
          }
        ]
      },
      {
        id: 'u1l5',
        emoji: '🗞️',
        title: 'El Periódico',
        desc: 'Características del periódico y sus secciones',
        learn: [
          {
            title: '¿Qué es el periódico?',
            color: 'linear-gradient(135deg, #1e40af, #3b82f6)',
            emoji: '🗞️',
            content: `
              <p>El <strong>periódico</strong> es un medio de comunicación impreso o digital que difunde noticias e información de sucesos importantes y, por lo general, se publica diariamente.</p>
              <p>Se organiza en <strong>secciones según su temática</strong>, como local, nacional, internacional, economía, cultura, ciencia, deportes, etcétera.</p>
            `
          },
          {
            title: 'La Primera Plana',
            color: 'linear-gradient(135deg, #16a34a, #4ade80)',
            emoji: '📋',
            content: `
              <p>En la <strong>portada o primera plana</strong> aparecen el nombre del periódico, el logotipo, la fecha y el lugar de publicación, el precio, las noticias más importantes con fotografías y un avance de las noticias que se encuentran en el interior.</p>
            `,
            partes: [
              { icon: '1️⃣', name: 'Noticia principal', color: '#7c3aed', desc: 'La noticia más importante del día.' },
              { icon: '2️⃣', name: 'Nombre del periódico', color: '#ec4899', desc: 'Identificación del medio.' },
              { icon: '3️⃣', name: 'Secciones', color: '#f59e0b', desc: 'Cultura, Deportes, Espectáculos, etc.' },
              { icon: '4️⃣', name: 'Fecha de publicación', color: '#16a34a', desc: 'Cuándo fue publicado.' },
            ]
          }
        ],
        cards: [
          { q: '¿Qué es el periódico?', a: 'Un medio de comunicación impreso o digital que difunde noticias e información, publicado generalmente a diario.' },
          { q: '¿Cómo se organiza un periódico?', a: 'En secciones según su temática: local, nacional, internacional, cultura, deportes, etc.' },
          { q: '¿Qué aparece en la primera plana de un periódico?', a: 'El nombre del periódico, logotipo, fecha y lugar, precio, noticias más importantes y avance de noticias del interior.' },
          { q: 'Menciona 3 secciones de un periódico', a: 'Cultura, Deportes, Espectáculos (también: local, nacional, internacional, economía, ciencia).' },
        ],
        quiz: [
          {
            q: '¿Con qué frecuencia se publica generalmente un periódico?',
            options: ['Semanalmente', 'Mensualmente', 'Diariamente', 'Anualmente'],
            correct: 2,
            exp: 'El periódico se publica generalmente de forma diaria.'
          },
          {
            q: '¿Cómo se organiza la información en un periódico?',
            options: ['Por orden alfabético', 'En secciones según su temática', 'Por precio de cada noticia', 'Por el nombre del periodista'],
            correct: 1,
            exp: 'El periódico se organiza en secciones según su temática: cultura, deportes, espectáculos, etc.'
          },
          {
            q: '¿Dónde aparece el logotipo y el nombre del periódico?',
            options: ['En el interior', 'En la última página', 'En la primera plana', 'En los anuncios'],
            correct: 2,
            exp: 'El logotipo y el nombre del periódico aparecen en la portada o primera plana.'
          }
        ]
      },
      {
        id: 'u1l6',
        emoji: '🏫',
        title: 'Periódico Escolar',
        desc: '¿Qué es y cómo se elabora un periódico escolar?',
        learn: [
          {
            title: 'El Periódico Escolar',
            color: 'linear-gradient(135deg, #9d174d, #ec4899)',
            emoji: '🏫',
            content: `
              <p>El <strong>periódico escolar</strong> es una publicación que sirve para comunicar a alumnos, docentes, autoridades escolares y padres de familia noticias relacionadas con la escuela.</p>
              <p>Al elaborarlo, los alumnos y las autoridades escolares pueden decidir:</p>
              <ul style="padding-left:1.2rem;margin-top:0.5rem;line-height:2">
                <li>La <strong>periodicidad</strong> de la publicación (semanal, mensual, bimestral)</li>
                <li>Las <strong>secciones</strong> que incluirá</li>
                <li>Los <strong>responsables</strong> de elaborarlo</li>
              </ul>
              <p>Al igual que el periódico comercial, el escolar tiene un nombre, una primera plana con las noticias más importantes, secciones, fecha de publicación, etcétera.</p>
            `
          }
        ],
        cards: [
          { q: '¿Qué es el periódico escolar?', a: 'Una publicación que sirve para comunicar a alumnos, docentes, autoridades escolares y padres de familia noticias relacionadas con la escuela.' },
          { q: '¿Quiénes participan en la elaboración del periódico escolar?', a: 'Los alumnos y las autoridades escolares.' },
          { q: '¿Qué similitudes tiene el periódico escolar con el comercial?', a: 'Tiene nombre, primera plana, secciones, fecha de publicación, y responsables.' },
          { q: '¿Qué es la periodicidad de un periódico?', a: 'Cada cuánto tiempo se publica: semanal, mensual o bimestral.' },
        ],
        quiz: [
          {
            q: '¿Para qué sirve el periódico escolar?',
            options: ['Para vender en tiendas', 'Para comunicar noticias de la escuela', 'Para aprender matemáticas', 'Para decorar las aulas'],
            correct: 1,
            exp: 'El periódico escolar sirve para comunicar noticias relacionadas con la escuela a toda la comunidad escolar.'
          },
          {
            q: '¿Qué significa que un periódico tenga periodicidad bimestral?',
            options: ['Se publica cada día', 'Se publica cada semana', 'Se publica cada dos meses', 'Se publica una vez al año'],
            correct: 2,
            exp: 'Bimestral significa cada dos meses.'
          }
        ]
      },
      {
        id: 'u1l7',
        emoji: '🎤',
        title: 'Otros Géneros Periodísticos',
        desc: 'El reportaje y la entrevista',
        learn: [
          {
            title: 'Géneros Periodísticos',
            color: 'linear-gradient(135deg, #be185d, #f472b6)',
            emoji: '🎤',
            content: `
              <p>Los medios de comunicación tienen diversos <strong>géneros periodísticos</strong>, como:</p>
            `,
            partes: [
              { icon: '📷', name: 'REPORTAJE', color: '#7c3aed', desc: 'Texto que deriva de una investigación sobre un hecho, un personaje o un tema de actualidad. Suele ir acompañado de imágenes, entrevistas y datos. Se divide en introducción, desarrollo y cierre.' },
              { icon: '🎙️', name: 'ENTREVISTA', color: '#0d9488', desc: 'Diálogo entre dos personas donde el entrevistador hace preguntas al entrevistado. Suele ir acompañada de una breve descripción del trabajo del entrevistado y se divide en presentación, preguntas y cierre.' },
            ]
          }
        ],
        cards: [
          { q: '¿Qué es un reportaje?', a: 'Texto que deriva de una investigación sobre un hecho, personaje o tema de actualidad. Se divide en introducción, desarrollo y cierre.' },
          { q: '¿Qué es una entrevista?', a: 'Diálogo entre dos personas donde el entrevistador hace preguntas al entrevistado. Se divide en presentación, preguntas y cierre.' },
          { q: '¿En qué partes se divide un reportaje?', a: 'Introducción, desarrollo y cierre.' },
          { q: '¿En qué partes se divide una entrevista?', a: 'Presentación, preguntas y cierre.' },
          { q: '¿Con qué suele ir acompañado un reportaje?', a: 'Con imágenes, entrevistas y datos.' },
        ],
        quiz: [
          {
            q: '¿Cuál género periodístico es un DIÁLOGO entre dos personas?',
            options: ['Nota informativa', 'Reportaje', 'Entrevista', 'Editorial'],
            correct: 2,
            exp: 'La entrevista es un diálogo entre el entrevistador y el entrevistado.'
          },
          {
            q: '¿Cuál género periodístico deriva de una INVESTIGACIÓN?',
            options: ['Entrevista', 'Reportaje', 'Nota policiaca', 'Editorial'],
            correct: 1,
            exp: 'El reportaje es un texto que deriva de una investigación sobre un hecho, personaje o tema de actualidad.'
          },
          {
            q: '¿En cuántas partes se divide una entrevista?',
            options: ['2', '3', '4', '5'],
            correct: 1,
            exp: 'La entrevista se divide en 3 partes: presentación, preguntas y cierre.'
          }
        ]
      }
    ]
  },
  {
    id: 2,
    emoji: '🗣️',
    title: 'Lenguaje y Diversidad',
    color: '#0d9488',
    lessons: [
      {
        id: 'u2l1',
        emoji: '🌐',
        title: 'Multilingüismo',
        desc: 'Qué significa que en un lugar se hablen varias lenguas',
        learn: [
          {
            title: '¿Qué es el Multilingüismo?',
            color: 'linear-gradient(135deg, #0d9488, #5eead4)',
            emoji: '🌐',
            content: `
              <p>En el mundo se hablan muchas lenguas como el inglés, el español o el portugués.</p>
              <p>El <strong>multilingüismo</strong> significa que se hablan varias lenguas en un lugar.</p>
            `,
            infoBox: '🍁 En Canadá se habla inglés y francés. 🇲🇽 En México se habla español, maya, náhuatl y otras lenguas.'
          }
        ],
        cards: [
          { q: '¿Qué es el multilingüismo?', a: 'Significa que se hablan varias lenguas en un mismo lugar.' },
          { q: 'Da un ejemplo de multilingüismo', a: 'En Canadá se habla inglés y francés. En México: español, maya, náhuatl y otras lenguas.' },
        ],
        quiz: [
          {
            q: '¿Qué significa multilingüismo?',
            options: ['Hablar un solo idioma', 'Hablar varias lenguas en un lugar', 'Estudiar lenguas extranjeras', 'Olvidar el idioma nativo'],
            correct: 1,
            exp: 'El multilingüismo significa que en un lugar se hablan varias lenguas.'
          },
          {
            q: '¿Cuál es un ejemplo de país multilingüe?',
            options: ['Un país donde solo se habla inglés', 'Canadá, donde se habla inglés y francés', 'Un país sin lenguas indígenas', 'Francia, donde solo se habla francés'],
            correct: 1,
            exp: 'Canadá es un ejemplo de país multilingüe porque se habla inglés y francés.'
          }
        ]
      },
      {
        id: 'u2l2',
        emoji: '🇲🇽',
        title: 'Diversidad Lingüística en México',
        desc: '68 lenguas indígenas y la riqueza del español mexicano',
        learn: [
          {
            title: 'México y su Diversidad Lingüística',
            color: 'linear-gradient(135deg, #16a34a, #4ade80)',
            emoji: '🇲🇽',
            content: `
              <p>México es uno de los países con mayor <strong>diversidad lingüística</strong> en el mundo.</p>
              <p>En México se hablan <strong>68 lenguas indígenas</strong> además del español, como el otomí o el zapoteco.</p>
              <p>También hay una gran cantidad de personas que hablan lenguas extranjeras como el inglés, francés o chino.</p>
            `,
            infoBox: '🌿 El náhuatl es de las lenguas originarias que más ha influido en el español. En México hay más de 4,000 palabras que provienen del náhuatl.'
          }
        ],
        cards: [
          { q: '¿Cuántas lenguas indígenas se hablan en México?', a: '68 lenguas indígenas, además del español.' },
          { q: '¿Qué lengua indígena ha influido más en el español de México?', a: 'El náhuatl, con más de 4,000 palabras en el español mexicano.' },
          { q: 'Menciona 2 lenguas indígenas de México', a: 'Otomí y zapoteco (también: maya, náhuatl, mixteco, etc.).' },
        ],
        quiz: [
          {
            q: '¿Cuántas lenguas indígenas se hablan en México (además del español)?',
            options: ['18', '38', '68', '108'],
            correct: 2,
            exp: 'En México se hablan 68 lenguas indígenas además del español.'
          },
          {
            q: '¿Cuál lengua indígena ha influido más en el español mexicano?',
            options: ['El zapoteco', 'El otomí', 'El náhuatl', 'El maya'],
            correct: 2,
            exp: 'El náhuatl es la lengua que más ha influido en el español, con cerca de 4,000 palabras.'
          }
        ]
      },
      {
        id: 'u2l3',
        emoji: '🌿',
        title: 'Palabras de Origen Indígena',
        desc: 'Indigenismos: palabras del náhuatl, maya y más',
        learn: [
          {
            title: 'Indigenismos',
            color: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
            emoji: '🌿',
            content: `
              <p>Las palabras que provienen de lenguas indígenas que han enriquecido el español se llaman <strong>indigenismos</strong>.</p>
              <p>Hay más de <strong>4,000 palabras</strong> que provienen del náhuatl y que se usan a diario en el español mexicano.</p>
            `,
            ejemplos: [
              { origen: 'náhuatl: coyotl', esp: 'coyote', emoji: '🐺' },
              { origen: 'náhuatl: xocoatl', esp: 'chocolate', emoji: '🍫' },
              { origen: 'maya: kakaw', esp: 'cacao', emoji: '🍬' },
              { origen: 'purepecha: kwarachi', esp: 'huarache', emoji: '👡' },
              { origen: 'náhuatl: mapachtli', esp: 'mapache', emoji: '🦝' },
              { origen: 'quechua: cuntur', esp: 'cóndor', emoji: '🦅' },
              { origen: 'guaraní: capligua', esp: 'capibara', emoji: '🦦' },
              { origen: 'taíno: kamani', esp: 'caimán', emoji: '🐊' },
            ]
          },
          {
            title: 'Más tipos de palabras',
            color: 'linear-gradient(135deg, #f59e0b, #fcd34d)',
            emoji: '📚',
            content: `<p>También conocemos estos tipos:</p>`,
            partes: [
              { icon: '🏘️', name: 'REGIONALISMOS', color: '#7c3aed', desc: 'Palabras que sólo se usan en ciertas regiones. Sucede cuando en una comunidad o lugar se hablan varias lenguas.' },
              { icon: '🌍', name: 'PALABRAS DE ORIGEN INDÍGENA', color: '#16a34a', desc: 'Palabras provenientes de lenguas indígenas que han enriquecido el español.' },
            ]
          }
        ],
        cards: [
          { q: '¿Qué son los indigenismos?', a: 'Palabras que provienen de lenguas indígenas que han enriquecido el español.' },
          { q: '¿De qué lengua proviene la palabra "coyote"?', a: 'Del náhuatl: coyotl.' },
          { q: '¿De qué lengua proviene "chocolate"?', a: 'Del náhuatl: xocoatl.' },
          { q: '¿De qué lengua proviene "cacao"?', a: 'De la maya: kakaw.' },
          { q: '¿De qué lengua proviene "huarache"?', a: 'Del purepecha: kwarachi.' },
          { q: '¿De qué lengua proviene "mapache"?', a: 'Del náhuatl: mapachtli.' },
          { q: '¿De qué lengua proviene "cóndor"?', a: 'Del quechua: cuntur.' },
          { q: '¿Qué son los regionalismos?', a: 'Palabras que sólo se usan en ciertas regiones o comunidades.' },
          { q: '¿Cuántas palabras del náhuatl hay en el español mexicano?', a: 'Más de 4,000 palabras.' },
        ],
        quiz: [
          {
            q: '¿De qué lengua proviene la palabra CHOCOLATE?',
            options: ['Del maya', 'Del náhuatl (xocoatl)', 'Del purepecha', 'Del quechua'],
            correct: 1,
            exp: 'Chocolate proviene de la palabra náhuatl "xocoatl".'
          },
          {
            q: '¿Qué son los indigenismos?',
            options: ['Palabras inventadas por los niños', 'Palabras de lenguas indígenas que enriquecen el español', 'Palabras en otro idioma sin traducción', 'Nombres de animales'],
            correct: 1,
            exp: 'Los indigenismos son palabras que provienen de lenguas indígenas que han enriquecido el español.'
          },
          {
            q: '¿De qué lengua proviene la palabra CÓNDOR?',
            options: ['Náhuatl', 'Maya', 'Quechua', 'Guaraní'],
            correct: 2,
            exp: 'Cóndor proviene del quechua: "cuntur".'
          },
          {
            q: '¿Cuántas palabras del náhuatl se usan en el español mexicano?',
            options: ['Más de 400', 'Más de 4,000', 'Más de 40,000', 'Solo 68'],
            correct: 1,
            exp: 'Hay más de 4,000 palabras del náhuatl que se usan a diario en el español mexicano.'
          },
          {
            q: '¿De qué lengua proviene HUARACHE?',
            options: ['Náhuatl', 'Maya', 'Quechua', 'Purepecha (kwarachi)'],
            correct: 3,
            exp: 'Huarache proviene del purepecha: kwarachi.'
          },
          {
            q: '¿Qué son los regionalismos?',
            options: ['Palabras que se usan en todo el mundo', 'Palabras que sólo se usan en ciertas regiones', 'Palabras de otros países', 'Palabras muy antiguas'],
            correct: 1,
            exp: 'Los regionalismos son palabras que sólo se usan en ciertas regiones o comunidades.'
          }
        ]
      },
      {
        id: 'u2l4',
        emoji: '✏️',
        title: 'Usos de la Coma',
        desc: 'Cuándo y cómo usar la coma correctamente',
        learn: [
          {
            title: 'La Coma (,)',
            color: 'linear-gradient(135deg, #be185d, #f472b6)',
            emoji: '✏️',
            content: `
              <p>La <strong>coma (,)</strong> es un signo de puntuación que tiene distintos usos:</p>
            `,
            partes: [
              { icon: '📋', name: 'Para LISTAS', color: '#7c3aed', desc: 'Separa los elementos de una lista. Ej: Mi papá compró una chamarra, una bufanda, unas botas y un gorro.' },
              { icon: '📍', name: 'En medio o al FINAL de una oración', color: '#ec4899', desc: 'Añadir información en medio o al final. Ej: María, alumna de sexto grado de primaria, ganó el concurso de matemáticas.' },
              { icon: '🔗', name: 'Con CONECTORES LÓGICOS', color: '#16a34a', desc: 'Se usa con: sin embargo, en cambio, además, también, a continuación, entre otros.' },
            ]
          }
        ],
        cards: [
          { q: '¿Para qué sirve la coma en una lista?', a: 'Para separar los elementos de una lista. Ej: Mi papá compró una chamarra, una bufanda, unas botas y un gorro.' },
          { q: '¿Cuándo se usa la coma en medio de una oración?', a: 'Para añadir información extra. Ej: María, alumna de sexto grado, ganó el concurso.' },
          { q: 'Menciona 3 conectores lógicos que usan coma', a: 'Sin embargo, en cambio, además, también, a continuación, entre otros.' },
          { q: '¿Qué es la coma?', a: 'Un signo de puntuación (,) con distintos usos: listas, añadir información, y con conectores lógicos.' },
        ],
        quiz: [
          {
            q: '"Mi papá compró ___ una chamarra ___ una bufanda y un gorro." ¿Dónde van las comas?',
            options: ['Después de "compró" y después de "chamarra"', 'Solo después de "compró"', 'No se necesitan comas', 'Después de "bufanda"'],
            correct: 0,
            exp: 'Las comas separan los elementos de la lista: "Mi papá compró una chamarra, una bufanda y un gorro."'
          },
          {
            q: '¿Con cuál de estas palabras se usa la coma?',
            options: ['Porque', 'Ya que', 'Sin embargo', 'Y'],
            correct: 2,
            exp: '"Sin embargo" es un conector lógico y necesita coma: "Estudié mucho, sin embargo no pasé."'
          },
          {
            q: '"María ___ alumna de sexto grado ___ ganó." ¿Dónde van las comas?',
            options: ['Después de "María" y después de "grado"', 'Solo después de "María"', 'Ninguna coma', 'Después de "ganó"'],
            correct: 0,
            exp: 'La coma encierra la información añadida: "María, alumna de sexto grado, ganó."'
          }
        ]
      },
      {
        id: 'u2l5',
        emoji: '🔤',
        title: 'Acento Diacrítico',
        desc: 'Diferencia entre palabras que se escriben igual pero significan diferente',
        learn: [
          {
            title: '¿Qué es el Acento Diacrítico?',
            color: 'linear-gradient(135deg, #1e40af, #60a5fa)',
            emoji: '🔤',
            content: `
              <p>El <strong>acento diacrítico</strong> (también conocido como tilde diacrítica) se utiliza para <strong>diferenciar palabras que se escriben igual pero tienen distinto significado</strong>.</p>
              <p>La mayoría son palabras de una sola sílaba.</p>
            `,
            diacriticos: [
              { conTilde: 'él', sinTilde: 'el', conDef: 'Pronombre personal (persona)', sinDef: 'Artículo (el niño)' },
              { conTilde: 'tú', sinTilde: 'tu', conDef: 'Pronombre personal (persona)', sinDef: 'Adjetivo posesivo (tu libro)' },
              { conTilde: 'sí', sinTilde: 'si', conDef: 'Adverbio de afirmación', sinDef: 'Conjunción (si llueve...)' },
              { conTilde: 'mí', sinTilde: 'mi', conDef: 'Pronombre personal (para mí)', sinDef: 'Adjetivo posesivo (mi perro)' },
              { conTilde: 'sé', sinTilde: 'se', conDef: 'Conjugación del verbo saber/ser', sinDef: 'Pronombre reflexivo' },
              { conTilde: 'dé', sinTilde: 'de', conDef: 'Conjugación del verbo dar', sinDef: 'Preposición' },
            ]
          }
        ],
        cards: [
          { q: '¿Qué es el acento diacrítico?', a: 'Se usa para diferenciar palabras que se escriben igual pero tienen distinto significado.' },
          { q: '¿Cuál es la diferencia entre "él" y "el"?', a: '"Él" (con tilde) es pronombre personal. "El" (sin tilde) es artículo.' },
          { q: '¿Cuál es la diferencia entre "tú" y "tu"?', a: '"Tú" (con tilde) es pronombre personal. "Tu" (sin tilde) es adjetivo posesivo.' },
          { q: '¿Cuál es la diferencia entre "sí" y "si"?', a: '"Sí" (con tilde) es adverbio de afirmación. "Si" (sin tilde) es conjunción.' },
          { q: '¿Cuál es la diferencia entre "mí" y "mi"?', a: '"Mí" (con tilde) es pronombre personal. "Mi" (sin tilde) es adjetivo posesivo.' },
          { q: '¿Cuál es la diferencia entre "sé" y "se"?', a: '"Sé" (con tilde) es conjugación de saber o ser. "Se" (sin tilde) es pronombre reflexivo.' },
          { q: '¿Cuál es la diferencia entre "dé" y "de"?', a: '"Dé" (con tilde) es conjugación del verbo dar. "De" (sin tilde) es preposición.' },
        ],
        quiz: [
          {
            q: '"___ libro es de Victoria." ¿Cuál palabra es correcta?',
            options: ['Él', 'El'],
            correct: 1,
            exp: '"El" sin tilde es artículo. "Él" con tilde es pronombre personal (persona).'
          },
          {
            q: '"___ eres muy inteligente, Victoria." ¿Cuál es correcta?',
            options: ['Tu', 'Tú'],
            correct: 1,
            exp: '"Tú" con tilde es pronombre personal. "Tu" sin tilde es adjetivo posesivo (tu libro).'
          },
          {
            q: '"¿Quieres pastel? — ___, por favor." ¿Cuál es correcta?',
            options: ['Si', 'Sí'],
            correct: 1,
            exp: '"Sí" con tilde es afirmación. "Si" sin tilde es conjunción (si llueve, ...).'
          },
          {
            q: '"El regalo es para ___." ¿Cuál es correcta?',
            options: ['mi', 'mí'],
            correct: 1,
            exp: '"Mí" con tilde es pronombre personal. "Mi" sin tilde es posesivo (mi casa).'
          },
          {
            q: '"___ fue a la tienda." ¿Cuál es correcta? (refiriéndose a una persona)',
            options: ['El', 'Él'],
            correct: 1,
            exp: '"Él" con tilde es pronombre personal (se refiere a una persona).'
          },
          {
            q: '¿Para qué sirve el acento diacrítico?',
            options: ['Para hacer más bonita la escritura', 'Para diferenciar palabras que se escriben igual pero significan diferente', 'Para indicar que una palabra es difícil', 'Para el plural de las palabras'],
            correct: 1,
            exp: 'El acento diacrítico diferencia palabras que se escriben igual pero tienen diferente significado.'
          }
        ]
      },
      {
        id: 'u2l6',
        emoji: '🎭',
        title: 'Figuras Literarias',
        desc: 'Analogía, metáfora, aliteración, repetición y rima',
        learn: [
          {
            title: 'Figuras Literarias',
            color: 'linear-gradient(135deg, #9d174d, #ec4899)',
            emoji: '🎭',
            content: `
              <p>Las <strong>figuras literarias</strong> son recursos que usan los escritores para embellecer el lenguaje y crear efectos especiales en los textos.</p>
            `,
            partes: [
              { icon: '🔗', name: 'ANALOGÍA', color: '#7c3aed', desc: 'Compara dos cosas señalando sus semejanzas. Ej: "Estaba tan iracundo como un volcán en erupción."' },
              { icon: '🌟', name: 'METÁFORA', color: '#f59e0b', desc: 'Identifica una cosa con otra usando una comparación directa. Ej: "Sus palabras son perlas de sabiduría."' },
              { icon: '🔁', name: 'REPETICIÓN', color: '#16a34a', desc: 'Repite palabras o frases para dar énfasis. Ej: "Si canto lo que canto, ¿entendes ya mi canto?"' },
              { icon: '🎵', name: 'ALITERACIÓN', color: '#2563eb', desc: 'Repetición del mismo sonido o letra al inicio de palabras. Ej: "El suave viento vuelve a mí."' },
            ],
            extra: '🎶 RIMA: palabras que terminan con el mismo sonido. Ej: "traigo / Jalapa / mango / papa"'
          },
          {
            title: 'Textos literarios',
            color: 'linear-gradient(135deg, #0d9488, #5eead4)',
            emoji: '📖',
            content: `
              <p><strong>Poema:</strong> texto literario con versos y recursos como la rima, aliteración y metáforas.</p>
              <p><strong>Antología:</strong> colección de textos (poemas, canciones) de uno o varios autores.</p>
              <p>Las antologías incluyen elementos como portada, índice, capítulos y apéndices de gráficas.</p>
            `
          }
        ],
        cards: [
          { q: '¿Qué es una analogía?', a: 'Compara dos cosas señalando sus semejanzas. Ej: "Estaba tan iracundo como un volcán en erupción."' },
          { q: '¿Qué es una metáfora?', a: 'Identifica una cosa con otra de forma directa. Ej: "Sus palabras son perlas de sabiduría."' },
          { q: '¿Qué es la repetición como figura literaria?', a: 'Repite palabras o frases para dar énfasis. Ej: "Si canto lo que canto, ¿entendes ya mi canto?"' },
          { q: '¿Qué es la aliteración?', a: 'Repetición del mismo sonido o letra al inicio de palabras. Ej: "El suave viento vuelve a mí."' },
          { q: '¿Qué es la rima?', a: 'Palabras que terminan con el mismo sonido.' },
          { q: '¿Qué es una antología?', a: 'Una colección de textos (poemas, canciones) de uno o varios autores.' },
          { q: '¿Qué elementos tiene una antología?', a: 'Portada, índice, capítulos y apéndices de gráficas.' },
        ],
        quiz: [
          {
            q: '"Sus palabras son perlas de sabiduría." ¿Qué figura literaria es?',
            options: ['Aliteración', 'Repetición', 'Metáfora', 'Analogía'],
            correct: 2,
            exp: 'Es una metáfora: identifica directamente "palabras" con "perlas de sabiduría".'
          },
          {
            q: '"El suave viento vuelve a mí." ¿Qué figura literaria es (por la "v")?',
            options: ['Metáfora', 'Aliteración', 'Repetición', 'Analogía'],
            correct: 1,
            exp: 'Es aliteración: repetición del sonido "v" al inicio de varias palabras: "viento, vuelve".'
          },
          {
            q: '"Estaba tan iracundo como un volcán en erupción." ¿Qué figura literaria es?',
            options: ['Metáfora', 'Aliteración', 'Rima', 'Analogía'],
            correct: 3,
            exp: 'Es una analogía: compara la ira de una persona con un volcán en erupción señalando semejanzas.'
          },
          {
            q: '¿Qué es una antología?',
            options: ['Un tipo de periódico', 'Una colección de textos literarios', 'Una nota informativa', 'Un tipo de entrevista'],
            correct: 1,
            exp: 'Una antología es una colección de textos (poemas, canciones) de uno o varios autores.'
          },
          {
            q: '"Si canto lo que canto, ¿entendes ya mi canto?" ¿Qué figura literaria usa?',
            options: ['Metáfora', 'Aliteración', 'Repetición', 'Analogía'],
            correct: 2,
            exp: 'Es una repetición: la palabra "canto" se repite para dar énfasis.'
          }
        ]
      }
    ]
  }
];

// Flatten all quiz questions for the general quiz
function getAllQuizQuestions() {
  const all = [];
  UNITS.forEach(unit => {
    unit.lessons.forEach(lesson => {
      lesson.quiz.forEach(q => {
        all.push({ ...q, lessonTitle: lesson.title, unitTitle: unit.title });
      });
    });
  });
  return shuffle(all);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
