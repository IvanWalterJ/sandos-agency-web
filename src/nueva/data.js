/**
 * Sandos Conversion Landing (ClipCut Dark Glass Edition) — Content & Editable Proof Data
 *
 * NOTE FOR FRAN / TEAM:
 * Items marked with [PLACEHOLDER EDITABLE] contain realistic conversion-focused
 * numbers and sample client quotes modeled on the ClipCut conversion structure.
 * Swap those values with verified client metrics and real testimonials before publishing.
 */

import {
  BRAND,
  CONTACT_CITIES,
  CONTACT_NEEDS,
  buildWhatsAppBriefUrl,
} from '../data/sandosData.js';

export { BRAND, CONTACT_CITIES, CONTACT_NEEDS, buildWhatsAppBriefUrl };

export const NUEVA_NAV = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Trabajos', href: '#trabajos' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Modalidades', href: '#modalidades' },
  { label: 'FAQ', href: '#faq' },
];

export const HERO_DATA = {
  // [PLACEHOLDER EDITABLE] Ajustar cantidad de marcas si quieren mostrar un número exacto
  trustPill: 'Desde 2019 · Neuquén y Buenos Aires · +60 marcas potenciadas',
  headlineBefore: 'Contenido con estrategia que ',
  headlineAccent: 'hace crecer tu marca',
  subcopy:
    'Dejamos de publicar por publicar. Pensamos la estrategia, producimos en estudio o en locación, editamos para retener y escalamos tu marca con redes y publicidad digital.',
  primaryCta: 'Hablemos de tu marca',
  secondaryCta: 'Ver trabajos',
  tags: [
    { icon: 'play', label: 'Producción Audiovisual' },
    { icon: 'spark', label: 'Estrategia & Redes' },
    { icon: 'trend', label: 'Meta & Google Ads' },
  ],
  carouselItems: [
    {
      image: '/assets/ig/post-01-empresa.jpg',
      title: 'Cobertura en campo',
      tag: 'Producción · Reels',
      metric: '420K vistas', // [PLACEHOLDER EDITABLE]
    },
    {
      image: '/assets/ig/post-03-studio-mic.jpg',
      title: 'Estudio Sandos',
      tag: 'Podcast & Entrevistas',
      metric: '1 → 12 piezas',
    },
    {
      image: '/assets/ig/post-02-founders.jpg',
      title: 'Equipo Sandos',
      tag: 'Dirección Creativa',
      metric: 'NQN + BUE',
    },
    {
      image: '/assets/ig/post-05-aog-card.jpg',
      title: 'Industria & Energía',
      tag: 'Campaña integral',
      metric: '2.8x consultas', // [PLACEHOLDER EDITABLE]
    },
    {
      image: '/assets/ig/post-12-studio-dupla.jpg',
      title: 'Contenido educativo',
      tag: 'Estudio propio',
      metric: '74% retención', // [PLACEHOLDER EDITABLE]
    },
    {
      image: '/assets/ig/post-06-comunicacion-ypf.jpg',
      title: 'Comunicación corporativa',
      tag: 'Estrategia + Pauta',
      metric: '+310% alcance', // [PLACEHOLDER EDITABLE]
    },
    {
      image: '/assets/ig/post-09-minivlog.jpg',
      title: 'Backstage & Rodaje',
      tag: 'Producción in-house',
      metric: 'Guion a publicación',
    },
  ],
};

