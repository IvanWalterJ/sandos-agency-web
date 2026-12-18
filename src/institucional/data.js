import { BRAND, CONTACT_CITIES, buildWhatsAppBriefUrl } from '../data/sandosData.js';

export { BRAND, CONTACT_CITIES, buildWhatsAppBriefUrl };

export const INST_NAV = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'servicios', label: 'Servicios', href: '#servicios', hasDropdown: true },
  { id: 'sobre-nosotros', label: 'Sobre nosotros', href: '#sobre-nosotros' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
];

export const HOME_HERO = {
  eyebrow: 'Neuquén + Buenos Aires · Desde 2019',
  titleLine1: 'Crecer también es',
  titleAccent: 'profesionalizar tu marca',
  subcopy:
    'Estrategia, producción audiovisual propia, gestión de redes y publicidad digital. Un solo equipo para comunicar con claridad y convertir atención en clientes.',
  primaryCta: 'Agendar reunión',
  secondaryCta: 'Ver servicios',
  video: '/assets/reels/reel-estudio.mp4',
  poster: '/assets/reels/reel-estudio.jpg',
  videoCaption: 'Estudio Sandos · Producción integral',
};

export const CLIENT_LOGOS = [
  { name: 'SOLVENTO', sub: 'Energía Solar' },
  { name: 'AOG PATAGONIA', sub: 'Oil & Gas' },
  { name: 'YPF', sub: 'Cobertura' },
  { name: 'DOPAMINA', sub: 'Creative Lab' },
  { name: 'ESTUDIO SANDOS', sub: 'Podcast & Video' },
  { name: 'NEUQUÉN 122', sub: 'Institucional' },
];

