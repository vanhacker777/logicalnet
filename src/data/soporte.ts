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
    title: 'Todo en la nube, sin preocupaciones',
    metaTitle: 'Servicios en la nube para pequeños negocios | Logical Net',
    metaDescription: 'Ponemos tus programas, archivos y copias de seguridad en la nube para que puedas trabajar desde cualquier sitio y no dependas de un ordenador del local.',
    description: 'Llevamos tus programas, archivos y copias de seguridad a la nube para que puedas trabajar desde el local o desde casa, sin depender de un ordenador que se puede estropear.',
    includes: [
      'Paso de tus programas y archivos a la nube',
      'Acceso desde el local, desde casa o desde el móvil',
      'Copias de seguridad automáticas',
      'Revisión periódica para que todo funcione',
      'Atención cuando algo no va bien',
    ],
    who: 'Negocios y oficinas que dependen de un ordenador o servidor en el local, o que ya trabajan en la nube y necesitan a alguien que lo mantenga y lo revise.',
    problemas: [
      'Dependes de un ordenador del local y temes que se estropee',
      'No puedes acceder a tus archivos cuando no estás en el negocio',
      'No tienes copias de seguridad o no sabes si funcionan',
    ],
    faqs: [
      { q: '¿Tengo que cambiar todo de golpe?', a: 'No. Revisamos lo que tienes y lo pasamos paso a paso, para que puedas seguir trabajando sin cortes.' },
      { q: '¿Podéis encargaros de lo que ya tengo en la nube?', a: 'Sí. Lo revisamos, ordenamos y nos ocupamos de su mantenimiento a partir de ahí.' },
      { q: '¿Y si prefiero seguir con mis equipos del local?', a: 'También los cuidamos. Te explicamos las diferencias y decides qué te conviene más.' },
    ],
  },
  {
    slug: 'servidores-fisicos',
    title: 'Equipos y servidores del local',
    metaTitle: 'Instalación y mantenimiento de equipos y servidores en Madrid | Logical Net',
    metaDescription: 'Instalación, mantenimiento y reparación de servidores y equipos informáticos en negocios de la Comunidad de Madrid. Atención remota y presencial.',
    description: 'Instalamos, mantenemos y reparamos los equipos y servidores de tu negocio para que no te dejen tirado en pleno servicio.',
    includes: [
      'Instalación de equipos y servidores en tu negocio',
      'Mantenimiento para que duren más y vayan bien',
      'Reparación cuando algo falla',
      'Revisión y puesta al día de los programas',
      'Atención remota y presencial',
    ],
    who: 'Negocios que tienen ordenadores, impresoras o un servidor en el local y necesitan que alguien se ocupe de que funcionen.',
    problemas: [
      'Los ordenadores o el servidor fallan o se reinician sin avisar',
      'Los equipos van lentos y nadie los mantiene',
      'No sabes a quién llamar cuando algo deja de funcionar',
    ],
    faqs: [
      { q: '¿Vais a mi negocio?', a: 'Sí. Trabajamos en toda la Comunidad de Madrid, en el centro y en el extrarradio. Cuando el problema se puede resolver a distancia, lo hacemos por remoto para no parar tu actividad.' },
      { q: '¿Qué pasa si se avería un equipo?', a: 'Lo revisamos, te explicamos qué tiene y cuánto cuesta arreglarlo, y lo dejamos funcionando lo antes posible.' },
      { q: '¿Cuánto se tarda en instalar un equipo nuevo?', a: 'Normalmente lo dejamos funcionando en el mismo día o en pocos días, con todo configurado y probado.' },
    ],
  },
  {
    slug: 'nas-synology',
    title: 'Archivos compartidos y a salvo',
    metaTitle: 'Archivos compartidos y copias de seguridad para tu negocio | Logical Net',
    metaDescription: 'Configuramos tus archivos compartidos para que tu equipo trabaje con la versión correcta, con permisos, acceso desde fuera y copias de seguridad.',
    description: 'Tus archivos ordenados y compartidos para que tu equipo trabaje siempre con la versión buena, sin perder nada y pudiendo acceder desde fuera.',
    includes: [
      'Configuración de archivos compartidos en tu negocio',
      'Permisos para que cada persona vea lo que le toca',
      'Acceso desde el local y desde casa',
      'Copias de seguridad de lo importante',
      'Mantenimiento para que no falle',
    ],
    who: 'Negocios donde cada persona guarda los archivos en su ordenador y nadie sabe cuál es la versión buena, o que necesitan acceder a sus archivos desde fuera.',
    problemas: [
      'Cada empleado guarda los archivos en su propio ordenador',
      'No sabes quién puede ver o editar cada carpeta',
      'No puedes acceder a los archivos cuando no estás en el local',
    ],
    faqs: [
      { q: 'Ya tenemos un sistema de archivos, ¿podéis revisarlo?', a: 'Sí. Revisamos cómo está configurado y te proponemos qué conviene ordenar o mejorar.' },
      { q: '¿Podemos abrir los archivos desde casa?', a: 'Sí. Configuramos el acceso desde fuera para que cada persona entre solo en lo que le corresponde.' },
      { q: '¿Qué pasa si se estropea un disco?', a: 'Si está bien configurado y con copias, no pierdes los archivos. Lo revisamos y lo dejamos funcionando de nuevo.' },
    ],
  },
  {
    slug: 'correo-nube',
    title: 'Correo profesional con tu nombre',
    metaTitle: 'Correo profesional con tu dominio para tu negocio | Logical Net',
    metaDescription: 'Correo con el nombre de tu negocio, configurado en ordenadores y móviles, sin perder los mensajes antiguos y con gestión sencilla de cuentas.',
    description: 'Un correo profesional con el nombre de tu negocio, que funciona en el ordenador y en el móvil, sin perder los mensajes que ya tienes y sin complicaciones.',
    includes: [
      'Correo con el nombre de tu negocio',
      'Configuración en ordenadores y móviles',
      'Paso de los mensajes antiguos',
      'Altas, bajas y cambios cuando entra o sale alguien',
      'Ayuda cuando algo no funciona',
    ],
    who: 'Negocios que usan cuentas de correo personales o que quieren un correo profesional que dé confianza a sus clientes.',
    problemas: [
      'Usas una cuenta personal para el trabajo y no da buena imagen',
      'Los mensajes están repartidos en varios ordenadores y móviles',
      'Cuando alguien deja el negocio, su correo queda sin gestionar',
    ],
    faqs: [
      { q: '¿Pierdo los correos que ya tengo?', a: 'No. Pasamos los mensajes que ya tienes para que conserves todo el historial.' },
      { q: '¿Funciona en el móvil?', a: 'Sí. Lo configuramos en los ordenadores y en los móviles de tu equipo.' },
      { q: '¿Qué pasa cuando un empleado se va?', a: 'Gestionamos su cuenta para que no pierdas ningún mensaje importante.' },
    ],
  },
  {
    slug: 'redes-wifi-empresa',
    title: 'WiFi que llega a todas partes',
    metaTitle: 'WiFi y redes para negocios en Madrid | Logical Net',
    metaDescription: 'Instalación y mejora de WiFi y redes para negocios: cobertura en todo el local, conexión estable para cobrar, atender y trabajar sin cortes.',
    description: 'Tu WiFi y tus conexiones funcionando bien en todo el local: sin zonas sin cobertura, sin cortes y sin que se caiga la conexión en plena hora punta.',
    includes: [
      'Revisión y mejora de tu WiFi y tu router',
      'Cobertura en todo el local, también en la trastienda',
      'Red separada para clientes si la necesitas',
      'Ordenación de cables y equipos',
      'Solución de cortes y conexiones lentas',
    ],
    who: 'Negocios con cortes de conexión, zonas del local sin cobertura o un WiFi que se cae cuando más gente lo usa.',
    problemas: [
      'El WiFi no llega a toda la tienda o restaurante',
      'La conexión se cae o va lenta cuando hay clientes',
      'Los cables y equipos de la red están desordenados',
    ],
    faqs: [
      { q: '¿Hay que tirar cables nuevos?', a: 'No siempre. Primero revisamos lo que tienes y te proponemos la solución más sencilla.' },
      { q: '¿Podéis dar WiFi para clientes?', a: 'Sí. Podemos poner una red separada para tus clientes, independiente de los equipos donde trabajas y cobras.' },
      { q: '¿Hacéis también el mantenimiento de la red?', a: 'Sí. La revisamos de vez en cuando para evitar cortes y que todo siga funcionando.' },
    ],
  },
  {
    slug: 'mantenimiento-informatico',
    title: 'Mantenimiento y averías',
    metaTitle: 'Mantenimiento informático y averías para negocios en Madrid | Logical Net',
    metaDescription: 'Mantenimiento informático y solución de averías para negocios de la Comunidad de Madrid: por horas, con bono de horas o con cuota mensual.',
    description: 'Nos ocupamos de que tus equipos y programas funcionen bien cada día y te resolvemos las averías rápido, para que no tengas que preocuparte por la informática.',
    includes: [
      'Revisión periódica de equipos y programas',
      'Solución de averías',
      'Actualizaciones y pequeñas mejoras',
      'Un teléfono al que llamar cuando algo falla',
      'Atención remota siempre que sea posible',
    ],
    who: 'Negocios que no tienen informático propio y necesitan a alguien de confianza que cuide sus equipos y les ayude cuando algo falla.',
    problemas: [
      'No tienes a quién llamar cuando un equipo falla',
      'Los ordenadores van lentos y nadie los mantiene',
      'Pierdes tiempo en problemas técnicos en lugar de atender tu negocio',
    ],
    faqs: [
      { q: '¿Cómo se contrata?', a: 'De tres formas: por horas, con un bono de horas o con una cuota mensual. Para empezar te recomendamos el bono de horas.' },
      { q: '¿Qué hago si algo falla?', a: 'Nos llamas o nos escribes, revisamos el problema y te decimos qué pasa y cómo lo vamos a resolver.' },
      { q: '¿Qué diferencia hay entre el bono y la cuota mensual?', a: 'El bono es un paquete de horas para usar cuando las necesites. La cuota mensual es un importe fijo por tener el mantenimiento y la atención continua. Te ayudamos a elegir.' },
    ],
  },
];

export const formasDeContratacion = [
  { title: 'Por horas', text: 'Pagas solo las horas que necesitas. Pensado para trabajos o averías puntuales.', destacada: false },
  { title: 'Bono de horas', text: 'Un paquete de horas que usas cuando las necesitas. Es la forma más sencilla de empezar a trabajar con nosotros.', destacada: true },
  { title: 'Cuota mensual', text: 'Un importe fijo al mes para que cuidemos de tus equipos de forma continuada.', destacada: false },
];