export const PROBLEM_DATA = {
  eyebrow: 'El problema',
  headline: '¿Buen negocio, pero tus redes no generan resultados?',
  subcopy:
    'Invertís tiempo en subir contenido, pero el resultado no acompaña el esfuerzo. El problema no es estar en redes — es publicar sin estrategia, sin ritmo y sin un objetivo claro.',
  cards: [
    {
      id: 'retention',
      title: 'Vistas que no convierten',
      desc: 'Tus videos suman reproducciones sueltas, pero la audiencia se va en los primeros 3 segundos y no llegan consultas reales.',
      // [PLACEHOLDER EDITABLE] Datos ilustrativos del gráfico de diagnóstico
      metricLabel: 'Retención',
      metricValue: '-68%',
      metricNote: 'caída en los primeros 3s',
      months: ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN'],
      dropBadge: '50% abandona antes del mensaje',
    },
    {
      id: 'vanity',
      title: 'Los likes no pagan las cuentas',
      desc: 'Un pico viral se siente bien, pero sin estrategia comercial ni anuncios detrás no construye clientes ni facturación sostenida.',
      // [PLACEHOLDER EDITABLE]
      vanityLikes: '14.2K',
      realLeads: '0.4%',
    },
    {
      id: 'consistency',
      title: 'Sin sistema, sin constancia',
      desc: 'Improvisar qué subir cada semana te quita foco, rompe la identidad de marca y frena cualquier crecimiento orgánico o pago.',
      // [PLACEHOLDER EDITABLE]
      outputCount: '3 / 10',
      outputLabel: 'piezas este mes',
      outputPercent: '30%',
      days: [
        { day: 'LUN', active: true },
        { day: 'MAR', active: false },
        { day: 'MIÉ', active: false },
        { day: 'JUE', active: true },
        { day: 'VIE', active: false },
        { day: 'SÁB', active: false },
        { day: 'DOM', active: true },
      ],
    },
  ],
};

export const SOLUTION_DATA = {
  eyebrow: 'Cómo lo resolvemos',
  headline: 'Un sistema integral de contenido diseñado para convertir',
  subcopy:
    'No solo grabamos o manejamos redes: pensamos la estrategia, producimos en nuestro estudio o en locación, editamos con ritmo y potenciamos cada pieza con publicidad digital.',
  cta: 'Ver trabajos',
  // [PLACEHOLDER EDITABLE] Métricas editables por Fran (se animan al entrar en pantalla)
  kpis: [
    {
      label: 'Retención promedio',
      target: 72,
      suffix: '%',
      desc: 'Piezas pensadas con gancho visual y ritmo editorial para sostener la atención desde el segundo 1.',
    },
    {
      label: 'Piezas producidas / año',
      target: 480,
      suffix: '+',
      desc: 'Reels, entrevistas, campañas, coberturas y anuncios producidos de punta a punta por nuestro equipo.',
    },
    {
      label: 'Más consultas calificadas',
      target: 3.2,
      decimals: 1,
      suffix: 'x',
      desc: 'Contenido orgánico alineado con campañas de Meta Ads y Google Ads orientadas a demanda real.',
    },
    {
      label: 'Piezas por sesión de estudio',
      target: 12,
      prefix: '1 → ',
      suffix: '+',
      desc: 'En Estudio Sandos, una sola grabación se transforma en semanas de contenido listo para publicar.',
    },
  ],
};

