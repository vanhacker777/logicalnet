export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'agentes-ia-que-son',
    title: 'Agentes de IA: qué son y qué pueden hacer por tu empresa',
    excerpt: 'Los agentes de IA no solo responden: ejecutan tareas completas por ti. Te contamos qué son y cómo aplicarlos a una PYME.',
    date: '2026-12-15',
    category: 'IA & Automatización',
    readTime: '5 min',
    image: '/img-ai-brain.jpg',
    content: [
      'Un agente de IA es un asistente que no se limita a responder: **toma una tarea y la ejecuta de principio a fin**. Busca información, rellena datos, prepara informes y avisa cuando termina.',
      'En una PYME, un agente puede encargarse de [tareas repetitivas](/servicios/agentes-autonomos) como actualizar hojas de cálculo, responder correos frecuentes o preparar resúmenes diarios para el equipo.',
      'La diferencia con un chatbot es clara: el chatbot conversa, el agente **trabaja**. Tú defines el objetivo y los límites; la IA propone y hace, y tú revisas y decides.',
      'Empezar es más sencillo de lo que parece. Con un [diagnóstico gratuito](/contacto) identificamos qué tareas te quitan más tiempo y cuál conviene automatizar primero.',
    ],
  },
  {
    slug: 'web-no-genera-clientes',
    title: '¿Tu web no genera clientes? 6 errores que la están frenando',
    excerpt: 'Tener una web no basta. Estos son los errores más comunes que impiden que tu web convierta visitas en clientes.',
    date: '2026-12-08',
    category: 'Desarrollo Web',
    readTime: '6 min',
    image: '/img-coding.jpg',
    content: [
      'Muchas empresas tienen web, pero pocas la usan para vender. Si la tuya no genera clientes, probablemente cometa alguno de estos errores.',
      '**1.** Sin llamada a la acción clara. **2.** Lenta en el móvil. **3.** Sin prueba social. **4.** Formularios complicados. **5.** Sin posicionamiento en Google. **6.** Mensaje confuso.',
      'La buena noticia: casi todos se corrigen. Una [web bien diseñada](/servicios/desarrollo-web) con un mensaje claro, velocidad y SEO convierte mucho más.',
      '¿No sabes por dónde empezar? Revisamos tu web actual y te decimos qué está frenando la conversión. [Pide un diagnóstico gratuito](/contacto).',
    ],
  },
  {
    slug: 'senales-automatizar-ia',
    title: '5 señales de que tu empresa necesita automatizar con IA',
    excerpt: '¿Pierdes horas en tareas repetitivas? Estas cinco señales indican que es hora de automatizar con inteligencia artificial.',
    date: '2026-11-28',
    category: 'IA & Automatización',
    readTime: '5 min',
    image: '/img-automation.jpg',
    content: [
      'La [automatización con IA](/servicios/ia-automatizacion) no es un lujo: es la forma de liberar a tu equipo de las tareas que no aportan valor.',
      '**1.** Pasas horas copiando datos entre programas. **2.** Respondes las mismas preguntas una y otra vez. **3.** No atiendes llamadas fuera de horario. **4.** Los informes tardan días en prepararse. **5.** Tu equipo está saturado de tareas operativas.',
      'Si te reconoces en dos o más de estas señales, hay tiempo y dinero que puedes recuperar con una automatización bien hecha.',
      'Empieza por lo que más impacto tiene. Con un [diagnóstico gratuito](/contacto) te mostramos exactamente dónde la IA puede ahorrarte tiempo.',
    ],
  },
  {
    slug: 'soporte-informatico-madrid',
    title: 'Soporte informático para empresas en Madrid: qué incluye y cuánto cuesta',
    excerpt: 'Qué cubre un servicio de soporte informático, cuánto cuesta de media y cómo elegir la modalidad que mejor encaja con tu empresa.',
    date: '2026-12-02',
    category: 'Soporte IT',
    readTime: '6 min',
    image: '/img-tech.jpg',
    content: [
      'Contratar un [soporte informático](/soporte) deja de ser una opción cuando los equipos son parte del trabajo diario. La duda no es si lo necesitas, sino qué incluye y cuánto cuesta.',
      'Un servicio completo cubre servidores, NAS, correo, redes y el mantenimiento de los equipos. En Logical Net lo ofrecemos por horas, con bono de horas o con contrato mensual, para que pagues solo por lo que usas.',
      '¿Cuánto cuesta? Depende del tamaño de la empresa y de lo que haya que mantener. Lo importante es tener un precio claro desde el principio, sin gastos ocultos. Te damos un presupuesto cerrado antes de empezar.',
      'Si tu empresa está en la Comunidad de Madrid y no tienes un técnico propio, empieza por un [diagnóstico gratuito](/contacto). Revisamos lo que tienes y te decimos qué conviene cuidar primero.',
    ],
  },
  {
    slug: 'nas-synology-o-nube',
    title: 'NAS Synology o nube: dónde guardar los archivos de tu empresa',
    excerpt: 'Un NAS Synology y un servidor en la nube cumplen funciones distintas. Te ayudamos a decidir cuál encaja con tu forma de trabajar.',
    date: '2026-11-18',
    category: 'Soporte IT',
    readTime: '5 min',
    image: '/img-analytics.jpg',
    content: [
      '¿Guardas los archivos en cada ordenador y nadie sabe cuál es la versión buena? Tanto un [NAS Synology](/soporte/nas-synology) como un [servidor en la nube](/soporte/servidores-nube) ponen orden, pero de formas distintas.',
      'Un NAS es un disco de red en tu oficina: rápido, tuyo y con un coste fijo. La nube te libera del hardware y te permite acceder desde cualquier sitio. Muchas empresas combinan ambos.',
      'La clave está en los permisos y las copias de seguridad. Con una buena configuración, cada persona ve solo lo que le corresponde y los datos quedan protegidos aunque falle un disco.',
      'Si no tienes claro por dónde empezar, nosotros revisamos tu caso y te recomendamos la opción más sencilla. [Pide un presupuesto](/contacto) y lo vemos juntos.',
    ],
  },
  {
    slug: 'elegir-proveedor-soporte-madrid',
    title: 'Cómo elegir un proveedor de soporte informático en Madrid',
    excerpt: 'Qué mirar antes de contratar un proveedor de soporte informático: experiencia, tiempo de respuesta, precios claros y atención cercana.',
    date: '2026-11-05',
    category: 'Soporte IT',
    readTime: '5 min',
    image: '/img-office.jpg',
    content: [
      'Elegir un proveedor de [soporte informático](/soporte) no es solo comparar precios. Es elegir a quién llamarás cuando un servidor se caiga o el correo deje de funcionar.',
      'Fíjate en tres cosas: que tenga experiencia con empresas como la tuya, que responda rápido y que trabaje de forma remota siempre que sea posible, para no parar tu actividad.',
      'Los precios deben ser claros. Desconfía de quien no te da un presupuesto por adelantado o esconde costes. En Logical Net trabajamos por horas, con bono o con contrato mensual, y siempre te explicamos qué cuesta cada cosa.',
      'Si buscas un equipo de confianza en la Comunidad de Madrid, llámanos al 601 475 239 o [pide un diagnóstico gratuito](/contacto). Te contamos cómo podemos ayudarte, sin compromiso.',
    ],
  },
  {
    slug: 'ia-aumenta-ventas-pymes',
    title: 'Cómo la IA puede aumentar las ventas de tu PYME en un 40%',
    excerpt: 'Descubre cómo la inteligencia artificial está transformando la captación de clientes y los procesos comerciales en pequeñas y medianas empresas.',
    date: '2026-07-15',
    category: 'IA & Automatización',
    readTime: '5 min',
    image: '/img-ai-brain.jpg',
    content: [
      'La inteligencia artificial ya no es exclusiva de las grandes corporaciones. Hoy, cualquier PYME puede aprovecharla para automatizar procesos, mejorar la atención al cliente y, sobre todo, vender más.',
      '¿Cómo funciona en la práctica? Un chatbot con IA puede atender a tus clientes 24/7, cualificar leads mientras duermes y enviar un resumen a tu equipo por la mañana. Una automatización de email puede enviar ofertas personalizadas basadas en el comportamiento del usuario.',
      'Los números hablan: las empresas que implementan IA en su proceso comercial ven un aumento medio del 30-40% en conversiones. No se trata de reemplazar personas, sino de que tu equipo se enfoque en lo que realmente importa: cerrar tratos.',
      'En Logical Net, hemos ayudado a decenas de PYMEs a implementar soluciones de IA que generan resultados reales. Desde chatbots inteligentes hasta sistemas completos de automatización comercial.',
    ],
  },
  {
    slug: 'migracion-nube-pymes',
    title: 'Migración a la nube: por qué tu empresa necesita dar el paso',
    excerpt: 'Los servidores físicos están envejeciendo. Migrar a la nube reduce costes, mejora la seguridad y te permite trabajar desde cualquier lugar.',
    date: '2026-06-28',
    category: 'Soporte IT',
    readTime: '4 min',
    image: '/img-datacenter.jpg',
    content: [
      'Muchas PYMEs aún dependen de servidores físicos en la oficina. ¿El problema? Costes de mantenimiento altos, riesgo de fallos y limitaciones de acceso remoto.',
      'La nube no es solo una moda: es una necesidad. Con una migración bien planificada, tu empresa puede reducir costes de infraestructura hasta un 50%, mejorar la seguridad de datos y permitir que tu equipo trabaje desde cualquier lugar.',
      'El proceso no tiene por qué ser disruptivo. En Logical Net, realizamos migraciones escalonadas que minimizan el impacto en tu negocio. Analizamos tu infraestructura actual, diseñamos la migración y ejecutamos sin downtime.',
      '¿El resultado? Un sistema más ágil, seguro y escalable que se adapta al crecimiento de tu empresa.',
    ],
  },
  {
    slug: 'automatizar-procesos-repetitivos',
    title: '5 procesos repetitivos que puedes automatizar hoy mismo',
    excerpt: 'Elimina tareas manuales que consumen tiempo y recursos. Estos 5 procesos se pueden automatizar de forma sencilla y con retorno rápido.',
    date: '2026-06-10',
    category: 'IA & Automatización',
    readTime: '6 min',
    image: '/img-automation.jpg',
    content: [
      '¿Tu equipo pasa horas en tareas que no aportan valor? Seguro que hay al menos 5 procesos que se pueden automatizar de inmediato.',
      '1. **Gestión de leads**: Un CRM automatizado puede calificar y asignar leads automáticamente. 2. **Email marketing**: Secuencias personalizadas que se disparan según el comportamiento del usuario. 3. **Facturación**: Generación automática de facturas y recordatorios de pago.',
      '4. **Atención al cliente**: Chatbots con IA que resuelven el 70% de las consultas sin intervención humana. 5. **Informes**: Dashboards que se actualizan en tiempo real sin que nadie tenga que crearlos manualmente.',
      'La automatización no elimina puestos de trabajo: libera a tu equipo para que se enfoque en tareas estratégicas que realmente hacen crecer el negocio.',
    ],
  },
  {
    slug: 'ciberseguridad-pymes',
    title: 'Ciberseguridad para PYMEs: 5 amenazas que debes conocer',
    excerpt: 'Las PYMEs son el blanco principal de ciberataques. Conoce las amenazas más comunes y cómo proteger tu empresa.',
    date: '2026-05-22',
    category: 'Soporte IT',
    readTime: '5 min',
    image: '/img-cybersecurity.jpg',
    content: [
      'El 43% de los ciberataques van dirigidos a PYMEs. Si crees que tu empresa es demasiado pequeña para ser objetivo, estás equivocado.',
      'Las 5 amenazas más comunes: phishing (emails falsos), ransomware (secuestro de datos), contraseñas débiles, falta de copias de seguridad y dispositivos sin actualizar.',
      'La buena noticia es que con medidas básicas puedes reducir el riesgo enormemente: autenticación en dos pasos, copias de seguridad automáticas, formación de empleados y un plan de respuesta a incidentes.',
      'En Logical Net, ofrecemos auditorías de ciberseguridad y planes de protección adaptados a PYMEs. No esperes a que sea demasiado tarde.',
    ],
  },
  {
    slug: 'desarrollo-web-rapido',
    title: 'Tu web en 2 semanas: desarrollo ágil para empresas',
    excerpt: '¿Necesitas una web profesional rápido? Metodologías ágiles que reducen tiempos sin sacrificar calidad.',
    date: '2026-05-05',
    category: 'Desarrollo Web',
    readTime: '4 min',
    image: '/img-coding.jpg',
    content: [
      'Una web profesional no tiene por qué tardar meses. Con la metodología ágil, puedes tener tu nueva web funcionando en 2 semanas.',
      'El secreto está en dividir el proyecto en sprints de 1-2 semanas. Cada sprint entrega algo funcional: primero el diseño, luego el contenido, después las funcionalidades clave.',
      '¿Qué incluye un desarrollo ágil? Diseño responsive, optimización SEO, formularios de contacto funcionales, integración con analytics y velocidad de carga optimizada.',
      'En Logical Net, hemos desarrollado webs para todo tipo de empresas usando esta metodología. Resultado: web online antes, empezando a generar leads desde el primer día.',
    ],
  },
];