export const SERVICES = [
  {
    slug: 'produccion',
    num: '01',
    shortName: 'Producción & Reels',
    title: 'Reels y Producción Audiovisual',
    bentoSlot: 'hero',
    eyebrow: 'Contenido audiovisual',
    flyerImage: '/assets/servicios/flyer-produccion.jpg',
    flyerAlt: 'Flyer visual de Reels y Producción Audiovisual en Sandos',
    cardTag: 'Guion · Rodaje · Edición',
    cardSummary: 'Piezas con ritmo, imagen profesional y foco comercial para frenar el scroll.',
    heroLead:
      'Pensamos el guion, grabamos en locación o en nuestro estudio y editamos cada pieza con ritmo, subtítulos y criterio visual para que tu marca destaque de verdad.',
    includes: [
      {
        title: 'Guion y dirección creativa',
        desc: 'Definimos ganchos visuales, estructura y mensajes claros antes de prender la cámara.',
      },
      {
        title: 'Rodaje en campo o locación',
        desc: 'Cobertura de empresas, procesos reales, eventos, ferias y jornadas de marca en NQN y BUE.',
      },
      {
        title: 'Edición con ritmo y retención',
        desc: 'Montaje dinámico, color, sonido limpio, subtítulos y recursos gráficos alineados a tu identidad.',
      },
      {
        title: 'Formatos multiplataforma',
        desc: 'Entregas listas para Instagram Reels, TikTok, YouTube Shorts, pauta paga e institucionales.',
      },
    ],
    steps: [
      { num: '01', title: 'Bajada y guion', desc: 'Alineamos objetivo, tono y estructura de cada pieza.' },
      { num: '02', title: 'Jornada de rodaje', desc: 'Grabamos de forma ágil para optimizar tu tiempo.' },
      { num: '03', title: 'Edición y entrega', desc: 'Postproducción con ritmo, subtítulos y versiones listas para pautar.' },
    ],
    works: [
      {
        title: 'Cobertura AOG Patagonia',
        client: 'Sector Energía · Neuquén',
        tag: 'En campo · 24/48 hs',
        image: '/assets/reels/reel-aog.jpg',
        video: '/assets/reels/reel-aog.mp4',
      },
      {
        title: 'Comunicación & Vocería B2B',
        client: 'Industria & Empresas',
        tag: 'Guion + Edición',
        image: '/assets/reels/reel-oilgas.jpg',
        video: '/assets/reels/reel-oilgas.mp4',
      },
      {
        title: 'Producción Corporativa',
        client: 'Marcas Regionales',
        tag: '360° Audiovisual',
        image: '/assets/reels/reel-empresas.jpg',
        video: '/assets/reels/reel-empresas.mp4',
      },
    ],
    faqs: [
      {
        q: '¿Necesito tener los guiones armados antes de grabar?',
        a: 'No. Nosotros definimos la estrategia, proponemos ideas y bajamos los guiones para que el día de rodaje fluya rápido y sin estrés.',
      },
      {
        q: '¿Trabajan solo en Neuquén o también en Buenos Aires?',
        a: 'Operamos en Neuquén y Buenos Aires. Coordinamos jornadas de rodaje en ambas plazas y cobertura de eventos o ferias en el país.',
      },
      {
        q: '¿Puedo contratar solo producción audiovisual sin manejo de redes?',
        a: 'Sí. Podés trabajar por proyecto puntual (campaña, cobertura o pack de reels) o integrarlo en un abono mensual.',
      },
    ],
  },
  {
    slug: 'redes',
    num: '02',
    shortName: 'Estrategia & Redes',
    title: 'Estrategia y Manejo de Redes',
    bentoSlot: 'col-top',
    eyebrow: 'Gestión integral',
    flyerImage: '/assets/servicios/flyer-redes.jpg',
    flyerAlt: 'Flyer visual de Estrategia y Manejo de Redes Sociales en Sandos',
    cardTag: 'Dirección · Calendario · Gestión',
    cardSummary: 'Ordenamos tu comunicación con calendario, tono propio y constancia semanal.',
    heroLead:
      'No publicamos por publicar. Armamos un sistema mensual de comunicación para que tus perfiles reflejen la calidad real de tu negocio y sostengan presencia todos los días.',
    includes: [
      {
        title: 'Estrategia y posicionamiento',
        desc: 'Diagnóstico de cuenta, pilares de contenido, tono de marca y objetivos claros mes a mes.',
      },
      {
        title: 'Calendario editorial mensual',
        desc: 'Planificación anticipada de Reels, carruseles, historias y piezas clave de venta.',
      },
      {
        title: 'Copywriting y publicación',
        desc: 'Textos orientados a acción, optimización de perfil, destacados y publicación sostenida.',
      },
      {
        title: 'Seguimiento y optimización',
        desc: 'Lectura real de métricas para ajustar formatos, horarios y temas que más rinden.',
      },
    ],
    steps: [
      { num: '01', title: 'Diagnóstico y pilares', desc: 'Entendemos tu negocio, tu público y qué te diferencia.' },
      { num: '02', title: 'Plan y producción', desc: 'Bajamos el calendario y producimos piezas reales de tu marca.' },
      { num: '03', title: 'Gestión continua', desc: 'Publicamos, medimos y optimizamos mes a mes.' },
    ],
    works: [
      {
        title: 'Campaña Creativa Dopamina',
        client: '@dopamina_stn',
        tag: 'Estrategia + Reels',
        image: '/assets/reels/reel-dopamina.jpg',
        video: '/assets/reels/reel-dopamina.mp4',
      },
      {
        title: 'Sistema Editorial Corporativo',
        client: 'Empresas & Servicios',
        tag: 'Calendario mensual',
        image: '/assets/ig/post-07-solidez.jpg',
        video: '/assets/reels/reel-empresas.mp4',
      },
    ],
    faqs: [
      {
        q: '¿Incluye visitas o jornadas de grabación?',
        a: 'Sí, nuestros planes de gestión integran producción de contenido real (en tu espacio o en Estudio Sandos) para no depender de fotos de banco.',
      },
      {
        q: '¿Revisamos el contenido antes de publicarlo?',
        a: 'Siempre. Trabajamos con planificación y instancias de aprobación claras para que tengas tranquilidad total.',
      },
      {
        q: '¿Qué redes administran?',
        a: 'Principalmente Instagram, TikTok, Facebook y LinkedIn según el rubro y el tipo de cliente que buscás captar.',
      },
    ],
  },
  {
    slug: 'estudio',
    num: '03',
    shortName: 'Estudio Sandos',
    title: 'Estudio Sandos · Podcast y Entrevistas',
    bentoSlot: 'col-bottom',
    eyebrow: 'Estudio propio',
    flyerImage: '/assets/servicios/flyer-estudio.jpg',
    flyerAlt: 'Flyer visual de Estudio Sandos para podcast y entrevistas',
    cardTag: '1 jornada = semanas de contenido',
    cardSummary: 'Set propio equipado con cámaras 4K, luz y sonido pro para grabar sin fricción.',
    heroLead:
      'Nuestro estudio propio resuelve el mayor cuello de botella de las marcas: en una sola grabación ordenada obtenés podcast, entrevistas, testimoniales y semanas de Reels listos.',
    includes: [
      {
        title: 'Grabación multicámara 4K',
        desc: 'Planos cinematográficos e iluminación profesional ya seteados para que llegues y grabes.',
      },
      {
        title: 'Sonido broadcast controlado',
        desc: 'Micrófonos profesionales y acústica tratada para entrevistas, vocería y podcast de marca.',
      },
      {
        title: 'Multiplicación de formatos',
        desc: 'De una sola sesión sacamos episodios largos, clips verticales, piezas educativas y anuncios.',
      },
      {
        title: 'Dirección en cámara',
        desc: 'Te acompañamos durante la charla para que te sientas cómodo, natural y claro frente a cámara.',
      },
    ],
    steps: [
      { num: '01', title: 'Guía de preguntas', desc: 'Preparamos los ejes clave para aprovechar cada minuto.' },
      { num: '02', title: 'Sesión en estudio', desc: 'Grabamos en 1 jornada con set, luz y sonido listos.' },
      { num: '03', title: 'Pack de piezas', desc: 'Editamos podcast, clips cortos y reels para todo el mes.' },
    ],
    works: [
      {
        title: 'Sesión Multicámara Estudio Sandos',
        client: 'Estudio Propio · Neuquén',
        tag: '4K + Audio Pro',
        image: '/assets/reels/reel-estudio.jpg',
        video: '/assets/reels/reel-estudio.mp4',
      },
      {
        title: 'Charla con Fundadores · Dopamina',
        client: 'Podcast & Entrevista',
        tag: '1 sesión → +10 piezas',
        image: '/assets/ig/post-12-studio-dupla.jpg',
        video: '/assets/reels/reel-dopamina.mp4',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto tiempo me lleva grabar contenido para todo el mes?',
        a: 'Con una sesión de 2 a 3 horas en Estudio Sandos podemos resolver el volumen mensual de reels, educativos y piezas para pauta.',
      },
      {
        q: '¿Qué pasa si nunca grabé frente a cámara?',
        a: 'Es lo más normal. Usamos formato conversacional/entrevista y te guiamos paso a paso para que salga natural y sin parecer actuado.',
      },
      {
        q: '¿Se puede alquilar el estudio con equipo técnico incluido?',
        a: 'Sí, ofrecemos sesiones llave en mano con operador de cámara, iluminación, sonido y opción de edición completa.',
      },
    ],
  },
  {
    slug: 'ads',
    num: '04',
    shortName: 'Publicidad Digital',
    title: 'Meta Ads, Google Ads y Google Business',
    bentoSlot: 'row-1',
    eyebrow: 'Performance y demanda',
    flyerImage: '/assets/servicios/flyer-ads.jpg',
    flyerAlt: 'Flyer visual de Publicidad Digital Meta Ads y Google Ads en Sandos',
    cardTag: 'Meta Ads · Google · Consultas',
    cardSummary: 'Campañas pensadas para captar demanda real y multiplicar consultas calificadas.',
    heroLead:
      'El buen contenido necesita distribución inteligente. Combinamos creatividades diseñadas para convertir con campañas en Meta Ads, Google Ads y optimización de Google Business.',
    includes: [
      {
        title: 'Campañas en Meta Ads',
        desc: 'Estructuras de pauta en Instagram y Facebook enfocadas en mensajes de WhatsApp, leads y ventas.',
      },
      {
        title: 'Google Ads de búsqueda',
        desc: 'Captá clientes en el momento exacto en que buscan tu servicio o producto en Google.',
      },
      {
        title: 'Google Business Profile',
        desc: 'Optimización de tu ficha en Google Maps para destacar en búsquedas locales y reseñas.',
      },
      {
        title: 'Creatividades y optimización',
        desc: 'Testeo de anuncios, control de inversión, limpieza de audiencias y reportes claros.',
      },
    ],
    steps: [
      { num: '01', title: 'Auditoría y objetivo', desc: 'Definimos presupuesto, público y canal de conversión.' },
      { num: '02', title: 'Anuncios + estructura', desc: 'Producimos piezas específicas para pauta y lanzamos campañas.' },
      { num: '03', title: 'Optimización continua', desc: 'Medimos costo por consulta y escalamos lo que mejor rinde.' },
    ],
    works: [
      {
        title: 'Campañas Regionales de Demanda',
        client: 'Salud, Energía & Servicios',
        tag: 'Meta + Google Ads',
        image: '/assets/ig/post-06-comunicacion-ypf.jpg',
        video: '/assets/reels/reel-oilgas.mp4',
      },
      {
        title: 'Anuncios con Producción Real',
        client: 'Empresas · NQN + BUE',
        tag: 'Video Ads + Leads',
        image: '/assets/ig/post-01-empresa.jpg',
        video: '/assets/reels/reel-empresas.mp4',
      },
    ],
    faqs: [
      {
        q: '¿El presupuesto de pauta está incluido en el fee de agencia?',
        a: 'No, la inversión publicitaria se paga directo a Meta o Google desde tu cuenta. Nosotros nos encargamos de la estrategia, creatividades y optimización.',
      },
      {
        q: '¿Crean también los videos y placas de los anuncios?',
        a: 'Sí. Esa es una de nuestras mayores ventajas: los anuncios los producimos nosotros mismos para que realmente detengan el scroll.',
      },
      {
        q: '¿En cuánto tiempo se ven resultados?',
        a: 'Las primeras consultas llegan desde la primera semana de activación, y durante los primeros 30 a 60 días afinamos segmentación y creativos.',
      },
    ],
  },
  {
    slug: 'drone',
    num: '05',
    shortName: 'Drone 4K',
    title: 'Producción Aérea con Drone',
    bentoSlot: 'row-2',
    eyebrow: 'Cobertura aérea',
    flyerImage: '/assets/servicios/flyer-drone.jpg',
    flyerAlt: 'Flyer visual de Producción Aérea con Drone en Sandos',
    cardTag: 'Obras · Eventos · Industria',
    cardSummary: 'Tomas aéreas cinematográficas en 4K que muestran escala, territorio e impacto.',
    heroLead:
      'Mostrá la dimensión real de tu proyecto, obra, planta industrial o evento con planos aéreos 4K integrados a una narrativa audiovisual profesional.',
    includes: [
      {
        title: 'Obras, real estate e industria',
        desc: 'Seguimiento de avances de obra, desarrollos inmobiliarios, parques solares y locaciones industriales.',
      },
      {
        title: 'Eventos y activaciones',
        desc: 'Cobertura aérea dinámica para ferias, recitales, deportes y eventos institucionales.',
      },
      {
        title: 'Integración con cámara en tierra',
        desc: 'Combinamos drone + rodaje en terreno para piezas institucionales y reels de alto impacto.',
      },
      {
        title: 'Edición y color profesional',
        desc: 'Entregas en crudo seleccionado o piezas editadas listas para web, redes y presentaciones.',
      },
    ],
    steps: [
      { num: '01', title: 'Plan de vuelo', desc: 'Evaluamos locación, horarios de luz y planos clave.' },
      { num: '02', title: 'Captura 4K', desc: 'Grabación aérea segura con narrativa cinematográfica.' },
      { num: '03', title: 'Postproducción', desc: 'Edición, color y entrega en horizontal y vertical.' },
    ],
    works: [
      {
        title: 'Cobertura Aérea · Eventos Neuquén',
        client: 'Eventos & Activaciones',
        tag: 'Drone 4K',
        image: '/assets/reels/reel-evento.jpg',
        video: '/assets/reels/reel-evento.mp4',
      },
      {
        title: 'Cobertura de Feria & Campo',
        client: 'Energía & Construcción',
        tag: 'Aéreo + Terreno',
        image: '/assets/ig/post-11-neuquen-122.jpg',
        video: '/assets/reels/reel-aog.mp4',
      },
    ],
    faqs: [
      {
        q: '¿Se puede contratar solo jornada de drone?',
        a: 'Sí, realizamos jornadas puntuales de grabación aérea o las sumamos dentro de una producción integral.',
      },
      {
        q: '¿Entregan los clips adaptados para Instagram Reels?',
        a: 'Sí, podemos entregar tanto en formato panorámico 16:9 (web/institucional) como vertical 9:16 para redes.',
      },
      {
        q: '¿Cubren obras o locaciones fuera de la ciudad?',
        a: 'Sí, trabajamos habitualmente en locaciones de Neuquén, Alto Valle, Patagonia y Buenos Aires.',
      },
    ],
  },
  {
    slug: 'diseno-web',
    num: '06',
    shortName: 'Diseño & Web',
    title: 'Diseño Gráfico y Sitios Web',
    bentoSlot: 'row-3',
    eyebrow: 'Identidad y presencia web',
    flyerImage: '/assets/servicios/flyer-diseno-web.jpg',
    flyerAlt: 'Flyer visual de Diseño Gráfico y Desarrollo Web en Sandos',
    cardTag: 'Identidad · Carruseles · Web',
    cardSummary: 'Sistemas visuales coherentes y páginas web claras pensadas para convertir.',
    heroLead:
      'Alineamos cómo se ve tu marca en cada punto de contacto: diseño gráfico para campañas y redes, identidad digital y sitios web rápidos diseñados para explicar y vender.',
    includes: [
      {
        title: 'Sitios institucionales y landings',
        desc: 'Webs claras, rápidas y adaptadas al celular pensadas para que el cliente entienda rápido y consulte.',
      },
      {
        title: 'Sistema gráfico para redes',
        desc: 'Carruseles editoriales, placas de campaña, portadas de Reels y recursos visuales coherentes.',
      },
      {
        title: 'Identidad y bajada visual',
        desc: 'Ordenamos paletas, tipografías y lineamientos para que toda tu comunicación hable el mismo idioma.',
      },
      {
        title: 'Integración con pauta y WhatsApp',
        desc: 'Páginas listas para recibir tráfico de Meta Ads y Google Ads con medición y CTAs directos.',
      },
    ],
    steps: [
      { num: '01', title: 'Arquitectura y mensaje', desc: 'Ordenamos qué tiene que entender tu cliente en 10 segundos.' },
      { num: '02', title: 'Dirección visual', desc: 'Diseñamos una estética alineada a tu marca y tu público.' },
      { num: '03', title: 'Desarrollo y lanzamiento', desc: 'Publicamos tu sitio optimizado en velocidad, SEO y mobile.' },
    ],
    works: [
      {
        title: 'Sistema Visual & Editorial',
        client: 'Identidad de Marca',
        tag: 'Diseño + Carruseles',
        image: '/assets/ig/post-07-solidez.jpg',
        video: '/assets/reels/reel-empresas.mp4',
      },
      {
        title: 'Campañas Gráficas & Digitales',
        client: 'Lanzamientos Comerciales',
        tag: 'Branding + Web',
        image: '/assets/ig/post-04-dopamina.jpg',
        video: '/assets/reels/reel-dopamina.mp4',
      },
    ],
    faqs: [
      {
        q: '¿Las páginas web se ven bien en celular?',
        a: 'Sí, diseñamos mobile-first porque la mayor parte del tráfico que llega desde Instagram y anuncios entra desde el teléfono.',
      },
      {
        q: '¿Incluye redacción y estructura del contenido?',
        a: 'Sí. Te ayudamos a bajar los textos para que sean directos, claros y orientados a generar consultas.',
      },
      {
        q: '¿Pueden rediseñar nuestra presencia visual sin cambiar el logo?',
        a: 'Totalmente. Muchas marcas ya tienen un logo sólido pero necesitan ordenar su bajada digital, placas y sitio web.',
      },
    ],
  },
];