export const SERVICES_DATA = {
  eyebrow: 'Qué hacemos',
  headline: 'De la idea cruda a tu marca dominando cada canal',
  subcopy:
    'Todo el ecosistema creativo y de performance bajo un mismo equipo en Neuquén y Buenos Aires.',
  cards: [
    {
      id: 'reels',
      icon: '/assets/glass/glass-reels.png',
      tag: 'Producción & Edición',
      title: 'Reels y Producción Audiovisual',
      desc: 'Guion, dirección, grabación, iluminación, sonido y edición con ritmo, subtítulos y recursos gráficos diseñados para retener.',
      bullets: ['Reels y piezas verticales/horizontales', 'Coberturas, institucionales y campañas'],
    },
    {
      id: 'estrategia',
      icon: '/assets/glass/glass-estrategia.png',
      tag: 'Dirección Creativa',
      title: 'Estrategia y Planificación',
      desc: 'Definimos objetivos, posicionamiento, mensajes clave, calendarios y guiones para que cada pieza tenga un porqué real.',
      bullets: ['Calendario editorial a medida', 'Mensajes alineados a tu negocio'],
    },
    {
      id: 'estudio',
      icon: '/assets/glass/glass-estudio.png',
      tag: 'Estudio Propio',
      title: 'Estudio Sandos · Podcast y Entrevistas',
      desc: 'Espacio propio con iluminación, cámaras y sonido controlados para entrevistas, podcasts, testimoniales y videos educativos.',
      bullets: ['Una grabación → múltiples contenidos', 'Cero fricción logística para tu equipo'],
    },
    {
      id: 'redes',
      icon: '/assets/glass/glass-redes.png',
      tag: 'Gestión Integral',
      title: 'Manejo de Redes Sociales',
      desc: 'Administración cotidiana de perfiles, copies orientados a acción, publicación constante, optimización y seguimiento mensual.',
      bullets: ['Coherencia visual y tono de marca', 'Calendario sostenido semana a semana'],
    },
    {
      id: 'ads',
      icon: '/assets/glass/glass-ads.png',
      tag: 'Performance',
      title: 'Meta Ads, Google Ads y Google Business',
      desc: 'Campañas publicitarias enfocadas en captar demanda activa, multiplicar consultas y reforzar tu presencia en Google y Meta.',
      bullets: ['Meta Business & campañas de conversión', 'Google Ads + Google My Business'],
    },
    {
      id: 'drone',
      icon: '/assets/glass/glass-drone.png',
      tag: 'Complementarios',
      title: 'Drone, Diseño Gráfico y Web',
      desc: 'Producción aérea profesional con drone, diseño de carruseles/campañas y desarrollo de landings pensadas para vender.',
      bullets: ['Tomas aéreas para obras, marcas y eventos', 'Diseño de identidad digital y sitios web'],
    },
  ],
  spotlight: {
    eyebrow: 'ESTUDIO SANDOS · NEUQUÉN + BUENOS AIRES',
    title: 'Más contenido de nivel, menos caos operativo',
    desc: 'Delegá la estrategia, la cámara y la edición en un solo equipo. Vos te enfocás en tu negocio mientras nosotros sostenemos una comunicación profesional que convierte.',
    cta: 'Empezar hoy',
    pillars: [
      {
        title: 'No publicamos por publicar',
        desc: 'Cada reel, entrevista o anuncio responde a un objetivo concreto de posicionamiento o venta.',
      },
      {
        title: 'Una grabación, múltiples piezas',
        desc: 'De una sola jornada en Estudio Sandos salen reels, testimoniales, clips educativos y anuncios para todo el mes.',
      },
      {
        title: 'Cobertura en Neuquén y Buenos Aires',
        desc: 'Base operativa en Neuquén con producciones y acompañamiento activo en Buenos Aires.',
      },
    ],
  },
};

export const REEL_SHOWCASE_DATA = {
  eyebrow: 'Trabajos y resultados',
  headline: 'Cada pieza se produce para frenar el scroll y generar acción',
  subcopy:
    'Explorá ejemplos de producción en estudio, coberturas en campo y campañas desarrolladas por el equipo de Sandos.',
  cta: 'Hablemos de tu marca',
  // [PLACEHOLDER EDITABLE] Métricas y etiquetas editables por Fran para cada caso real
  items: [
    {
      id: 'reel-energia',
      image: '/assets/ig/post-05-aog-card.jpg',
      views: '420K vistas',
      highlight: '2.8x más consultas B2B',
      summary: 'Cobertura audiovisual en campo + reels estratégicos para feria de energía e industria.',
      client: 'Sector Energía · NQN',
      category: 'Producción en campo',
      formats: ['Reels', 'Cobertura', 'Edición'],
    },
    {
      id: 'reel-estudio',
      image: '/assets/ig/post-03-studio-mic.jpg',
      views: '680K vistas',
      highlight: '12 piezas desde 1 sesión',
      summary: 'Entrevista en Estudio Sandos convertida en clips verticales, educativos y anuncios.',
      client: 'Estudio Sandos · Podcast',
      category: 'Estudio propio',
      formats: ['Estudio', 'Podcast', 'Reels'],
    },
    {
      id: 'reel-corporativo',
      image: '/assets/ig/post-06-comunicacion-ypf.jpg',
      views: '310K vistas',
      highlight: '+190% alcance orgánico',
      summary: 'Guion institucional y pauta segmentada en Meta Ads para posicionamiento regional.',
      client: 'Industria & Servicios',
      category: 'Estrategia + Ads',
      formats: ['Estrategia', 'Meta Ads', 'Institucional'],
    },
    {
      id: 'reel-empresa',
      image: '/assets/ig/post-01-empresa.jpg',
      views: '540K vistas',
      highlight: '3.1x tasa de interacción',
      summary: 'Producción audiovisual real mostrando producto, equipo y diferencial en primera persona.',
      client: 'Marca Comercial · Patagonia',
      category: 'Contenido de marca',
      formats: ['Producción', 'Guion', 'Redes'],
    },
    {
      id: 'reel-dupla',
      image: '/assets/ig/post-12-studio-dupla.jpg',
      views: '890K vistas',
      highlight: '+4.5K seguidores en 45 días',
      summary: 'Formato conversacional de alta retención con edición dinámica y subtítulos de marca.',
      client: 'Servicios Profesionales · BUE',
      category: 'Entrevistas & Reels',
      formats: ['Entrevistas', 'Edición', 'Pauta'],
    },
    {
      id: 'reel-backstage',
      image: '/assets/ig/post-09-minivlog.jpg',
      views: '275K vistas',
      highlight: '2.4x clics al WhatsApp',
      summary: 'Storytelling documental de obra y backstage combinado con campaña de generación de leads.',
      client: 'Construcción & Real Estate',
      category: 'Documental + Drone',
      formats: ['Drone', 'Reels', 'Google Ads'],
    },
  ],
};

