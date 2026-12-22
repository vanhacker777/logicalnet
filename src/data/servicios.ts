export type AreaServicio = {
  title: string;
  description: string;
  items: string[];
};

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
  // Optional in-depth blocks, used by pages that need more detail (marketing).
  areasTitle?: string;
  areasIntro?: string;
  areas?: AreaServicio[];
  process?: { title: string; description: string }[];
  kpis?: { title: string; description: string }[];
};

// One entry per general service. Each one has its own page at /servicios/<slug>.
export const serviciosGenerales: ServicioGeneral[] = [
  {
    slug: 'ia-automatizacion',
    title: 'Ahorra tiempo: automatizamos lo repetitivo',
    metaTitle: 'Automatizaciones para ahorrar tiempo en tu negocio | Logical Net',
    metaDescription: 'Automatizamos las tareas repetitivas de hostelería, farmacias, tiendas y pequeñas empresas: respuestas frecuentes, reservas, avisos, pedidos e informes. Sin cambiar tus programas y sin tecnicismos.',
    description: 'Deja de hacer siempre lo mismo. Automatizamos las tareas que te roban horas (responder lo de siempre, apuntar reservas, pasar datos de un sitio a otro, preparar informes) para que tú te centres en tus clientes.',
    icon: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z',
    includes: [
      'Revisión de qué tareas te quitan más tiempo',
      'Respuestas automáticas a las preguntas de siempre',
      'Reservas, citas y avisos que se apuntan solos',
      'Recordatorios y confirmaciones por WhatsApp o email',
      'Paso de datos entre tus programas sin copiar y pegar',
      'Resúmenes diarios para saber cómo va tu negocio',
    ],
    who: 'Hostelería, farmacias, tiendas, talleres, clínicas y pequeñas empresas que repiten cada día las mismas tareas y quieren ganar tiempo sin contratar más personal ni cambiar los programas que ya usan.',
    faqs: [
      { q: '¿Tengo que cambiar mis programas?', a: 'No. Trabajamos con lo que ya usas (tu agenda, tu correo, tu hoja de cálculo, tu WhatsApp). Lo que hacemos es conectar las cosas para que no tengas que copiar datos a mano.' },
      { q: '¿Esto es muy complicado para mí?', a: 'No. Nosotros nos encargamos de toda la parte técnica y te lo explicamos en lenguaje claro. Tú nos cuentas cómo trabajas y qué te gustaría dejar de hacer.' },
      { q: '¿Va a sustituir a mi equipo?', a: 'No. Lo que hacemos es que la máquina se encargue de lo repetitivo para que tu equipo dedique el tiempo a atender bien a los clientes y vender más.' },
      { q: '¿Cuánto se tarda en notar el cambio?', a: 'Las mejoras sencillas pueden estar funcionando en pocos días. Empezamos por lo que más tiempo te quita y ampliamos poco a poco, cuando ves los resultados.' },
      { q: '¿Cómo sé que funciona?', a: 'Antes de empezar apuntamos cuánto tiempo te lleva cada tarea y lo comparamos después. Te mostramos con números claros cuánto has ganado.' },
    ],
    areasTitle: 'Qué puedes automatizar en tu negocio',
    areasIntro: 'No hace falta automatizarlo todo. Empezamos por lo que más tiempo te quita y vamos ampliando cuando ves resultados.',
    areas: [
      {
        title: 'Respuestas de siempre',
        description: 'Que las dudas repetidas se respondan solas por WhatsApp, email o tu web, al instante y a cualquier hora.',
        items: [
          'Horarios, ubicación y cómo llegar',
          'Disponibilidad, precios y formas de pago',
          'Preguntas frecuentes de tu sector',
        ],
      },
      {
        title: 'Reservas y citas',
        description: 'Cada reserva o cita queda apuntada y el cliente recibe su confirmación sin que tengas que estar pendiente.',
        items: [
          'Reservas de mesa apuntadas en tu agenda',
          'Citas con recordatorio automático',
          'Avisos cuando alguien cancela o cambia',
        ],
      },
      {
        title: 'Avisos y recordatorios',
        description: 'Te ayudamos a que no se olvide nada: ni una reserva, ni un pedido, ni un cliente que dejó de venir.',
        items: [
          'Confirmación y recordatorio de citas',
          'Aviso de pedido listo para recoger',
          'Mensaje de bienvenida o de seguimiento',
        ],
      },
      {
        title: 'Pedidos y documentos',
        description: 'Los pedidos, albaranes y facturas dejan de pasarse a mano de un sitio a otro.',
        items: [
          'Lectura de pedidos por WhatsApp o email',
          'Datos que pasan solos a tu programa',
          'Facturas y albaranes ordenados',
        ],
      },
      {
        title: 'Informes sencillos',
        description: 'Cada mañana sabes cómo fue el día anterior sin tener que preparar nada.',
        items: [
          'Reservas, ventas o pedidos del día',
          'Clientes nuevos y habituales',
          'Avisos cuando algo se sale de lo normal',
        ],
      },
    ],
    kpis: [
      { title: 'Tiempo que recuperas', description: 'Las horas que dejas de dedicar cada semana a tareas repetitivas.' },
      { title: 'Respuestas al instante', description: 'Lo que tardan tus clientes en recibir respuesta, a cualquier hora.' },
      { title: 'Olvidos que desaparecen', description: 'Reservas, citas o avisos que antes se quedaban sin atender.' },
      { title: 'Clientes mejor atendidos', description: 'La sensación de que siempre hay alguien pendiente de su consulta.' },
    ],
    process: [
      { title: 'Vemos tu día a día', description: 'Hablamos contigo y detectamos las tareas que más tiempo te quitan.' },
      { title: 'Elegimos lo primero', description: 'Te proponemos empezar por lo que más alivio te va a dar, con plazos y precio claros.' },
      { title: 'Lo preparamos y probamos', description: 'Montamos la automatización y la probamos con casos reales de tu negocio.' },
      { title: 'Lo ponemos en marcha', description: 'Empieza a funcionar y te explicamos cómo revisarlo de forma sencilla.' },
      { title: 'Lo mejoramos contigo', description: 'Con el uso, ajustamos y añadimos nuevas tareas según lo que necesites.' },
    ],
  },
  {
    slug: 'llamadas-ia',
    title: 'Llamadas atendidas siempre',
    metaTitle: 'Atención telefónica 24/7 para tu negocio | Logical Net',
    metaDescription: 'Contestamos tus llamadas al momento, también cuando estás ocupado o cerrado. Reservas, citas, dudas frecuentes y avisos para hostelería, farmacias, tiendas y pequeñas empresas.',
    description: 'Un recepcionista que nunca deja el teléfono sin contestar. Atiende cada llamada con naturalidad, responde lo de siempre, toma reservas o citas y te avisa de lo importante.',
    icon: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z',
    includes: [
      'Atención de llamadas 24 horas, también fuera de horario',
      'Respuestas naturales a las preguntas más frecuentes',
      'Toma de reservas y citas directamente en tu agenda',
      'Aviso a tu equipo cuando una llamada es importante',
      'Resumen de cada llamada para que sepas qué se habló',
      'Funciona con tu número de siempre',
    ],
    who: 'Restaurantes, bares, farmacias, tiendas, clínicas, talleres y cualquier negocio que pierde clientes porque no llega al teléfono mientras atiende a otras personas.',
    faqs: [
      { q: '¿Suena como una máquina?', a: 'No. Responde con voz natural y entiende lo que le dicen. Si hace falta, pasa la llamada a una persona sin que se note.' },
      { q: '¿Puede tomar reservas o citas?', a: 'Sí. Consulta tus huecos disponibles, propone opciones, confirma la reserva o cita y la deja apuntada en tu agenda.' },
      { q: '¿Tengo que cambiar de número?', a: 'No. Tus clientes siguen llamando al mismo número de siempre. Nosotros lo configuramos para que las llamadas se atiendan así.' },
      { q: '¿Y si la llamada es importante?', a: 'Lo detecta y te avisa al momento, con un resumen de quién llama y qué necesita, para que lo retomes rápido.' },
      { q: '¿Puedo escuchar o leer lo que se habló?', a: 'Sí. Cada llamada queda escrita con un resumen y lo que hay que hacer después, para que no se te escape nada.' },
    ],
    areasTitle: 'Qué hace por tu negocio',
    areasIntro: 'Pensado para que ningún cliente se quede sin respuesta y tu equipo pueda centrarse en quien tiene delante.',
    areas: [
      {
        title: 'Contesta cuando no puedes',
        description: 'En plena hora punta, en la cocina, con un cliente en el mostrador o cuando el local está cerrado.',
        items: [
          'Saludo con el nombre de tu negocio',
          'Sin llamadas perdidas ni buzón lleno',
          'Disponible también fines de semana y festivos',
        ],
      },
      {
        title: 'Responde las dudas de siempre',
        description: 'Horarios, dirección, cómo llegar, precios, disponibilidad o si tenéis lo que buscan.',
        items: [
          'Respuestas claras y con tu tono',
          'Información de tu negocio siempre actualizada',
          'Si no lo sabe, lo pasa a una persona',
        ],
      },
      {
        title: 'Toma reservas y citas',
        description: 'Apunta la reserva o cita sin que tengas que interrumpir lo que estás haciendo.',
        items: [
          'Consulta de huecos disponibles',
          'Confirmación al cliente',
          'Registro en tu agenda o calendario',
        ],
      },
      {
        title: 'Te avisa de lo importante',
        description: 'Los encargos, incidencias o clientes que necesitan atención especial te llegan al momento.',
        items: [
          'Aviso por WhatsApp o email a la persona adecuada',
          'Resumen de quién llama y qué necesita',
          'Prioridad para llamadas urgentes',
        ],
      },
      {
        title: 'Guarda un resumen de cada llamada',
        description: 'Puedes ver qué se ha hablado y qué queda pendiente sin tener que acordarte de nada.',
        items: [
          'Transcripción y resumen de la llamada',
          'Datos del cliente apuntados',
          'Tareas pendientes marcadas',
        ],
      },
    ],
    kpis: [
      { title: 'Llamadas atendidas', description: 'Cuántas llamadas se contestan y cuántas pasan a tu equipo.' },
      { title: 'Llamadas perdidas', description: 'Las que antes se quedaban sin respuesta y ahora se atienden al momento.' },
      { title: 'Reservas y citas', description: 'Reservas y clientes interesados que entran por teléfono.' },
      { title: 'Tiempo de respuesta', description: 'De esperar en cola a que te contesten en segundos, a cualquier hora.' },
    ],
    process: [
      { title: 'Vemos tus llamadas', description: 'Nos cuentas cuántas llamadas recibes, de qué y en qué horarios se te escapan clientes.' },
      { title: 'Preparamos las respuestas', description: 'Definimos saludos, respuestas habituales, reservas y avisos contigo.' },
      { title: 'Probamos con casos reales', description: 'Llamamos y probamos cómo responde hasta que suene natural y correcto.' },
      { title: 'Activamos la atención', description: 'Empieza a contestar con tu número de siempre y te avisamos de cada detalle.' },
      { title: 'Mejoramos con el uso', description: 'Revisamos llamadas reales y ajustamos respuestas para que atienda cada vez mejor.' },
    ],
  },
  {
    slug: 'whatsapp-ia',
    title: 'WhatsApp que atiende y toma reservas',
    metaTitle: 'WhatsApp atendido 24/7 para tu negocio | Logical Net',
    metaDescription: 'Un WhatsApp que responde al instante, resuelve dudas frecuentes, pasa precios o catálogo y toma reservas, citas o pedidos. Para hostelería, farmacias, tiendas y pequeñas empresas.',
    description: 'Tus clientes te escriben por WhatsApp y quieren respuesta ya. Configuramos tu WhatsApp para que conteste al momento, resuelva lo de siempre y tome reservas, citas o pedidos sin que tengas que estar pendiente del móvil.',
    icon: 'M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z',
    includes: [
      'Respuesta al instante, también fuera de horario',
      'Respuestas a las preguntas más frecuentes',
      'Envío de carta, catálogo o precios cuando lo piden',
      'Toma de reservas, citas y pedidos',
      'Aviso a una persona cuando el cliente lo necesita',
      'Resumen diario de lo que ha pasado en el chat',
    ],
    who: 'Restaurantes, bares, farmacias, tiendas, clínicas, peluquerías y pequeños negocios que reciben mensajes por WhatsApp a todas horas y no siempre pueden contestar a tiempo.',
    faqs: [
      { q: '¿Es mi número de WhatsApp de siempre?', a: 'Sí. Lo preparamos con tu número actual para que tus clientes sigan escribiendo donde siempre.' },
      { q: '¿Puede enviar la carta, el catálogo o los precios?', a: 'Sí. Podemos cargar tu carta, catálogo o lista de precios para que los envíe cuando se lo pidan.' },
      { q: '¿Puede tomar reservas o pedidos?', a: 'Sí. Toma los datos necesarios, confirma la reserva o pedido y te lo deja apuntado para que lo tengas listo.' },
      { q: '¿Y si el cliente quiere hablar con una persona?', a: 'Lo pasa a tu equipo al momento y te avisa, con el resumen de lo hablado para que retomes la conversación rápido.' },
      { q: '¿Puedo ver las conversaciones?', a: 'Sí. Puedes revisar lo que se ha hablado y cómo responde, y nosotros lo ajustamos contigo para que cada vez lo haga mejor.' },
    ],
    areasTitle: 'Qué hace tu WhatsApp',
    areasIntro: 'Un ayudante que atiende a tus clientes con tu tono y te quita de encima las conversaciones repetidas.',
    areas: [
      {
        title: 'Respuesta al instante',
        description: 'El cliente recibe contestación en segundos, a cualquier hora del día.',
        items: [
          'Atención 24 horas, también cuando estás cerrado',
          'Sin mensajes sin leer acumulados',
          'Respuestas con el tono de tu negocio',
        ],
      },
      {
        title: 'Dudas frecuentes',
        description: 'Horarios, ubicación, aparcamiento, formas de pago o si tenéis lo que buscan.',
        items: [
          'Respuestas claras y cortas',
          'Información siempre actualizada',
          'Si no lo sabe, avisa a tu equipo',
        ],
      },
      {
        title: 'Carta, catálogo o precios',
        description: 'Cuando alguien pregunta, recibe la información sin que tengas que enviarla tú.',
        items: [
          'Envío de carta o catálogo',
          'Precios y disponibilidad',
          'Enlaces a tu web o tienda online',
        ],
      },
      {
        title: 'Reservas, citas y pedidos',
        description: 'Toma los datos, confirma y te lo deja apuntado para que no se pierda.',
        items: [
          'Reserva de mesa o cita con nombre y teléfono',
          'Pedidos para recoger o encargos',
          'Confirmación automática al cliente',
        ],
      },
      {
        title: 'Aviso a una persona',
        description: 'Cuando el cliente lo pide o el tema es importante, te pasa la conversación.',
        items: [
          'Aviso por WhatsApp o email',
          'Resumen de lo hablado',
          'Sin hacer esperar al cliente',
        ],
      },
    ],
    kpis: [
      { title: 'Tiempo de respuesta', description: 'De horas a segundos: contesta al momento, sin colas ni esperas.' },
      { title: 'Clientes atendidos', description: 'Cuántas conversaciones resuelve solo y cuántas pasan a tu equipo.' },
      { title: 'Reservas y pedidos', description: 'Reservas, citas o pedidos que entran directamente desde el chat.' },
      { title: 'Mensajes sin contestar', description: 'Los que antes se quedaban pendientes y ahora se atienden al momento.' },
    ],
    process: [
      { title: 'Vemos qué te preguntan', description: 'Revisamos los mensajes que más recibes y en qué horarios se acumulan.' },
      { title: 'Preparamos tu WhatsApp', description: 'Cargamos tu carta, catálogo, precios y respuestas, y definimos el tono.' },
      { title: 'Lo probamos contigo', description: 'Lo ponemos a funcionar en modo supervisado y comprobamos que responde bien.' },
      { title: 'Lo activamos', description: 'Empieza a atender con tu número y tú ves cómo funciona en tiempo real.' },
      { title: 'Lo mejoramos', description: 'Revisamos conversaciones y añadimos respuestas según lo que pregunte la gente.' },
    ],
  },
  {
    slug: 'agentes-autonomos',
    title: 'Un ayudante que trabaja por ti',
    metaTitle: 'Asistentes que organizan reservas, avisos y tareas de tu negocio | Logical Net',
    metaDescription: 'Ayudantes digitales que se encargan de reservas, citas, seguimiento de clientes, avisos y tareas repetitivas en tu negocio. Sin tecnicismos y con supervisión humana.',
    description: 'Imagina tener a alguien que apunta las reservas, avisa a los clientes, hace seguimiento y prepara lo que necesitas sin descansar. Eso es lo que hace un ayudante digital: se encarga de tareas completas por ti y tú revisas lo importante.',
    icon: 'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z',
    includes: [
      'Un ayudante digital preparado para tu negocio',
      'Reservas, citas y agenda siempre al día',
      'Avisos y recordatorios a clientes',
      'Seguimiento de clientes que preguntan y no vuelven',
      'Tareas administrativas repetitivas resueltas',
      'Supervisión humana de lo importante',
    ],
    who: 'Negocios con mucho trasiego de clientes (hostelería, farmacias, tiendas, clínicas, talleres) que quieren un apoyo extra sin contratar más personal para tareas repetitivas.',
    faqs: [
      { q: '¿Esto es como un robot que responde solo?', a: 'Es más que eso. Un ayudante digital no solo contesta: completa tareas (apunta una reserva, envía un aviso, prepara un resumen) y te avisa de lo que necesita tu decisión.' },
      { q: '¿Qué tareas puede hacer?', a: 'Reservas y citas, recordatorios, seguimiento de presupuestos o pedidos, avisos a clientes, actualizar tu agenda o preparar informes sencillos.' },
      { q: '¿Puede equivocarse?', a: 'Por eso lo configuramos con límites claros y con revisión humana en lo importante. Tú decides qué puede hacer solo y qué te tiene que preguntar.' },
      { q: '¿Necesito cambiar mis programas?', a: 'No. Lo conectamos con lo que ya usas (WhatsApp, tu agenda, tu correo o tu hoja de cálculo) para que no tengas que empezar de cero.' },
      { q: '¿Cuánto cuesta?', a: 'Depende de las tareas que quieras delegar. Empezamos por una o dos y te damos un presupuesto cerrado antes de empezar.' },
    ],
    areasTitle: 'Qué puede delegar tu negocio',
    areasIntro: 'Empieza por una tarea concreta y, cuando veas que funciona, añade más. Así de fácil.',
    areas: [
      {
        title: 'Reservas y agenda',
        description: 'Tus reservas, citas y avisos ordenados sin que tengas que estar pendiente del teléfono.',
        items: [
          'Reservas apuntadas y confirmadas',
          'Recordatorios para evitar olvidos',
          'Avisos cuando alguien cancela o cambia',
        ],
      },
      {
        title: 'Seguimiento de clientes',
        description: 'Que un cliente que preguntó no se quede sin respuesta ni se vaya a la competencia.',
        items: [
          'Aviso cuando un presupuesto o pedido queda pendiente',
          'Mensaje de seguimiento a los pocos días',
          'Aviso de clientes que hace tiempo que no vienen',
        ],
      },
      {
        title: 'Atención y avisos',
        description: 'Responde lo sencillo y te pasa lo importante con toda la información.',
        items: [
          'Dudas frecuentes respondidas',
          'Avisos de pedidos listos o incidencias',
          'Resumen de lo que ha pasado en el día',
        ],
      },
      {
        title: 'Tareas administrativas',
        description: 'Lo repetitivo del papeleo se hace sin que tengas que copiar datos a mano.',
        items: [
          'Pedidos y albaranes ordenados',
          'Datos de clientes al día',
          'Recordatorios de cobros o renovaciones',
        ],
      },
    ],
    kpis: [
      { title: 'Horas que recuperas', description: 'El tiempo que tu equipo deja de dedicar a tareas repetitivas.' },
      { title: 'Tareas completadas', description: 'Cuántas cosas se resuelven solas y cuántas necesitan tu revisión.' },
      { title: 'Clientes que no se pierden', description: 'Preguntas pendientes que reciben seguimiento a tiempo.' },
      { title: 'Tranquilidad', description: 'Saber que lo importante está apuntado y avisado.' },
    ],
    process: [
      { title: 'Vemos qué delegar', description: 'Identificamos las tareas repetitivas que más tiempo te quitan y cuáles tienen más sentido.' },
      { title: 'Diseñamos el ayudante', description: 'Definimos qué hace solo, qué te pregunta y cómo te avisa.' },
      { title: 'Lo probamos con supervisión', description: 'Empieza en modo de prueba, revisando todo lo que hace para asegurarnos.' },
      { title: 'Lo activamos', description: 'Cuando funciona bien, lo dejamos trabajando con los límites que hemos acordado.' },
      { title: 'Ampliamos', description: 'Añadimos nuevas tareas o ayudantes según los resultados que veas.' },
    ],
  },
  {
    slug: 'desarrollo-web',
    title: 'Web que atrae clientes',
    metaTitle: 'Diseño de webs para hostelería, farmacias, tiendas y PYMEs | Logical Net',
    metaDescription: 'Webs claras, rápidas y pensadas para la gente de tu zona: carta o catálogo, reservas, contacto directo y buena presencia en Google. Para hostelería, farmacias, tiendas y pequeñas empresas.',
    description: 'Tu web es la primera impresión de tu negocio. Hacemos webs claras, atractivas y fáciles de usar en el móvil para que quien te visite entienda qué ofreces y te llame, te escriba o haga un pedido.',
    icon: 'M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5',
    includes: [
      'Web a medida con el estilo de tu negocio',
      'Pensada primero para el móvil',
      'Carta, catálogo o servicios bien explicados',
      'Botones para llamar, escribir por WhatsApp o reservar',
      'Preparada para aparecer en Google',
      'Fácil de actualizar cuando cambie algo',
    ],
    who: 'Restaurantes, bares, farmacias, tiendas, clínicas, talleres y pequeñas empresas que necesitan una web que explique bien lo que hacen y que ayude a conseguir clientes.',
    faqs: [
      { q: '¿Quién escribe los textos y prepara las fotos?', a: 'Te ayudamos con los textos y la estructura. Si tienes fotos propias las usamos; si no, te orientamos sobre las que conviene tener o conseguimos imágenes que encajen.' },
      { q: '¿Cómo consigo que la gente me encuentre?', a: 'Preparamos la web para Google y tu ficha de Google Maps, con tus servicios, ubicación y las búsquedas que hace la gente de tu zona.' },
      { q: '¿Puedo tener carta, catálogo o reservas?', a: 'Sí. Podemos incluir tu carta o catálogo actualizable, formulario de contacto, reservas, pedidos o enlaces a WhatsApp.' },
      { q: '¿Cuánto tarda en estar lista?', a: 'Una web sencilla suele estar en 2 o 4 semanas. Te damos un calendario claro antes de empezar.' },
      { q: '¿Y si luego quiero cambiar algo?', a: 'Te dejamos la web preparada para que puedas cambiar textos, precios o fotos fácilmente, y también puedes pedírnoslo.' },
    ],
    areasTitle: 'Qué incluye tu web',
    areasIntro: 'Una web pensada para que te entiendan y te contacten, no solo para que se vea bonita.',
    areas: [
      {
        title: 'Clara y atractiva',
        description: 'Lo primero que ve quien entra explica qué haces y por qué eres la mejor opción de tu zona.',
        items: [
          'Diseño con tu estilo y tus colores',
          'Mensaje claro desde el primer segundo',
          'Fotos y textos cuidados',
        ],
      },
      {
        title: 'Pensada para el móvil',
        description: 'La mayoría de tus clientes te buscará desde el móvil. La web se verá perfecta y cargará rápido.',
        items: [
          'Carga rápida aunque haya poca cobertura',
          'Botones grandes para llamar o escribir',
          'Menús sencillos de usar',
        ],
      },
      {
        title: 'Aparece en Google',
        description: 'Te preparamos para que te encuentren cuando buscan lo que ofreces cerca de tu negocio.',
        items: [
          'Textos con las búsquedas de tu zona',
          'Ficha de Google Maps conectada',
          'Datos de contacto bien visibles',
        ],
      },
      {
        title: 'Reservas, contacto y pedidos',
        description: 'Que el cliente pueda hacer lo que necesita en un par de toques.',
        items: [
          'Botón de llamar y de WhatsApp',
          'Formulario de contacto o reserva',
          'Enlaces a tu tienda online o carta',
        ],
      },
      {
        title: 'Carta, catálogo o servicios',
        description: 'Todo lo que ofreces, bien ordenado y fácil de actualizar cuando cambien precios o productos.',
        items: [
          'Carta o catálogo con fotos',
          'Servicios explicados sin tecnicismos',
          'Ofertas y novedades destacadas',
        ],
      },
    ],
    kpis: [
      { title: 'Visitas que se convierten', description: 'Cuántas personas te llaman, escriben o reservan desde la web.' },
      { title: 'Te encuentran en Google', description: 'En qué posición apareces cuando buscan lo que vendes en tu zona.' },
      { title: 'Carga rápida', description: 'Si la web es rápida en el móvil, más gente se queda y te contacta.' },
      { title: 'Más llamadas y mensajes', description: 'Contactos reales que llegan gracias a una web clara y fácil de usar.' },
    ],
    process: [
      { title: 'Nos cuentas tu negocio', description: 'Qué ofreces, a quién quieres llegar y qué te gustaría conseguir con la web.' },
      { title: 'Diseñamos la estructura', description: 'Te mostramos cómo quedará y qué textos irán en cada parte antes de programar.' },
      { title: 'La construimos', description: 'Hacemos la web cuidando el móvil, la velocidad y que sea fácil de usar.' },
      { title: 'Revisamos y publicamos', description: 'La vemos contigo, corregimos lo que quieras y la publicamos con tu dominio.' },
      { title: 'Te acompañamos', description: 'Te enseñamos a cambiarla y estamos disponibles para mejoras o mantenimiento.' },
    ],
  },
  {
    slug: 'marketing-digital',
    title: 'Más clientes con campañas',
    metaTitle: 'Marketing digital para pequeños negocios | Logical Net',
    metaDescription: 'Campañas en Google y redes sociales, promociones y fidelización para que te conozcan y te elijan en tu zona. Marketing claro y sin humo para hostelería, farmacias, tiendas y PYMEs.',
    description: 'No se trata de estar en todas partes, sino de que las personas adecuadas te conozcan y te elijan. Preparamos campañas y acciones sencillas para que más gente de tu zona te llame, te escriba o venga a tu negocio.',
    icon: 'M2.25 18L9 11.25l4.306 4.306a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941',
    includes: [
      'Plan claro de captación de clientes',
      'Anuncios en Google y redes sociales',
      'Ofertas y promociones con gancho',
      'Contenido para tus redes sin agobiarte',
      'Recordatorios y mensajes para que vuelvan',
      'Informes sencillos de resultados',
    ],
    who: 'Negocios locales que quieren llenar más su agenda, atraer gente nueva a su local o vender más en su zona sin perder tiempo en temas de marketing.',
    faqs: [
      { q: '¿Cuánto tengo que invertir en publicidad?', a: 'Depende de tu zona y de lo que quieras conseguir. Empezamos con una cantidad cómoda, medimos resultados y ampliamos solo si funciona.' },
      { q: '¿Sirve para un negocio de barrio?', a: 'Mucho. Podemos dirigir anuncios solo a gente de tu barrio o tu ciudad, y trabajar tu ficha de Google para que te encuentren los que ya te buscan.' },
      { q: '¿Tengo que salir yo en las redes sociales?', a: 'No es obligatorio. Podemos preparar publicaciones sencillas con tus fotos y ofertas, o centrarnos en Google y en tu ficha de Maps si lo prefieres.' },
      { q: '¿Cómo sé si funciona?', a: 'Lo medimos con datos claros: llamadas, mensajes, reservas o visitas. Cada mes te explicamos qué ha funcionado y qué no.' },
      { q: '¿Hay permanencia?', a: 'Trabajamos mes a mes. Si no ves resultados, no tienes que quedarte.' },
    ],
    areasTitle: 'Qué hacemos por tu negocio',
    areasIntro: 'Elegimos solo lo que tiene sentido para tu negocio y tu zona. Nada de acciones que no sirvan para vender.',
    areas: [
      {
        title: 'Plan claro para captar clientes',
        description: 'Vemos quién es tu cliente ideal y por dónde te va a encontrar.',
        items: [
          'Estudio de tu zona y tu competencia',
          'Objetivos claros: más llamadas, reservas o ventas',
          'Plan con presupuesto y plazos',
        ],
      },
      {
        title: 'Anuncios en Google y redes',
        description: 'Aparecemos justo cuando alguien busca lo que ofreces o mientras está navegando por su zona.',
        items: [
          'Anuncios en Google para quien ya busca',
          'Anuncios en Facebook e Instagram por barrios',
          'Textos y fotos que llaman a actuar',
        ],
      },
      {
        title: 'Contenido para tus redes',
        description: 'Publicaciones y promociones preparadas para que tu negocio se vea activo y apetecible.',
        items: [
          'Calendario de publicaciones sencillo',
          'Ofertas, novedades y platos o productos destacados',
          'Respuesta a los mensajes y comentarios',
        ],
      },
      {
        title: 'Que los clientes vuelvan',
        description: 'Captar está bien; que vuelvan es lo que hace crecer un negocio.',
        items: [
          'Mensajes de recordatorio y agradecimiento',
          'Promociones para clientes habituales',
          'Avisos de novedades y ofertas',
        ],
      },
    ],
    kpis: [
      { title: 'Llamadas y mensajes', description: 'Cuánta gente te contacta gracias a las acciones que hacemos.' },
      { title: 'Reservas y pedidos', description: 'Cuántos clientes nuevos consigues cada mes.' },
      { title: 'Coste por cliente', description: 'Lo que te cuesta conseguir cada nuevo cliente para asegurarnos de que sale a cuenta.' },
      { title: 'Clientes que vuelven', description: 'Cuántos de tus clientes repiten o te recomiendan.' },
    ],
    process: [
      { title: 'Vemos tu situación', description: 'Analizamos tu negocio, tu zona y lo que hace la competencia.' },
      { title: 'Elegimos las acciones', description: 'Te proponemos lo que más te conviene con un presupuesto claro.' },
      { title: 'Lo ponemos en marcha', description: 'Preparamos anuncios, textos y publicaciones, y lo lanzamos.' },
      { title: 'Revisamos cada mes', description: 'Miramos resultados y cambiamos lo que no funciona para invertir mejor.' },
      { title: 'Ampliamos lo que funciona', description: 'Si algo da resultados, le damos más presupuesto y probamos nuevas ideas.' },
    ],
  },
  {
    slug: 'seo-google-ads',
    title: 'Que te encuentren en Google',
    metaTitle: 'Aparecer en Google y Google Maps | Logical Net',
    metaDescription: 'Posicionamiento local y anuncios para que te encuentren cuando buscan lo que ofreces en tu zona. Ficha de Google, reseñas y palabras clave pensadas para conseguir clientes.',
    description: 'Cuando alguien busca un restaurante, una farmacia o una tienda en tu zona, quiere encontrarte a ti. Te ayudamos a aparecer en Google y Google Maps cuando te buscan, y a que destaquen tu negocio y tus buenas reseñas.',
    icon: 'M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z',
    includes: [
      'Puesta a punto de tu ficha de Google',
      'Aparecer en las búsquedas de tu zona',
      'Palabras clave que usa tu cliente',
      'Anuncios cuando alguien busca lo que vendes',
      'Estrategia para conseguir más reseñas',
      'Informe sencillo de resultados',
    ],
    who: 'Negocios locales que no aparecen en Google cuando les buscan, o que quieren salir antes que su competencia y recibir más llamadas y visitas.',
    faqs: [
      { q: '¿Qué es la ficha de Google?', a: 'Es el recuadro que aparece en Google y Google Maps con tu horario, teléfono, fotos y reseñas. Tenerla bien cuidada es la forma más rápida de conseguir clientes cercanos.' },
      { q: '¿Cuánto tarda en notarse?', a: 'Los anuncios pueden empezar a traer llamadas en pocos días. El posicionamiento en Google crece poco a poco, normalmente en 2 o 3 meses se ven avances claros.' },
      { q: '¿Hace falta invertir en anuncios?', a: 'No es obligatorio. Podemos empezar por tu ficha de Google y tu web, y añadir anuncios si quieres ir más rápido.' },
      { q: '¿Cómo se eligen las palabras clave?', a: 'Pensamos como tu cliente: qué escribiría en Google para encontrar un negocio como el tuyo en tu zona. Priorizamos las que más te pueden interesar.' },
      { q: '¿Me garantizáis salir el primero?', a: 'Nadie serio puede garantizar el primer puesto. Lo que sí garantizamos es trabajo constante, buenas prácticas y transparencia con los resultados.' },
    ],
    areasTitle: 'Cómo te ayudamos a aparecer',
    areasIntro: 'Desde lo más básico (tu ficha de Google) hasta campañas para los que ya están buscando lo que ofreces.',
    areas: [
      {
        title: 'Tu ficha de Google al día',
        description: 'Horarios, teléfono, fotos, servicios y respuestas a las dudas más habituales.',
        items: [
          'Fotos y descripción atractivas',
          'Horarios y datos siempre correctos',
          'Respuesta a las preguntas de tus clientes',
        ],
      },
      {
        title: 'Aparecer en tu zona',
        description: 'Que te encuentren cuando buscan lo que vendes cerca de tu negocio.',
        items: [
          'Búsquedas locales por barrio y ciudad',
          'Referencias y enlaces de tu zona',
          'Contenido pensado para tus vecinos',
        ],
      },
      {
        title: 'Conseguir más reseñas',
        description: 'Las reseñas son lo que más convence a un cliente nuevo. Te ayudamos a conseguirlas.',
        items: [
          'Sistema sencillo para pedir opiniones',
          'Respuesta a las reseñas positivas y negativas',
          'Destacar tus puntos fuertes',
        ],
      },
      {
        title: 'Anuncios cuando te buscan',
        description: 'Si quieres resultados más rápidos, aparecemos en los primeros puestos con un anuncio.',
        items: [
          'Anuncios en Google para búsquedas locales',
          'Presupuesto bajo control',
          'Medición de llamadas y mensajes',
        ],
      },
    ],
    kpis: [
      { title: 'Posiciones en Google', description: 'En qué puesto apareces cuando buscan tus servicios en tu zona.' },
      { title: 'Llamadas y mensajes', description: 'Contactos que llegan gracias a Google y Google Maps.' },
      { title: 'Visitas a tu web', description: 'Cuánta gente entra en tu web buscando lo que ofreces.' },
      { title: 'Coste por cliente', description: 'Lo que te cuesta cada contacto o llamada conseguida.' },
    ],
    process: [
      { title: 'Revisamos tu situación', description: 'Miramos tu ficha de Google, tu web y cómo te superan los competidores.' },
      { title: 'Elegimos objetivos', description: 'Decidimos qué búsquedas te interesan y qué queremos conseguir.' },
      { title: 'Lo ponemos a punto', description: 'Mejoramos tu ficha, tu web y preparamos los anuncios si los necesitas.' },
      { title: 'Seguimos los resultados', description: 'Cada mes revisamos cómo vamos y ajustamos lo que haga falta.' },
      { title: 'Ampliamos', description: 'Cuando vemos que funciona, ampliamos las búsquedas y la inversión.' },
    ],
  },
  {
    slug: 'software-a-medida',
    title: 'Un programa hecho a tu medida',
    metaTitle: 'Programas y herramientas a medida para tu negocio | Logical Net',
    metaDescription: 'Herramientas sencillas para gestionar reservas, pedidos, clientes, stock o presupuestos. Hechas para encajar con la forma de trabajar de tu negocio.',
    description: 'A veces los programas de siempre no encajan con cómo trabaja tu negocio. Hacemos herramientas sencillas y prácticas para gestionar lo que necesitas: reservas, pedidos, clientes, stock o presupuestos.',
    icon: 'M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9',
    includes: [
      'Análisis de lo que necesitas de verdad',
      'Herramienta sencilla y fácil de usar',
      'Gestión de reservas, pedidos o clientes',
      'Acceso desde el ordenador y el móvil',
      'Formación para ti y tu equipo',
      'Mejoras y soporte continuo',
    ],
    who: 'Negocios que han crecido y necesitan ordenar su gestión: reservas, pedidos, clientes, stock o presupuestos. También negocios que trabajan con hojas de cálculo o papel y quieren algo más cómodo.',
    faqs: [
      { q: '¿No me sirve un programa ya hecho?', a: 'A veces sí. Primero miramos si hay una solución sencilla que ya te sirva y te lo decimos con honestidad. Solo hacemos algo a medida si de verdad te aporta.' },
      { q: '¿Es muy caro?', a: 'Depende del alcance. Empezamos por lo esencial para que funcione cuanto antes, y ampliamos cuando lo necesites. Siempre con presupuesto cerrado.' },
      { q: '¿Es difícil de usar?', a: 'No. Lo diseñamos pensando en ti y en tu equipo, para que se maneje sin complicaciones y sin formación técnica.' },
      { q: '¿Se puede usar desde el móvil?', a: 'Sí. Estará preparado para usarlo desde el ordenador del local y desde el móvil.' },
      { q: '¿Y si el negocio cambia?', a: 'Lo adaptamos. Los programas a medida están pensados para evolucionar contigo.' },
    ],
    areasTitle: 'Qué podemos hacer para tu negocio',
    areasIntro: 'Herramientas claras y sencillas que se adaptan a tu forma de trabajar.',
    areas: [
      {
        title: 'Reservas y agenda',
        description: 'Tus reservas o citas organizadas y visibles desde cualquier dispositivo.',
        items: [
          'Calendario claro para tu equipo',
          'Avisos y confirmaciones',
          'Historial de clientes',
        ],
      },
      {
        title: 'Pedidos y clientes',
        description: 'Cada pedido y cada cliente en su sitio, sin papeles ni cuadernos.',
        items: [
          'Pedidos para recoger o encargos',
          'Ficha de cliente con sus preferencias',
          'Avisos cuando un pedido está listo',
        ],
      },
      {
        title: 'Control de stock o productos',
        description: 'Sabes qué tienes, qué falta y qué se vende más sin tener que contarlo a mano.',
        items: [
          'Entradas y salidas de producto',
          'Avisos de stock bajo',
          'Listados sencillos por categorías',
        ],
      },
      {
        title: 'Presupuestos y facturas sencillas',
        description: 'Hacer un presupuesto y enviarlo deja de ser un rato perdido.',
        items: [
          'Plantillas de presupuesto con tu diseño',
          'Envío por email o WhatsApp',
          'Control de lo que está pendiente de cobro',
        ],
      },
      {
        title: 'Informes claros',
        description: 'Sabes cómo va tu negocio con datos sencillos, sin hojas de cálculo interminables.',
        items: [
          'Resumen diario o semanal',
          'Lo más vendido o lo que más demanda tiene',
          'Datos listos para decidir',
        ],
      },
    ],
    kpis: [
      { title: 'Tiempo que ahorras', description: 'El tiempo que tu equipo deja de perder en tareas manuales.' },
      { title: 'Errores que desaparecen', description: 'Fallos por apuntar datos a mano que dejan de ocurrir.' },
      { title: 'Todo más ordenado', description: 'Tener la información de tu negocio en un solo sitio.' },
      { title: 'Mejores decisiones', description: 'Saber qué pasa en tu negocio con datos claros y sencillos.' },
    ],
    process: [
      { title: 'Nos cuentas cómo trabajas', description: 'Entendemos tu día a día y lo que necesitas gestionar mejor.' },
      { title: 'Propuesta clara', description: 'Definimos qué hará la herramienta, precio y plazos, y empezamos por lo esencial.' },
      { title: 'La construimos', description: 'Ves la herramienta en marcha desde pronto y nos das tu opinión para ajustarla.' },
      { title: 'La probamos contigo', description: 'La usáis tú y tu equipo, corregimos y dejamos todo funcionando.' },
      { title: 'Te acompañamos', description: 'Formación, soporte y mejoras cuando las necesites.' },
    ],
  },
  {
    slug: 'ciberseguridad',
    title: 'Protege tu negocio',
    metaTitle: 'Protección de datos y copias de seguridad para tu negocio | Logical Net',
    metaDescription: 'Copias de seguridad, protección frente a virus y estafas, contraseñas seguras y protección de datos para tiendas, farmacias, hostelería y pequeñas empresas.',
    description: 'Un virus, una estafa por email o perder los datos de tus clientes puede parar tu negocio. Te ayudamos a proteger tu información con medidas sencillas y fáciles de entender, sin tecnicismos.',
    icon: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z',
    includes: [
      'Copias de seguridad automáticas y comprobadas',
      'Protección frente a virus, estafas y correos falsos',
      'Contraseñas y accesos bien gestionados',
      'Protección de los datos de tus clientes',
      'Revisión de tu WiFi y tus equipos',
      'Consejos sencillos para tu equipo',
    ],
    who: 'Hostelería, farmacias, tiendas, clínicas, gestorías y pequeñas empresas que guardan datos de clientes o cobros y no quieren sustos ni perder información.',
    faqs: [
      { q: '¿Mi negocio es tan pequeño como para que me ataquen?', a: 'Nadie es demasiado pequeño. Los estafadores envían correos y mensajes masivos sin mirar a quién. Lo importante es tener copias de seguridad y saber qué hacer.' },
      { q: '¿Qué pasa si pierdo los datos?', a: 'Con buenas copias de seguridad, recuperamos tu información y puedes seguir trabajando. Sin copias, se puede perder todo. Por eso es lo primero que miramos.' },
      { q: '¿Es complicado para mi equipo?', a: 'No. Las medidas se configuran para que trabajen sin darse cuenta. Además damos consejos sencillos para que nadie pique en una estafa.' },
      { q: '¿Me ayudáis con la protección de datos (RGPD)?', a: 'Sí. Revisamos qué datos guardas, cómo los proteges y qué necesitas para cumplir con la normativa de forma sencilla y práctica.' },
      { q: '¿Cada cuánto hay que revisarlo?', a: 'Recomendamos una revisión periódica y comprobar que las copias de seguridad funcionan de verdad.' },
    ],
    areasTitle: 'Qué protegemos',
    areasIntro: 'Medidas prácticas para que un despiste no se convierta en un problema para tu negocio.',
    areas: [
      {
        title: 'Copias de seguridad',
        description: 'Tu información guardada de forma segura y comprobada para poder recuperarla si pasa algo.',
        items: [
          'Copias automáticas diarias o semanales',
          'Comprobación de que se pueden recuperar',
          'Copia también de fotos, facturas y clientes',
        ],
      },
      {
        title: 'Virus y estafas',
        description: 'Protegemos tus equipos y te enseñamos a reconocer los correos o mensajes sospechosos.',
        items: [
          'Antivirus y actualizaciones al día',
          'Avisos sobre estafas habituales',
          'Protección del correo de tu negocio',
        ],
      },
      {
        title: 'Contraseñas y accesos',
        description: 'Que no cualquiera pueda entrar en tus sistemas y que no se pierdan las claves.',
        items: [
          'Contraseñas seguras y bien guardadas',
          'Accesos separados para cada persona',
          'Protección adicional para lo importante',
        ],
      },
      {
        title: 'Protección de datos',
        description: 'Cuidamos la información de tus clientes y te ayudamos a cumplir la normativa sin complicaciones.',
        items: [
          'Revisión de qué datos guardas y dónde',
          'Medidas básicas de protección',
          'Documentos y avisos necesarios',
        ],
      },
    ],
    kpis: [
      { title: 'Copias comprobadas', description: 'Copias de seguridad que comprobamos de verdad y se pueden recuperar.' },
      { title: 'Incidentes evitados', description: 'Estafas, virus o descuidos que se detectan y bloquean a tiempo.' },
      { title: 'Tiempo de recuperación', description: 'Lo que tardarías en volver a trabajar si perdieras información.' },
      { title: 'Tranquilidad', description: 'Saber que los datos de tu negocio están protegidos.' },
    ],
    process: [
      { title: 'Revisamos tu caso', description: 'Miramos tus equipos, tu correo, tus copias y por dónde puedes tener un susto.' },
      { title: 'Te explicamos el riesgo', description: 'Te lo contamos en lenguaje claro y te proponemos prioridades.' },
      { title: 'Lo protegemos', description: 'Configuramos copias, antivirus, contraseñas y accesos seguros.' },
      { title: 'Te enseñamos a prevenirlo', description: 'Damos consejos sencillos a tu equipo para evitar estafas y despistes.' },
      { title: 'Lo revisamos de vez en cuando', description: 'Comprobamos que todo sigue funcionando y actualizamos lo necesario.' },
    ],
  },
];