export const ABOUT_HOME = {
  eyebrow: 'Sobre Sandos',
  title: 'No somos una agencia de redes más',
  paragraphs: [
    'Trabajamos con marcas, empresas y profesionales que quieren profesionalizar su comunicación, diferenciarse y construir una presencia real.',
    'Combinamos estrategia, producción audiovisual propia en Estudio Sandos, gestión de redes y publicidad digital para acompañar tu comunicación de punta a punta.',
    'No publicamos por publicar: cada pieza tiene un porqué comercial y estético.',
  ],
  stats: [
    { value: 2019, prefix: '', suffix: '', label: 'Desde', start: 2010 },
    { value: 2, prefix: '', suffix: ' plazas', label: 'Neuquén + Buenos Aires', start: 0 },
    { value: 8, prefix: '+', suffix: '', label: 'Rubros activos', start: 0 },
  ],
};

export const HISTORY_DATA = {
  eyebrow: 'Nuestra historia',
  title: 'Estrategia y producción bajo un mismo techo',
  signature: 'Fran & Mica',
  signatureRole: 'Fundadores de Sandos',
  portrait: '/assets/rankup/founders-portrait.jpg',
  portraitAlt: 'Fran y Mica, fundadores de Sandos Agency',
  paragraphs: [
    'Sandos nació en 2019 en Neuquén a partir de una fuerte conexión con la producción audiovisual, la creatividad y el mundo digital.',
    'Con el tiempo comprobamos algo clave: hacer buen contenido es solo la mitad del camino. Detrás de cada video tiene que existir una estrategia, un objetivo y constancia para sostenerse.',
    'Hoy acompañamos a empresas y marcas en Neuquén y Buenos Aires con estudio propio, equipo de producción, gestión de redes y campañas de publicidad digital.',
  ],
  pillars: [
    {
      num: '01',
      title: 'Estrategia antes que cámara',
      desc: 'Definimos qué decir, a quién y con qué objetivo antes de producir una sola pieza.',
    },
    {
      num: '02',
      title: 'Producción audiovisual propia',
      desc: 'Estudio Sandos, equipamiento propio, rodaje en locación y drone sin depender de terceros.',
    },
    {
      num: '03',
      title: 'Un sistema que convierte',
      desc: 'Unimos contenido orgánico de calidad con Meta Ads, Google Ads y seguimiento real.',
    },
  ],
  sectors: [
    'Salud y clínicas',
    'Energía y Oil & Gas',
    'Construcción y Real Estate',
    'Gastronomía',
    'Comercio y Retail',
    'Servicios profesionales',
    'Industria y B2B',
    'Entretenimiento y eventos',
  ],
};