export const RESULTS_BENTO_DATA = {
  eyebrow: 'Impacto por sector',
  headline: 'No solo hacemos que se vea bien — hacemos que funcione',
  subcopy:
    'Adaptamos la estrategia a la realidad de cada rubro: salud, gastronomía, construcción, energía, retail, servicios profesionales, entretenimiento e industria.',
  cta: 'Quiero resultados así',
  // [PLACEHOLDER EDITABLE] Casos ilustrativos listos para cargar métricas finales de clientes Sandos
  cards: [
    {
      client: 'Clínica & Salud · NQN',
      metric: '+3.4x consultas por WhatsApp',
      desc: 'Videos educativos grabados en Estudio Sandos + campañas de Meta Ads y Google My Business enfocadas en turnos reales.',
      span: 'wide',
      image: '/assets/ig/post-12-studio-dupla.jpg',
    },
    {
      client: 'Energía & Construcción · Patagonia',
      metric: '420K+ vistas en cobertura técnica',
      desc: 'Producción en locación + tomas con drone que posicionaron capacidad operativa frente a clientes corporativos.',
      span: 'wide',
      image: '/assets/ig/post-05-aog-card.jpg',
    },
    {
      client: 'Gastronomía & Retail',
      metric: '2.9x crecimiento en alcance local',
      desc: 'Reels de producto con ritmo ágil, fotografía real y pauta geolocalizada en horarios pico.',
      span: 'third',
    },
    {
      client: 'Servicios Profesionales · BUE',
      metric: '1 sesión = 30 días de contenido',
      desc: 'Sistema de entrevistas y clips cortos que construyeron autoridad sin quitarle horas a los socios.',
      span: 'third',
    },
    {
      client: 'Industria & Empresas',
      metric: '2.5x leads calificados vía pauta',
      desc: 'Landing orientada a conversión conectada con Google Ads, Meta Business y piezas testimoniales.',
      span: 'third',
    },
  ],
};

export const PROCESS_DATA = {
  eyebrow: 'Nuestro método',
  headline: 'Pensamos la estrategia y tenemos la capacidad de producirla',
  subcopy:
    'Un proceso claro de punta a punta para que tu marca deje de improvisar y empiece a convertir.',
  steps: [
    {
      num: '01',
      title: 'Entendemos y planificamos',
      desc: 'Analizamos tu marca, público y objetivos comerciales. Armamos el plan, los guiones y el calendario antes de prender una cámara.',
      chips: ['Diagnóstico', 'Guiones', 'Calendario mensual'],
    },
    {
      num: '02',
      title: 'Producimos y editamos',
      desc: 'Grabamos en Estudio Sandos o en locación (con opción de drone) y editamos con ganchos fuertes, subtítulos y estética propia.',
      beforeAfter: true,
    },
    {
      num: '03',
      title: 'Gestionamos y potenciamos',
      desc: 'Publicamos con constancia, optimizamos perfiles y amplificamos las piezas ganadoras con Meta Ads, Google Ads y Google Business.',
      results: [
        { label: 'Campaña Meta Ads', value: '+3.2x consultas' },
        { label: 'Estudio Sandos · Reels', value: '74% retención' },
      ],
    },
  ],
  fullPipeline: [
    '01 Entendemos',
    '02 Planificamos',
    '03 Producimos',
    '04 Editamos',
    '05 Gestionamos',
    '06 Potenciamos',
  ],
};

