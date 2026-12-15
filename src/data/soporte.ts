export type ServicioSoporte = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  includes: string[];
  who: string;
  problemas: string[];
  faqs: { q: string; a: string }[];
};

// One entry per IT support service. Each one has its own page at /soporte/<slug>.
export const serviciosSoporte: ServicioSoporte[] = [
  {
    slug: 'servidores-nube',
    title: 'Servidores en la nube',
    metaTitle: 'Servidores en la nube para empresas en Madrid | Logical Net',
    metaDescription: 'Migración, puesta en marcha y gestión de servidores en la nube para empresas de la Comunidad de Madrid. Por horas, con bono de horas o contrato mensual.',
    description: 'Puesta en marcha, migración y gestión de servidores en la nube para que tu empresa no dependa de una máquina física.',
    includes: [
      'Migración de tus servidores actuales a la nube',
      'Puesta en marcha y configuración de nuevos servidores',
      'Gestión y supervisión para que todo siga funcionando',
      'Acceso a tus sistemas desde la oficina o desde fuera',
    ],
    who: 'Empresas de la Comunidad de Madrid que quieren dejar de depender de un servidor en la oficina, o que ya trabajan en la nube y necesitan alguien que lo mantenga.',
    problemas: [
      'Dependes de un servidor que está en la oficina y temes que falle',
      'Tu equipo no puede acceder a los datos desde fuera de la oficina',
      'Quieres dejar de pagar por un servidor físico que ya se queda corto',
    ],
    faqs: [
      { q: '¿Tengo que cambiarlo todo de golpe?', a: 'No. Revisamos lo que tienes y te proponemos migrarlo paso a paso, para que tu empresa no se quede sin servicio durante el proceso.' },
      { q: '¿Podéis encargaros de un servidor que ya tenemos en la nube?', a: 'Sí. Revisamos en qué estado está y nos encargamos de su mantenimiento a partir de ahí.' },
      { q: '¿Y si prefiero seguir con un servidor físico?', a: 'También lo mantenemos. Te explicamos las diferencias entre un servidor en la nube y uno físico, y tú decides qué te conviene más.' },
    ],
  },
  {
    slug: 'servidores-fisicos',
    title: 'Servidores físicos',
    metaTitle: 'Instalación y mantenimiento de servidores en Madrid | Logical Net',
    metaDescription: 'Instalación, mantenimiento y reparación de servidores físicos en oficinas de la Comunidad de Madrid, en centro y extrarradio. Atención remota y a domicilio.',
    description: 'Instalación, mantenimiento y reparación de servidores en tu propia oficina.',
    includes: [
      'Instalación de servidores en tu oficina',
      'Mantenimiento para alargar la vida del equipo',
      'Reparación cuando un servidor falla',
      'Actualizaciones y revisión periódica',
    ],
    who: 'Empresas que prefieren tener el servidor en sus propias instalaciones.',
    problemas: [
      'El servidor de la oficina se reinicia o falla sin avisar',
      'Nadie mantiene el servidor y los equipos se quedan desactualizados',
      'Necesitas un servidor en tus instalaciones, pero no sabes por dónde empezar',
    ],
    faqs: [
      { q: '¿Vais a nuestra oficina?', a: 'Sí. Trabajamos en toda la Comunidad de Madrid, en el centro y en el extrarradio. Cuando el trabajo no exige estar delante del equipo, lo resolvemos de forma remota.' },
      { q: '¿Qué pasa si el servidor se avería?', a: 'Lo revisamos, te explicamos qué tiene y qué cuesta arreglarlo, y lo dejamos funcionando lo antes posible.' },
      { q: '¿Cuánto se tarda en instalar un servidor?', a: 'Depende de tu empresa, pero normalmente lo dejamos funcionando en unos días, con todo configurado y probado.' },
    ],
  },
  {
    slug: 'nas-synology',
    title: 'NAS y Synology',
    metaTitle: 'Instalación y mantenimiento de NAS Synology en Madrid | Logical Net',
    metaDescription: 'Instalación y mantenimiento de discos de red Synology para empresas de la Comunidad de Madrid: carpetas compartidas, permisos y acceso remoto a tus archivos.',
    description: 'Configuración y mantenimiento de discos de red Synology: permisos y almacenamiento centralizado para tu equipo.',
    includes: [
      'Instalación y configuración de discos de red Synology',
      'Carpetas compartidas y permisos por persona o departamento',
      'Acceso a los archivos desde la oficina y desde fuera',
      'Mantenimiento para que el almacenamiento no falle',
    ],
    who: 'Empresas que quieren guardar sus archivos en un sitio propio, en lugar de depender de cada ordenador.',
    problemas: [
      'Cada empleado guarda los archivos en su propio ordenador',
      'No sabes quién puede ver o editar cada carpeta',
      'No puedes acceder a los archivos de la empresa desde casa',
    ],
    faqs: [
      { q: 'Ya tenemos un NAS, ¿podéis revisarlo?', a: 'Sí. Revisamos su configuración y su estado, y te proponemos qué conviene ajustar.' },
      { q: '¿Podemos abrir los archivos desde casa?', a: 'Sí. Configuramos el acceso desde fuera para que cada persona entre solo en lo que le corresponde.' },
      { q: '¿Podemos ampliarlo cuando crezca el equipo?', a: 'Sí. Preparamos el NAS para que puedas añadir más discos y usuarios sin empezar de cero.' },
    ],
  },
  {
    slug: 'correo-nube',
    title: 'Correo en la nube',
    metaTitle: 'Correo corporativo en la nube para empresas | Logical Net',
    metaDescription: 'Correo corporativo con el nombre de tu empresa, configurado en ordenadores y móviles y con migración de los mensajes antiguos. Servicio para empresas de Madrid.',
    description: 'Correo corporativo con tu dominio, compartido entre ordenadores y móviles, sin perder los mensajes antiguos.',
    includes: [
      'Correo corporativo con el nombre de tu empresa',
      'Configuración en ordenadores y móviles',
      'Migración de los mensajes antiguos',
      'Altas, bajas y cambios de cuentas de empleado',
    ],
    who: 'Empresas que todavía usan cuentas de correo personales o que quieren un correo profesional y ordenado.',
    problemas: [
      'Usas cuentas de correo personales para el trabajo',
      'Tus mensajes están repartidos en varios dispositivos',
      'Alguien se va de la empresa y su correo se queda sin gestionar',
    ],
    faqs: [
      { q: '¿Perdemos los correos antiguos?', a: 'No. Migramos los mensajes que ya tienes para que conserves todo el historial.' },
      { q: '¿Funciona en el móvil?', a: 'Sí. Lo configuramos en los ordenadores y en los móviles de tu equipo.' },
      { q: '¿Qué pasa con el correo cuando un empleado se va?', a: 'Lo gestionamos por ti: redirigimos o archivamos su cuenta para que no pierdas ningún mensaje.' },
    ],
  },
  {
    slug: 'redes-wifi-empresa',
    title: 'Redes e infraestructura IT',
    metaTitle: 'Redes y WiFi para empresas en Madrid | Logical Net',
    metaDescription: 'Revisión e instalación de redes y WiFi de empresa en la Comunidad de Madrid: router, conexiones, cobertura y ordenación de equipos de red.',
    description: 'Revisión y ordenación de tu red, conexiones y equipos para que todo funcione junto y sin cortes.',
    includes: [
      'Revisión de tu red, router y conexiones',
      'WiFi que llegue a toda la oficina',
      'Ordenación de cables y equipos de red',
      'Detección de cortes y fallos de conexión',
    ],
    who: 'Empresas con cortes de conexión, zonas sin cobertura o un cuadro de red desordenado.',
    problemas: [
      'El WiFi no llega a toda la oficina o se cae a menudo',
      'El cuadro de red está desordenado y no sabes qué cable va a dónde',
      'Hay cortes de conexión que frenan el trabajo del equipo',
    ],
    faqs: [
      { q: '¿Hay que tirar cables nuevos?', a: 'No siempre. Primero revisamos lo que hay y te proponemos la solución más sencilla.' },
      { q: '¿Podéis llevar el WiFi a más plantas u oficinas?', a: 'Sí. Preparamos la red para que llegue donde la necesitas.' },
      { q: '¿Hacéis también el mantenimiento de la red?', a: 'Sí. Revisamos la red de forma periódica para evitar cortes y que todo siga funcionando.' },
    ],
  },
  {
    slug: 'mantenimiento-informatico',
    title: 'Mantenimiento y averías',
    metaTitle: 'Mantenimiento informático para empresas en Madrid | Logical Net',
    metaDescription: 'Mantenimiento informático y resolución de averías para empresas de la Comunidad de Madrid. Por horas, con bono de horas o con contrato mensual.',
    description: 'Revisión periódica para evitar problemas y resolución rápida cuando algo falla.',
    includes: [
      'Revisión periódica de equipos y sistemas',
      'Resolución de averías',
      'Actualizaciones y pequeñas mejoras',
      'Un teléfono al que llamar cuando algo falla',
    ],
    who: 'Empresas que no tienen personal informático propio y necesitan a alguien que se ocupe de ello.',
    problemas: [
      'No tienes a quién llamar cuando un equipo falla',
      'Los ordenadores van lentos y nadie los mantiene',
      'Pierdes tiempo resolviendo problemas técnicos en lugar de trabajar',
    ],
    faqs: [
      { q: '¿Cómo se contrata?', a: 'De tres formas: por horas, con un bono de horas o con un contrato mensual. Para empezar te recomendamos el bono de horas.' },
      { q: '¿Qué hacemos si algo falla?', a: 'Nos llamas o nos escribes, revisamos la incidencia y te decimos qué pasa y cómo lo vamos a resolver.' },
      { q: '¿Qué diferencia hay entre bono de horas y contrato mensual?', a: 'El bono es un paquete de horas para usar cuando las necesites; el contrato es una cuota fija con atención continuada. Te ayudamos a elegir.' },
    ],
  },
];

export const formasDeContratacion = [
  { title: 'Por horas', text: 'Pagas solo las horas que necesitas. Pensado para trabajos o averías puntuales.', destacada: false },
  { title: 'Bono de horas', text: 'Un paquete de horas que usas cuando las necesitas. Es la forma más sencilla de empezar a trabajar con nosotros.', destacada: true },
  { title: 'Contrato mensual', text: 'Una cuota fija al mes para que cuidemos de tus sistemas de forma continuada.', destacada: false },
];