export const TESTIMONIALS = [
  {
    quote:
      '“Realmente se vio el impacto. Se sumaron muchos pacientes nuevos a la consulta desde que ordenamos los videos y las campañas.”',
    author: 'Sector Salud',
    role: 'Neuquén · Estudio + Meta Ads',
    rating: '5,0',
    avatar: '/assets/ig/hl-clientes.jpg',
  },
  {
    quote:
      '“Estoy muy contento con las estadísticas del último video que publicamos. El ritmo de edición marcó la diferencia desde el día uno.”',
    author: 'Marca Comercial',
    role: 'Neuquén + Buenos Aires · Reels',
    rating: '5,0',
    avatar: '/assets/ig/hl-studio.jpg',
  },
  {
    quote:
      '“Qué fotón, increíble el nivel de producción. Trabajar con un equipo que piensa la idea y además la resuelve en estudio te cambia todo.”',
    author: 'Producción de Campaña',
    role: 'Fotografía & Audiovisual',
    rating: '5,0',
    avatar: '/assets/ig/avatar.jpg',
  },
  {
    quote:
      '“Antes subíamos cosas sueltas cuando nos acordábamos. Ahora en una jornada de estudio resolvemos semanas de contenido con criterio.”',
    author: 'Servicios Profesionales',
    role: 'Estudio Sandos · Gestión Integral',
    rating: '5,0',
    avatar: '/assets/ig/hl-team.jpg',
  },
];

export const CONTACT_DATA = {
  eyebrow: 'Contacto',
  title: 'Hablemos sobre tu marca',
  subcopy:
    'Contanos en qué está tu negocio y qué servicio te interesa. Te respondemos por WhatsApp con una propuesta clara y a medida.',
  channels: [
    {
      label: 'WhatsApp directo',
      value: '+54 9 11 5859-1653',
      href: BRAND.whatsappUrl,
      external: true,
    },
    {
      label: 'Instagram',
      value: '@sandosagency',
      href: BRAND.instagramUrl,
      external: true,
    },
    {
      label: 'Cobertura',
      value: 'Neuquén + Buenos Aires',
      href: '#contacto',
      external: false,
    },
  ],
};