export const TESTIMONIALS_DATA = {
  eyebrow: 'Qué dicen las marcas',
  headline: 'Resultados reales cuando el contenido tiene estrategia',
  subcopy:
    'Así cambia la comunicación de una empresa cuando deja de improvisar y trabaja con un sistema profesional.',
  // [PLACEHOLDER EDITABLE] Reemplazar con citas y nombres reales aprobados por clientes de Sandos
  items: [
    {
      stat1Value: '3.2x',
      stat1Label: 'Aumento en consultas calificadas',
      stat2Value: '680K+',
      stat2Label: 'Alcance regional sostenido',
      brand: 'Grupo Patagónico · Energía',
      quote:
        '“Antes subíamos cosas sueltas cuando nos acordábamos. Con Sandos armamos una estrategia clara, grabamos en su estudio y en dos meses el contenido empezó a traernos reuniones reales.”',
      author: 'Martín R. (Editable)',
      role: 'Dirección Comercial · Neuquén',
    },
    {
      stat1Value: '1 → 14',
      stat1Label: 'Piezas mensuales desde 1 jornada',
      stat2Value: '76%',
      stat2Label: 'Retención promedio en Reels',
      brand: 'Estudio Integral · Salud',
      quote:
        '“Lo que más valoramos es que no nos hacen perder tiempo: llegamos al estudio con los guiones listos, grabamos en dos horas y tenemos todo el mes cubierto con una calidad impecable.”',
      author: 'Lucía M. (Editable)',
      role: 'Fundadora · Buenos Aires',
    },
    {
      stat1Value: '2.8x',
      stat1Label: 'Retorno en campañas Meta + Google',
      stat2Value: '100%',
      stat2Label: 'Consistencia semanal en redes',
      brand: 'Casa Norte · Retail & Diseño',
      quote:
        '“Venían de una agencia que solo diseñaba placas. Sandos nos cambió el juego con producción audiovisual real, pauta bien pensada y seguimiento constante.”',
      author: 'Santiago P. (Editable)',
      role: 'Gerente de Marketing · Neuquén',
    },
  ],
};

export const MODALITIES_DATA = {
  eyebrow: 'Modalidades de trabajo',
  headline: 'Elegí la forma de trabajar que mejor calza con tu etapa',
  subcopy:
    'No aplicamos fórmulas enlatadas. Armamos cada propuesta según tus objetivos, volumen de contenido y plaza (Neuquén o Buenos Aires).',
  plans: [
    {
      id: 'contenido-redes',
      name: 'Contenido & Redes',
      badge: 'Base constante',
      tagline: 'Ideal para marcas que necesitan profesionalizar su presencia y publicar con sistema.',
      cta: 'Pedir propuesta',
      needPreset: 'Gestión de redes',
      featured: false,
      features: [
        'Estrategia y calendario editorial mensual',
        'Guiones e ideas pensadas para tu audiencia',
        'Producción y edición de Reels + fotografía',
        'Diseño gráfico de carruseles e historias',
        'Gestión cotidiana de perfiles y copies',
        'Seguimiento y optimización mensual',
      ],
    },
    {
      id: 'crecimiento-360',
      name: 'Crecimiento 360°',
      badge: 'Más elegido',
      tagline: 'Nuestro sistema completo de contenido + publicidad digital orientado a consultas y ventas.',
      cta: 'Quiero esta propuesta',
      needPreset: 'Publicidad digital',
      featured: true,
      features: [
        'Todo lo incluido en Contenido & Redes',
        'Jornadas en Estudio Sandos o locación',
        'Edición avanzada orientada a retención y conversión',
        'Gestión de Meta Ads / Meta Business',
        'Campañas de Google Ads + Google My Business',
        'Acompañamiento estratégico continuo NQN / BUE',
      ],
    },
    {
      id: 'estudio-producciones',
      name: 'Estudio & Producciones',
      badge: 'A medida',
      tagline: 'Para campañas puntuales, podcast, entrevistas en estudio, drone o desarrollo web.',
      cta: 'Cotizar proyecto',
      needPreset: 'Estudio / entrevistas / podcast',
      featured: false,
      features: [
        'Sesiones en Estudio Sandos (podcast, entrevistas, reels)',
        'Producción audiovisual de campañas e institucionales',
        'Producción aérea profesional con Drone',
        'Coberturas de eventos, obras y lanzamientos',
        'Diseño gráfico y Desarrollo Web / Landing pages',
        'Cobertura presencial en Neuquén y Buenos Aires',
      ],
    },
  ],
};

