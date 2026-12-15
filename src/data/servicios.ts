export type ServicioGeneral = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  icon: string;
  includes: string[];
  who: string;
  faqs: { q: string; a: string }[];
};

// One entry per general service (IA, web, marketing, software, ciberseguridad).
// Each one has its own dark page at /servicios/<slug>.
export const serviciosGenerales: ServicioGeneral[] = [
  {
    slug: 'ia-automatizacion',
    title: 'IA y Automatización',
    metaTitle: 'IA y automatización de procesos para empresas | Logical Net',
    metaDescription: 'Automatiza las tareas repetitivas de tu empresa con inteligencia artificial. Agentes de IA, integración con tus herramientas y seguimiento de resultados.',
    description: 'Automatizamos las tareas repetitivas de tu empresa con inteligencia artificial, para que tu equipo se dedique a lo que de verdad importa.',
    icon: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z',
    includes: [
      'Automatización de procesos manuales',
      'Agentes de IA que trabajan por ti',
      'Integración con tus herramientas actuales',
      'Informes y seguimiento de resultados',
    ],
    who: 'Empresas que pierden tiempo en tareas repetitivas y quieren que la IA las resuelva por ellas.',
    faqs: [
      { q: '¿Por dónde empezamos?', a: 'Hacemos un diagnóstico gratuito, identificamos las tareas que más tiempo te quitan y empezamos por la que más impacto tiene.' },
      { q: '¿Se integra con lo que ya uso?', a: 'Sí. Trabajamos con tus herramientas actuales (CRM, correo, hojas de cálculo) sin obligarte a cambiarlas.' },
    ],
  },
  {
    slug: 'llamadas-ia',
    title: 'Llamadas con IA',
    metaTitle: 'Agente de voz con IA para atender llamadas | Logical Net',
    metaDescription: 'Un agente de voz que contesta tus llamadas 24/7, cualifica clientes y agenda citas. No pierdas ni una llamada. Atención en español e inglés.',
    description: 'Un agente de voz que contesta tus llamadas, cualifica clientes y agenda citas, sin que pierdas ni una sola llamada.',
    icon: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z',
    includes: [
      'Contestador de llamadas 24/7',
      'Cualificación de clientes',
      'Agendado automático de citas',
      'Derivación a tu equipo cuando hace falta',
    ],
    who: 'Negocios que no pueden atender todas las llamadas o quieren atenderlas también fuera de horario.',
    faqs: [
      { q: '¿Suena como una máquina?', a: 'No. Usamos voces naturales que entienden al cliente y responden con normalidad. Cuando hace falta, derivamos a una persona.' },
      { q: '¿Puedo ver lo que se ha hablado?', a: 'Sí. Cada llamada queda registrada con un resumen para que tu equipo sepa qué se ha tratado.' },
    ],
  },
  {
    slug: 'whatsapp-ia',
    title: 'WhatsApp con IA',
    metaTitle: 'Asistente de WhatsApp con IA para empresas | Logical Net',
    metaDescription: 'Un asistente que responde tus mensajes de WhatsApp 24/7, resuelve dudas y hace seguimiento de cada conversación hasta la venta.',
    description: 'Un asistente que responde tus mensajes de WhatsApp, resuelve dudas y acompaña cada conversación hasta el siguiente paso.',
    icon: 'M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z',
    includes: [
      'Respuestas automáticas 24/7',
      'Resolución de dudas frecuentes',
      'Seguimiento de cada conversación',
      'Resumen diario para tu equipo',
    ],
    who: 'Empresas que reciben muchos mensajes por WhatsApp y no dan abasto para responderlos todos.',
    faqs: [
      { q: '¿Responde igual que una persona?', a: 'Sí. Configuramos el tono de tu marca y las respuestas a tus preguntas frecuentes, y deriva a una persona cuando es necesario.' },
      { q: '¿Funciona con mi número actual?', a: 'Sí. Podemos conectar el asistente con tu WhatsApp Business para que todo siga centralizado.' },
    ],
  },
  {
    slug: 'agentes-autonomos',
    title: 'Agentes autónomos',
    metaTitle: 'Agentes de IA autónomos para tu empresa | Logical Net',
    metaDescription: 'Agentes de IA que ejecutan tareas completas por ti: buscar información, gestionar procesos y trabajar por objetivos, con supervisión humana.',
    description: 'Agentes de IA que ejecutan tareas completas por ti: desde buscar información hasta gestionar procesos enteros.',
    icon: 'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z',
    includes: [
      'Tareas que se ejecutan solas',
      'Conexión con tus herramientas',
      'Trabajo por objetivos',
      'Supervisión y control humano',
    ],
    who: 'Equipos que quieren delegar tareas operativas en la IA y centrarse en lo estratégico.',
    faqs: [
      { q: '¿Es seguro delegar en un agente?', a: 'Sí. Tú defines los límites, revisas lo que hace y puedes intervenir en cualquier momento. La IA propone, tú decides.' },
      { q: '¿Qué tareas puede hacer?', a: 'Buscar y resumir información, rellenar y mover datos, preparar informes, responder correos y mucho más.' },
    ],
  },
  {
    slug: 'desarrollo-web',
    title: 'Desarrollo web',
    metaTitle: 'Desarrollo web a medida para empresas | Logical Net',
    metaDescription: 'Webs rápidas, seguras y a medida, diseñadas para convertir visitas en clientes. Diseño responsive, SEO técnico e integraciones.',
    description: 'Webs rápidas, seguras y a medida, diseñadas para convertir visitas en clientes.',
    icon: 'M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5',
    includes: [
      'Diseño responsive',
      'Optimización de velocidad',
      'SEO técnico',
      'Formularios e integraciones',
    ],
    who: 'Empresas que necesitan una web nueva o quieren renovar la que tienen.',
    faqs: [
      { q: '¿Cuánto se tarda?', a: 'Una web corporativa puede estar lista en 2-4 semanas. Te damos plazos claros antes de empezar.' },
      { q: '¿Puedo editarla yo mismo?', a: 'Sí. Te entregamos la web con un panel para que cambies textos e imágenes sin depender de nosotros.' },
    ],
  },
  {
    slug: 'diseno-web',
    title: 'Diseño web',
    metaTitle: 'Diseño web profesional para empresas | Logical Net',
    metaDescription: 'Diseño web a medida de tu marca que transmite confianza y guía al visitante hasta la acción. Tiendas online y experiencia de usuario.',
    description: 'Diseño web profesional que transmite tu marca y guía al visitante hasta la acción.',
    icon: 'M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z',
    includes: [
      'Diseño a medida de tu marca',
      'Experiencia de usuario cuidada',
      'Tiendas online',
      'Ajustes y mejoras continuas',
    ],
    who: 'Negocios que quieren una presencia online que genere confianza y convierta.',
    faqs: [
      { q: '¿Diseñáis también tiendas online?', a: 'Sí. Creamos tiendas con catálogo, carrito y pasarela de pago, listas para vender.' },
      { q: '¿Puedo dar mi opinión durante el diseño?', a: 'Claro. Trabajamos contigo en cada paso para que el resultado sea exactamente lo que buscas.' },
    ],
  },
  {
    slug: 'marketing-digital',
    title: 'Marketing digital',
    metaTitle: 'Marketing digital para empresas | Logical Net',
    metaDescription: 'Estrategias de marketing que captan clientes y hacen crecer tu negocio: captación, campañas de pago, email marketing y análisis.',
    description: 'Estrategias de marketing que captan clientes y hacen crecer tu negocio.',
    icon: 'M2.25 18L9 11.25l4.306 4.306a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941',
    includes: [
      'Estrategia de captación',
      'Campañas de pago',
      'Email marketing',
      'Análisis de resultados',
    ],
    who: 'Empresas que quieren más clientes y una marca reconocida.',
    faqs: [
      { q: '¿Cuánto se invierte?', a: 'Depende de tus objetivos. Empezamos con un presupuesto ajustado y lo vamos escalando según los resultados.' },
      { q: '¿Cómo sé si funciona?', a: 'Te damos informes claros con las métricas que importan: visitas, leads y ventas.' },
    ],
  },
  {
    slug: 'seo-google-ads',
    title: 'SEO y Google Ads',
    metaTitle: 'SEO y Google Ads para empresas | Logical Net',
    metaDescription: 'Te posicionamos en Google y gestionamos tus campañas para que te encuentren cuando te buscan. SEO local y nacional, palabras clave rentables.',
    description: 'Te posicionamos en Google y gestionamos tus campañas para que te encuentren cuando te buscan.',
    icon: 'M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z',
    includes: [
      'SEO local y nacional',
      'Campañas de Google Ads',
      'Palabras clave rentables',
      'Informes de resultados',
    ],
    who: 'Negocios que quieren aparecer en Google y captar clientes que ya les buscan.',
    faqs: [
      { q: '¿Cuánto se tarda en posicionar?', a: 'El SEO es un trabajo constante: los primeros resultados suelen verse en 3-6 meses. Con Google Ads puedes aparecer desde el primer día.' },
      { q: '¿SEO o anuncios?', a: 'Lo ideal es combinar ambos. Te recomendamos por dónde empezar según tu negocio y tu presupuesto.' },
    ],
  },
  {
    slug: 'software-a-medida',
    title: 'Software a medida',
    metaTitle: 'Software a medida para empresas | Logical Net',
    metaDescription: 'Aplicaciones y paneles de gestión hechos a tu medida, integrados con tu forma de trabajar. Automatización de procesos y soporte continuo.',
    description: 'Aplicaciones y paneles de gestión hechos a tu medida, integrados con tu forma de trabajar.',
    icon: 'M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9',
    includes: [
      'Apps y paneles de gestión',
      'Automatización de procesos',
      'Integración con tus sistemas',
      'Soporte y evolución',
    ],
    who: 'Empresas que no encuentran una herramienta que encaje con su negocio.',
    faqs: [
      { q: '¿Es caro un software a medida?', a: 'Empezamos por lo esencial y ampliamos por fases. Te damos un presupuesto cerrado para que sepas cuánto cuesta desde el principio.' },
      { q: '¿Y si mi negocio cambia?', a: 'El software a medida se adapta: vamos añadiendo y ajustando funciones según lo necesites.' },
    ],
  },
  {
    slug: 'ciberseguridad',
    title: 'Ciberseguridad',
    metaTitle: 'Ciberseguridad para empresas | Logical Net',
    metaDescription: 'Protege tu empresa de ciberataques: auditoría de seguridad, copias de seguridad, protección de datos y plan de respuesta ante incidentes.',
    description: 'Protegemos tu empresa de ciberataques con auditorías, copias de seguridad y planes de respuesta.',
    icon: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z',
    includes: [
      'Auditoría de seguridad',
      'Copias de seguridad automáticas',
      'Protección de datos',
      'Plan de respuesta ante incidentes',
    ],
    who: 'Empresas que quieren proteger sus datos y los de sus clientes.',
    faqs: [
      { q: '¿Soy demasiado pequeño para ser atacado?', a: 'No. Las PYMEs son el objetivo principal de los ciberataques. Con medidas básicas reduces mucho el riesgo.' },
      { q: '¿Por dónde empezamos?', a: 'Con una auditoría: revisamos tu situación actual y te decimos qué conviene proteger primero.' },
    ],
  },
];