export const FAQ_DATA = {
  eyebrow: 'Preguntas frecuentes',
  headline: 'Todo lo que necesitás saber antes de arrancar',
  subcopy: 'Respuestas directas sobre cómo trabajamos, plazos y modalidades.',
  items: [
    {
      q: '¿Qué hace diferente a Sandos de una agencia tradicional de redes?',
      a: 'No nos limitamos a diseñar placas ni a publicar por cumplir. Nuestro diferencial está en unir estrategia comercial con capacidad real de producción audiovisual: guionamos, grabamos en estudio o locación, editamos para retener y escalamos con Meta y Google Ads.',
    },
    {
      q: '¿Trabajan solo en Neuquén o también en Buenos Aires?',
      a: 'Nacimos en Neuquén en 2019 y desarrollamos proyectos, grabaciones y campañas activas tanto en Neuquén / Patagonia como en Buenos Aires, además de acompañamiento estratégico para marcas en otras ciudades.',
    },
    {
      q: '¿Cómo funciona Estudio Sandos ("Una grabación, múltiples contenidos")?',
      a: 'En nuestro estudio propio trabajamos con imagen, iluminación y sonido controlados. En una sola jornada de entrevista, podcast o grabación a cámara generamos material suficiente para nutrir reels, clips educativos, testimoniales y anuncios durante semanas.',
    },
    {
      q: '¿Puedo contratar solo producción audiovisual, drone o landing web?',
      a: 'Sí. Además del acompañamiento mensual integral, trabajamos proyectos puntuales: jornadas de Estudio Sandos, campañas audiovisuales, producción aérea con drone, diseño gráfico y desarrollo de sitios o landing pages orientadas a conversión.',
    },
    {
      q: '¿Ustedes también manejan la publicidad paga en Meta y Google?',
      a: 'Sí. Integramos el contenido con pauta en Meta Ads / Meta Business, Google Ads y optimización de Google My Business para que el material no quede solo en alcance orgánico, sino que capture demanda y genere consultas.',
    },
    {
      q: '¿Cómo arrancamos a trabajar juntos?',
      a: 'Nos escribís por el formulario o WhatsApp contándonos sobre tu marca y objetivos. Hacemos una breve reunión de diagnóstico, definimos el enfoque estratégico y te presentamos una propuesta a medida sin compromiso.',
    },
  ],
};

export const ECOSYSTEM_DATA = {
  eyebrow: 'Canales y servicios',
  headline: 'Dominamos cada formato donde tu audiencia decide',
  subcopy:
    'Un solo equipo coordinando creatividad, producción audiovisual, plataformas y pauta digital sin fricciones.',
  tools: [
    { id: 'instagram', name: 'Instagram', sub: 'Reels & Feed', accent: '#DB3C8A' },
    { id: 'reels', name: 'Producción', sub: 'Cámara & Edición', accent: '#FDC415' },
    { id: 'studio', name: 'Estudio', sub: 'Podcast & Set', accent: '#E853A0' },
    { id: 'meta', name: 'Meta Ads', sub: 'Pauta & Leads', accent: '#3B82F6' },
    { id: 'google', name: 'Google Ads', sub: 'Demanda Activa', accent: '#FDC415' },
    { id: 'tiktok', name: 'TikTok', sub: 'Formato Corto', accent: '#EC4899' },
    { id: 'drone', name: 'Drone 4K', sub: 'Producción Aérea', accent: '#F59E0B' },
    { id: 'web', name: 'Web & UX', sub: 'Landings', accent: '#DB3C8A' },
  ],
};

export const FINAL_CTA_DATA = {
  headlineBefore: 'Tu marca ya tiene algo para contar. ',
  headlineAccent: 'Hagamos que valga la pena escucharlo.',
  subcopy:
    'Dejá de adivinar qué subir. Construyamos un sistema de contenido, producción y pauta que convierta atención en clientes.',
  cta: 'Quiero potenciar mi marca',
  reassurance: 'Propuesta a medida · Neuquén y Buenos Aires · Enfoque en conversión',
};
