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

// One entry per general service (IA, web, marketing, software, ciberseguridad).
// Each one has its own dark page at /servicios/<slug>.
export const serviciosGenerales: ServicioGeneral[] = [
  {
    slug: 'ia-automatizacion',
    title: 'IA y Automatización',
    metaTitle: 'Automatización e inteligencia artificial para empresas | Logical Net',
    metaDescription: 'Automatiza procesos con inteligencia artificial: agentes de IA, integración con tu CRM y ERP, procesamiento de documentos y menos errores. Ahorra horas de trabajo y reduce costes.',
    description: 'Automatizamos las tareas repetitivas y los procesos de tu empresa con inteligencia artificial, para que tu equipo deje de hacer trabajo de máquinas y se centre en lo que de verdad aporta valor.',
    icon: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z',
    includes: [
      'Diagnóstico de procesos y plan de automatización',
      'Agentes de IA para atención, ventas y operaciones',
      'Automatización de facturación, correos y entrada de datos',
      'Integración con tu CRM, ERP y herramientas actuales',
      'Procesamiento de documentos, PDFs y correos con IA',
      'Cuadros de mando, alertas y seguimiento de resultados',
    ],
    who: 'PYMEs y empresas que pierden horas cada semana en tareas repetitivas (copiar datos, responder siempre lo mismo, preparar informes) y quieren que la IA las haga por ellas, sin cambiar de herramientas ni contratar más personal.',
    faqs: [
      { q: '¿Por dónde empezamos?', a: 'Con un diagnóstico gratuito: revisamos tus procesos, identificamos las tareas que más tiempo y dinero te quitan y proponemos empezar por las de mayor impacto y menor riesgo. Lo importante es ver resultados pronto, no montar un proyecto gigante.' },
      { q: '¿La IA va a sustituir a mi equipo?', a: 'No. Nuestro enfoque es que la IA haga el trabajo repetitivo y tu equipo, el que aporta valor. Las personas supervisan, revisan y deciden; la máquina acelera y evita errores.' },
      { q: '¿Tengo que cambiar mis herramientas o mi software?', a: 'No. Nos integramos con lo que ya usas (CRM, ERP, correo, hojas de cálculo...). La automatización conecta tus sistemas actuales en lugar de obligarte a empezar de cero.' },
      { q: '¿Cuánto se tarda en implementar una automatización?', a: 'Depende del proceso. Las automatizaciones sencillas pueden estar funcionando en pocos días; los agentes más complejos, en semanas. Te damos plazos claros antes de empezar y avanzamos por fases.' },
      { q: '¿Qué procesos merecen automatizarse primero?', a: 'Los que son repetitivos, con datos claros y mucho volumen: entrada de datos, facturación y cobros, seguimiento de cotizaciones, clasificación de correos o respuestas frecuentes. Empezamos por los que recuperan antes la inversión.' },
      { q: '¿Cómo sé que está funcionando?', a: 'Medimos horas ahorradas, errores evitados y tiempo de respuesta. Te mostramos el antes y el después con métricas claras para que veas el retorno de la inversión.' },
      { q: '¿Y si la IA se equivoca?', a: 'Empezamos con tareas de bajo riesgo, dejamos siempre un paso de revisión humana y guardamos un registro de lo que hace la IA. Tú defines los límites y puedes intervenir en cualquier momento.' },
    ],
    areasTitle: 'Qué automatizamos por ti',
    areasIntro: 'No todo merece automatizarse a la vez. Elegimos los procesos que más horas te quitan y donde la IA da mejores resultados, y vamos ampliando según lo que demuestren los números.',
    areas: [
      {
        title: 'Diagnóstico y hoja de ruta',
        description: 'Empezamos por entender dónde se te va el tiempo. Mapeamos procesos y priorizamos los que más impacto tienen.',
        items: [
          'Análisis de tareas repetitivas y su coste en horas',
          'Selección de casos de uso con más retorno',
          'Plan por fases con objetivos medibles',
        ],
      },
      {
        title: 'Agentes de IA para atención y ventas',
        description: 'Automatizan respuestas y cualificación para que no se te escape ni un lead, a cualquier hora.',
        items: [
          'Respuesta a consultas en web, email y WhatsApp',
          'Cualificación de clientes y agendado de citas',
          'Derivación a una persona cuando hace falta',
        ],
      },
      {
        title: 'Administración y finanzas',
        description: 'Facturación, cobros y conciliación sin introducir datos a mano.',
        items: [
          'Generación y envío de facturas y recordatorios',
          'Conciliación bancaria y control de cobros',
          'Entrada de datos entre CRM, ERP y contabilidad',
        ],
      },
      {
        title: 'Procesamiento de documentos con IA',
        description: 'Lee correos, PDFs y documentos escaneados y extrae la información que de verdad importa.',
        items: [
          'Lectura y clasificación de correos y adjuntos',
          'Extracción de datos de facturas y albaranes',
          'Creación automática de registros y tareas',
        ],
      },
      {
        title: 'Integración entre tus herramientas',
        description: 'Conectamos los sistemas que ya usas para que la información fluya sola y no se duplique.',
        items: [
          'Sincronización de CRM, ERP, correo y hojas de cálculo',
          'Flujos que se disparan ante eventos concretos',
          'Adiós a copiar datos de un programa a otro',
        ],
      },
      {
        title: 'Procesos operativos',
        description: 'Pedidos, inventario, onboarding y logística con menos pasos manuales y menos errores.',
        items: [
          'Alta y onboarding de clientes en minutos',
          'Gestión de pedidos y control de inventario',
          'Asignación de tareas y avisos a responsables',
        ],
      },
      {
        title: 'Análisis y decisiones con IA',
        description: 'Convertimos tus datos en información útil para decidir mejor y antes.',
        items: [
          'Informes y resúmenes automáticos',
          'Detección de oportunidades y anomalías',
          'Previsión de demanda y de clientes en riesgo',
        ],
      },
      {
        title: 'Supervisión y mejora continua',
        description: 'No dejamos las automatizaciones solas: las vigilamos, las medimos y las mejoramos.',
        items: [
          'Monitorización y alertas cuando algo falla',
          'Registro y revisión de lo que hace la IA',
          'Ajustes y ampliación según los resultados',
        ],
      },
    ],
    kpis: [
      { title: 'Horas ahorradas', description: 'El tiempo que tu equipo deja de dedicar a tareas repetitivas cada semana.' },
      { title: 'Errores evitados', description: 'Las incidencias por introducción manual de datos que desaparecen al automatizar.' },
      { title: 'Tiempo de respuesta', description: 'Lo que tardas en contestar consultas, facturas o pedidos.' },
      { title: 'Retorno de la inversión', description: 'Lo que recuperas en productividad y ventas frente a lo que inviertes.' },
    ],
    process: [
      { title: 'Diagnóstico', description: 'Revisamos tus procesos y detectamos las tareas que más tiempo y dinero te quitan.' },
      { title: 'Plan y prioridades', description: 'Elegimos los casos de uso con más impacto y menor riesgo, y te presentamos plazos y presupuesto.' },
      { title: 'Piloto', description: 'Ponemos en marcha una o dos automatizaciones en un entorno controlado y medimos el resultado.' },
      { title: 'Optimización', description: 'Revisamos lo que hace la IA, corregimos y ajustamos hasta dejarlo fiable.' },
      { title: 'Escalado', description: 'Ampliamos a nuevos procesos y conectamos más herramientas cuando los números lo confirman.' },
    ],
  },
  {
    slug: 'llamadas-ia',
    title: 'Llamadas con IA',
    metaTitle: 'Agente de voz con IA para atender llamadas | Logical Net',
    metaDescription: 'Asistente de voz con IA que contesta tus llamadas 24/7, responde dudas, cualifica clientes, agenda citas y deriva al equipo correcto. Transcripción, resúmenes y tareas automáticas. Centralita en la nube.',
    description: 'Un asistente de voz con inteligencia artificial que contesta tus llamadas a cualquier hora, entiende qué necesita quien llama, resuelve lo sencillo y pasa lo importante a la persona adecuada.',
    icon: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z',
    includes: [
      'Recepcionista virtual con IA disponible 24/7',
      'Entiende el motivo de la llamada y responde en español e inglés',
      'Cualificación de clientes y agendado de citas',
      'Derivación al equipo o departamento correcto',
      'Transcripción, resúmenes y tareas automáticas',
      'Integración con tu centralita, CRM y calendario',
    ],
    who: 'Clínicas, despachos, talleres, comercios y empresas de servicios que pierden llamadas cuando el equipo está ocupado o fuera de horario, y que quieren que cada llamada se conteste, se cualifique y quede bien registrada.',
    faqs: [
      { q: '¿Suena como una máquina?', a: 'No. Usamos voces naturales con conversión de texto a voz de calidad y lenguaje conversacional. El asistente entiende la intención de quien llama y responde con normalidad; cuando hace falta, pasa a una persona sin que se note el cambio.' },
      { q: '¿En qué idiomas puede atender?', a: 'En español e inglés de serie, y podemos configurar otros idiomas. El asistente detecta el idioma de quien llama y responde en consecuencia.' },
      { q: '¿Y si la consulta es compleja?', a: 'El asistente sabe cuándo no puede resolverla y la deriva a la persona o departamento correcto, con un resumen de lo hablado para que retomen la conversación rápido.' },
      { q: '¿Puede reservar citas directamente?', a: 'Sí. Consulta los huecos disponibles en tu agenda, propone opciones y confirma la cita, que queda registrada en tu calendario o sistema de reservas.' },
      { q: '¿Pierdo mi número actual?', a: 'No. Hacemos portabilidad: te llevas tus números a la centralita en la nube, así que tus clientes siguen llamando al mismo número.' },
      { q: '¿Puedo ver y escuchar lo que se ha hablado?', a: 'Sí. Cada llamada queda transcrita con un resumen y las tareas detectadas, para que tu equipo sepa qué se trató y qué queda pendiente.' },
      { q: '¿Se integra con mi CRM o con Microsoft Teams?', a: 'Sí. La centralita en la nube se integra con más de 300 herramientas (CRM, Teams, calendarios...), para que los datos de cada llamada queden justo donde trabajas.' },
    ],
    areasTitle: 'Qué hace tu asistente de voz',
    areasIntro: 'La solución se apoya en telefonía en la nube: recepcionista virtual con IA, transcripción, resúmenes y tareas automáticas, todo integrado con tu CRM. Estas son sus funciones principales.',
    areas: [
      {
        title: 'Recepcionista virtual 24/7',
        description: 'Atiende cada llamada al momento, también fuera de horario, fines de semana y festivos.',
        items: [
          'Bienvenida profesional en cada llamada',
          'Sin llamadas perdidas ni buzones saturados',
          'Disponible a cualquier hora del día',
        ],
      },
      {
        title: 'Entiende el motivo de la llamada',
        description: 'Comprende la intención en lenguaje natural y responde en consecuencia.',
        items: [
          'Reconocimiento de voz e intención',
          'Respuestas a las consultas más comunes',
          'Atención en español, inglés y otros idiomas',
        ],
      },
      {
        title: 'Cualificación de clientes',
        description: 'Hace las preguntas justas para saber quién llama y qué necesita.',
        items: [
          'Captura de nombre, teléfono y motivo',
          'Clasificación por tipo de cliente o urgencia',
          'Asignación al comercial o equipo adecuado',
        ],
      },
      {
        title: 'Citas y reservas por teléfono',
        description: 'Agenda citas sin que intervenga nadie.',
        items: [
          'Consulta de huecos disponibles en tu agenda',
          'Propuesta y confirmación de citas',
          'Registro automático en tu calendario',
        ],
      },
      {
        title: 'Derivación inteligente',
        description: 'Pasa la llamada a la persona correcta cuando hace falta.',
        items: [
          'Enrutamiento por departamento o motivo',
          'Colas y prioridades según urgencia',
          'Traspaso con resumen de lo hablado',
        ],
      },
      {
        title: 'Transcripción y resúmenes',
        description: 'Convierte cada llamada en texto y en un resumen accionable.',
        items: [
          'Transcripción automática de la conversación',
          'Resumen con puntos clave y decisiones',
          'Historial buscable de llamadas',
        ],
      },
      {
        title: 'Tareas y seguimiento',
        description: 'De cada llamada salen próximos pasos, no solo notas sueltas.',
        items: [
          'Detección automática de tareas',
          'Asignación de responsables y plazos',
          'Follow-ups y recordatorios',
        ],
      },
      {
        title: 'Centralita en la nube',
        description: 'Toda la telefonía de tu empresa, sin hardware y lista para crecer.',
        items: [
          'Portabilidad de tus números actuales',
          'Multisede, teletrabajo y móvil',
          'IVR, colas, grabación y seguridad RGPD',
        ],
      },
    ],
    kpis: [
      { title: 'Llamadas atendidas', description: 'Cuántas llamadas contesta el asistente y cuántas deriva a tu equipo.' },
      { title: 'Llamadas perdidas', description: 'Las que antes se te escapaban y ahora se atienden al momento.' },
      { title: 'Citas y leads', description: 'Reservas y contactos cualificados generados por teléfono.' },
      { title: 'Tiempo de respuesta', description: 'De esperar en cola a contestar en segundos, a cualquier hora.' },
    ],
    process: [
      { title: 'Diagnóstico', description: 'Vemos cuántas llamadas recibes, en qué horarios y con qué motivos, y dónde se te escapan clientes.' },
      { title: 'Configuración', description: 'Definimos saludos, respuestas, agenda y reglas de derivación, y configuramos tu número o la portabilidad.' },
      { title: 'Pruebas', description: 'Probamos el asistente con casos reales y ajustamos tono y respuestas.' },
      { title: 'Lanzamiento', description: 'Activamos la recepción 24/7 y dejamos la centralita en la nube funcionando.' },
      { title: 'Optimización', description: 'Revisamos llamadas, mejoramos respuestas y ampliamos idiomas, integraciones y reglas.' },
    ],
  },
  {
    slug: 'whatsapp-ia',
    title: 'WhatsApp con IA',
    metaTitle: 'Asistente de WhatsApp con IA para empresas | Logical Net',
    metaDescription: 'Un asistente de WhatsApp con IA que responde 24/7, resuelve dudas, envía presupuestos, agenda citas y no deja escapar ningún cliente. Integrado con tu número y tu CRM.',
    description: 'Un asistente con inteligencia artificial que responde tus mensajes de WhatsApp al momento, resuelve dudas, envía presupuestos y acompaña cada conversación hasta el siguiente paso, sin que tu equipo pierda horas.',
    icon: 'M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z',
    includes: [
      'Respuestas automáticas 24/7, festivos incluidos',
      'Respuestas a dudas frecuentes con tu tono y tus datos',
      'Presupuestos, catálogo y precios en el chat',
      'Agendado de citas y captación de datos de contacto',
      'Derivación a una persona cuando hace falta',
      'Resumen diario e integración con tu CRM',
    ],
    who: 'Negocios y empresas que reciben muchas consultas por WhatsApp y no dan abasto, que pierden clientes por responder tarde, o que quieren atender también fuera de horario sin contratar más personal.',
    faqs: [
      { q: '¿Suena como un robot?', a: 'No. Configuramos el asistente con tu tono y tus respuestas, en lenguaje natural. Cuando la conversación lo requiere, pasa a una persona de tu equipo sin que el cliente note el cambio.' },
      { q: '¿Funciona con mi número actual?', a: 'Sí. Podemos conectar el asistente con tu WhatsApp Business para que todo quede centralizado en el mismo número que ya usan tus clientes.' },
      { q: '¿Puede enviar precios o presupuestos?', a: 'Sí. Le cargamos tu catálogo, tarifas y condiciones, y responde con la información correcta en cada caso. Si algo se sale de lo previsto, deriva a una persona.' },
      { q: '¿Y si la consulta es complicada?', a: 'El asistente sabe cuándo no puede responder bien y pasa la conversación a un miembro de tu equipo, con un resumen de lo hablado para que retome rápido.' },
      { q: '¿Puedo ver las conversaciones?', a: 'Sí. Tienes acceso a cada conversación y un resumen diario: qué preguntaron, qué respondió y qué quedó pendiente.' },
      { q: '¿Se integra con mi CRM o mi agenda?', a: 'Sí. Podemos conectarlo con tu CRM, tu calendario o tu sistema de reservas para que las citas y los datos se registren solos.' },
      { q: '¿En cuánto tiempo está funcionando?', a: 'Un asistente básico puede estar activo en pocos días. Los casos con integración a CRM o catálogo complejo llevan algo más. Te damos plazos claros antes de empezar.' },
    ],
    areasTitle: 'Qué hace tu asistente',
    areasIntro: 'El asistente no es un chatbot de respuestas fijas: entiende la conversación, hace lo que le pides y sabe cuándo pasar a una persona. Estas son sus funciones principales.',
    areas: [
      {
        title: 'Atención 24/7',
        description: 'Responde al momento, también fuera de horario, fines de semana y festivos.',
        items: [
          'Respuesta inmediata a cada mensaje',
          'Sin depender del horario de tu equipo',
          'Disponible en vacaciones y días festivos',
        ],
      },
      {
        title: 'Dudas frecuentes',
        description: 'Carga tus preguntas habituales y sus respuestas, con el tono de tu marca.',
        items: [
          'Horarios, ubicación y formas de contacto',
          'Precios, plazos y condiciones',
          'Respuestas coherentes en cada consulta',
        ],
      },
      {
        title: 'Catálogo, precios y presupuestos',
        description: 'Envía productos, tarifas y presupuestos sin intervención manual.',
        items: [
          'Catálogo y fichas de producto en el chat',
          'Precios actualizados y presupuestos básicos',
          'Cualificación para saber qué necesita cada cliente',
        ],
      },
      {
        title: 'Citas y reservas',
        description: 'Agenda citas y reservas directamente en la conversación.',
        items: [
          'Propuesta de huecos disponibles',
          'Confirmación y recordatorios automáticos',
          'Registro en tu calendario o sistema de reservas',
        ],
      },
      {
        title: 'Captación de leads',
        description: 'Convierte cada consulta en un contacto cualificado y bien registrado.',
        items: [
          'Captura de nombre, teléfono e interés',
          'Cualificación por tipo de cliente',
          'Asignación al comercial adecuado',
        ],
      },
      {
        title: 'Derivación a una persona',
        description: 'Sabe cuándo pasarte la conversación y te deja el contexto listo.',
        items: [
          'Traspaso a un agente sin repetir datos',
          'Resumen de lo hablado antes del traspaso',
          'Priorización de las consultas urgentes',
        ],
      },
      {
        title: 'Integración con tu CRM y herramientas',
        description: 'Conecta WhatsApp con los sistemas que ya usas.',
        items: [
          'Registro automático de contactos y conversaciones',
          'Sincronización con tu CRM y tu agenda',
          'Automatizaciones entre WhatsApp y tu web',
        ],
      },
      {
        title: 'Informes y resumen diario',
        description: 'Sabrás qué preguntan tus clientes y qué se queda sin responder.',
        items: [
          'Resumen diario de conversaciones',
          'Detección de preguntas frecuentes',
          'Métricas de respuesta y conversión',
        ],
      },
    ],
    kpis: [
      { title: 'Tiempo de respuesta', description: 'De horas a segundos: contesta al momento, sin colas ni esperas.' },
      { title: 'Clientes atendidos', description: 'Cuántas conversaciones resuelve solo y cuántas deriva a tu equipo.' },
      { title: 'Leads captados', description: 'Contactos cualificados con nombre, teléfono e interés.' },
      { title: 'Ventas y citas', description: 'Reservas y pedidos generados directamente desde el chat.' },
    ],
    process: [
      { title: 'Diagnóstico', description: 'Vemos qué preguntas recibes, en qué horarios y dónde se te escapan los clientes.' },
      { title: 'Configuración', description: 'Cargamos tu catálogo, tarifas y respuestas, y definimos el tono y los límites del asistente.' },
      { title: 'Pruebas', description: 'Lo ponemos en marcha en modo supervisado y comprobamos cómo responde ante casos reales.' },
      { title: 'Lanzamiento', description: 'Activamos el asistente con tu número y lo dejamos atendiendo 24/7.' },
      { title: 'Optimización', description: 'Revisamos conversaciones, mejoramos respuestas y añadimos funciones según lo que pregunten.' },
    ],
  },
  {
    slug: 'agentes-autonomos',
    title: 'Agentes autónomos',
    metaTitle: 'Agentes de IA autónomos para tu empresa | Logical Net',
    metaDescription: 'Agentes de IA autónomos que ejecutan tareas completas por ti: atención, ventas, finanzas, documentos y operaciones. Trabajan por objetivos, con supervisión humana. Logical Net.',
    description: 'Agentes de inteligencia artificial que ejecutan tareas completas por ti, de principio a fin: conectan tus herramientas, trabajan por objetivos y dejan cada tarea hecha, con supervisión humana.',
    icon: 'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z',
    includes: [
      'Agentes que ejecutan tareas completas, no solo responden',
      'Conexión con tu CRM, ERP, correo y herramientas',
      'Trabajo por objetivos con límites que defines tú',
      'Registro de todo lo que hacen, paso a paso',
      'Supervisión humana y aprobación cuando hace falta',
      'Ampliación por fases según lo que funciona',
    ],
    who: 'Empresas que ya tienen claro qué tareas repetitivas quieren quitarse de encima y quieren dar un paso más allá de la automatización simple: delegar procesos enteros en agentes de IA, con control humano.',
    faqs: [
      { q: '¿Qué diferencia hay entre un agente y un chatbot?', a: 'Un chatbot responde conversaciones; un agente ejecuta tareas de principio a fin: busca información, conecta con tus herramientas, toma decisiones dentro de unos límites y deja el trabajo hecho.' },
      { q: '¿Es seguro delegar en un agente?', a: 'Sí, con control. Tú defines los límites, apruebas las acciones que quieras revisar y puedes intervenir en cualquier momento. Empezamos con tareas de bajo riesgo y con un registro de todo lo que hace.' },
      { q: '¿Qué tareas puede hacer por mí?', a: 'Buscar y resumir información, mover y validar datos, clasificar correos, preparar informes, generar presupuestos, hacer seguimiento de clientes y muchas más. Depende de tu negocio.' },
      { q: '¿Necesito cambiar de herramientas?', a: 'No. Los agentes se conectan a lo que ya usas (CRM, ERP, correo, hojas de cálculo...) mediante integraciones, sin obligarte a migrar.' },
      { q: '¿Cuánto se tarda en tener un agente funcionando?', a: 'Un primer agente para una tarea concreta puede estar funcionando en días o pocas semanas. Empezamos con un piloto y ampliamos según los resultados.' },
      { q: '¿Quién responde si algo sale mal?', a: 'Tú sigues siendo el responsable y el que decide. El agente registra cada acción, por lo que puedes revisar qué hizo y por qué, y corregir lo que necesites.' },
      { q: '¿Cómo medimos si merece la pena?', a: 'Medimos horas ahorradas, errores evitados y tareas completadas. Te mostramos el antes y el después para que veas el retorno real.' },
    ],
    areasTitle: 'Qué pueden hacer tus agentes',
    areasIntro: 'Un agente no es un programa más: es un trabajador digital que entiende el objetivo, usa tus herramientas y ejecuta el proceso de principio a fin. Estos son los casos donde más ayudan.',
    areas: [
      {
        title: 'Atención y soporte',
        description: 'Resuelven consultas habituales y escalan lo complejo a una persona.',
        items: [
          'Respuesta a consultas frecuentes',
          'Clasificación y priorización de tickets',
          'Escalado con resumen a tu equipo',
        ],
      },
      {
        title: 'Ventas y captación',
        description: 'Cualifican leads, hacen seguimiento y preparan presupuestos.',
        items: [
          'Cualificación y scoring de leads',
          'Seguimiento de conversaciones y recordatorios',
          'Borradores de presupuestos y propuestas',
        ],
      },
      {
        title: 'Finanzas y administración',
        description: 'Conciliaciones, facturas y cobros sin trabajo manual.',
        items: [
          'Conciliación bancaria y control de cobros',
          'Generación y envío de facturas',
          'Detección de anomalías y alertas',
        ],
      },
      {
        title: 'Documentos e información',
        description: 'Leen, extraen y organizan la información de tus documentos.',
        items: [
          'Lectura de PDFs, correos y escaneados',
          'Extracción y validación de datos',
          'Clasificación y archivado automático',
        ],
      },
      {
        title: 'Informes y análisis',
        description: 'Convierten datos en informes listos para decidir.',
        items: [
          'Informes y resúmenes periódicos',
          'Detección de oportunidades y riesgos',
          'Previsión de demanda o de clientes en riesgo',
        ],
      },
      {
        title: 'Operaciones y logística',
        description: 'Gestionan pedidos, inventario y flujos internos.',
        items: [
          'Gestión de pedidos y stock',
          'Asignación de tareas y avisos',
          'Actualización de sistemas en tiempo real',
        ],
      },
      {
        title: 'RRHH y procesos internos',
        description: 'Ayudan con el alta de personas y las preguntas internas.',
        items: [
          'Onboarding y preguntas frecuentes de empleados',
          'Cribado y resumen de candidaturas',
          'Recordatorios y flujos de aprobación',
        ],
      },
      {
        title: 'Agentes a medida',
        description: 'Diseñamos agentes para el proceso concreto que quieras automatizar.',
        items: [
          'Análisis del proceso y casos de uso',
          'Desarrollo, integración y pruebas',
          'Supervisión, mejora y escalado',
        ],
      },
    ],
    kpis: [
      { title: 'Horas ahorradas', description: 'El tiempo que tu equipo recupera al delegar tareas en los agentes.' },
      { title: 'Tareas completadas', description: 'Cuántas tareas resuelve solo y cuántas requieren revisión humana.' },
      { title: 'Errores evitados', description: 'Incidencias por trabajo manual que desaparecen al automatizar.' },
      { title: 'Retorno de la inversión', description: 'Lo que ahorras y vendes frente a lo que inviertes.' },
    ],
    process: [
      { title: 'Diagnóstico y casos de uso', description: 'Identificamos las tareas repetitivas con más volumen y mejor retorno.' },
      { title: 'Diseño del agente', description: 'Definimos objetivos, límites, herramientas y el punto exacto de revisión humana.' },
      { title: 'Piloto supervisado', description: 'Ponemos un agente a trabajar en un entorno controlado y medimos resultados.' },
      { title: 'Ajuste y validación', description: 'Revisamos lo que hace, corregimos y confirmamos que es fiable.' },
      { title: 'Escalado', description: 'Ampliamos a nuevos procesos y agentes cuando los números lo confirman.' },
    ],
  },
  {
    slug: 'desarrollo-web',
    title: 'Desarrollo web',
    metaTitle: 'Desarrollo y diseño web a medida para empresas | Logical Net',
    metaDescription: 'Webs corporativas y tiendas online con diseño y desarrollo a medida: rápidas, seguras y pensadas para vender. Migración de WordPress a React, SEO técnico e integraciones. Logical Net.',
    description: 'Diseñamos y desarrollamos webs corporativas y tiendas online a medida: rápidas, seguras y pensadas para que cada visita se convierta en un cliente.',
    icon: 'M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5',
    includes: [
      'Diseño UI/UX e identidad de marca',
      'Web corporativa o tienda online a medida',
      'Diseño responsive optimizado para móvil',
      'Velocidad de carga y Core Web Vitals',
      'SEO técnico desde el primer día',
      'Formularios, WhatsApp y analítica integrados',
      'Migración de webs antiguas (WordPress, Joomla...) a React y tecnologías modernas',
      'Panel para editar contenidos sin depender de nosotros',
    ],
    who: 'Empresas que necesitan una web nueva, quieren renovar una que ya se les queda corta, o buscan una tienda online que venda de verdad. También negocios que pierden clientes porque su web es lenta, no aparece en Google o no está pensada para el móvil, o que quieren dejar atrás su WordPress para pasarse a una tecnología más moderna y rápida.',
    faqs: [
      { q: '¿Cuánto se tarda en tener la web lista?', a: 'Una web corporativa suele estar lista en 2-4 semanas; una tienda online, en 4-8 según el catálogo. Te damos un calendario claro antes de empezar y cumplimos los plazos.' },
      { q: '¿Podré editarla yo mismo?', a: 'Sí. Te entregamos la web con un panel para que cambies textos, imágenes y productos sin depender de nosotros. Si lo prefieres, nos encargamos nosotros.' },
      { q: '¿La web aparece en Google?', a: 'La construimos con SEO técnico desde el primer día (velocidad, etiquetas, estructura, sitemap). El posicionamiento se trabaja después de forma continua; te lo explicamos sin tecnicismos.' },
      { q: '¿Y si ya tengo una web y quiero renovarla?', a: 'La revisamos y te decimos qué conviene aprovechar y qué mejorar. Renovar suele costar menos que empezar de cero y recupera clientes que se van por una mala experiencia.' },
      { q: '¿Podéis migrar mi web de WordPress a una tecnología moderna?', a: 'Sí. Migramos webs antiguas (WordPress, Joomla o HTML) a tecnologías actuales como React, Next.js o Vite. Conservamos tus URLs y tu posicionamiento para no perder lo ganado, y ganas velocidad, seguridad y facilidad para mantenerla.' },
      { q: '¿Puedo opinar durante el diseño?', a: 'Claro. Trabajamos contigo en cada paso: te mostramos propuestas, recogemos tus cambios y ajustamos hasta que el resultado sea exactamente lo que buscas.' },
      { q: '¿WordPress no es seguro?', a: 'El núcleo de WordPress se mantiene bien, pero la mayoría de los hackeos a webs vienen de plugins y temas desactualizados o abandonados, y WordPress es, con diferencia, la plataforma más atacada. Al migrar a React o Next.js eliminas esa superficie de ataque: no hay plugins ni temas que parchear y la web queda mucho más difícil de comprometer.' },
      { q: '¿Puedo vender por internet?', a: 'Sí. Creamos tiendas online con catálogo, carrito, pagos y gestión de pedidos, listas para vender y preparadas para crecer.' },
      { q: '¿La web será rápida en el móvil?', a: 'Sí. Optimizamos velocidad y diseño móvil para que cargue rápido en cualquier dispositivo. La mayoría de tus visitas llegarán por el móvil y hay que cuidarlas.' },
      { q: '¿Qué pasa después del lanzamiento?', a: 'Te ofrecemos mantenimiento: actualizaciones, copias de seguridad, soporte y mejoras. No te dejamos solo cuando la web está publicada.' },
    ],
    areasTitle: 'Qué incluye tu web',
    areasIntro: 'Cada proyecto es distinto, pero todas nuestras webs comparten lo esencial: claras, rápidas, pensadas para el móvil y preparadas para convertir visitas en clientes.',
    areas: [
      {
        title: 'Web corporativa a medida',
        description: 'Una web que presenta tu empresa, tus servicios y tus resultados de forma clara.',
        items: [
          'Diseño alineado con tu marca',
          'Páginas de servicios y casos de éxito',
          'Llamadas a la acción en el lugar correcto',
        ],
      },
      {
        title: 'Tiendas online',
        description: 'Catálogo, carrito, pagos y gestión de pedidos listos para vender.',
        items: [
          'Fichas de producto y categorías',
          'Pasarela de pago y envíos',
          'Panel de pedidos y clientes',
        ],
      },
      {
        title: 'Diseño responsive',
        description: 'Tu web se ve y funciona bien en móvil, tablet y ordenador.',
        items: [
          'Diseño adaptado a cada pantalla',
          'Botones y formularios fáciles de usar',
          'Experiencia cuidada en el móvil',
        ],
      },
      {
        title: 'Identidad visual y marca',
        description: 'Tu web habla de tu marca desde el primer vistazo.',
        items: [
          'Diseño alineado con tu logo y tus colores',
          'Tipografías, iconos y elementos gráficos',
          'Un estilo coherente en toda la web',
        ],
      },
      {
        title: 'Experiencia de usuario (UX)',
        description: 'Estructuramos la web para que el visitante encuentre lo que busca y avance hacia la acción.',
        items: [
          'Estructura y navegación claras',
          'Prototipado y validación del diseño',
          'Recorridos pensados para convertir',
        ],
      },
      {
        title: 'Velocidad y rendimiento',
        description: 'Una web rápida convierte más y posiciona mejor.',
        items: [
          'Optimización de imágenes y recursos',
          'Buenas puntuaciones en Core Web Vitals',
          'Hosting y caché bien configurados',
        ],
      },
      {
        title: 'SEO técnico',
        description: 'La base para que Google te entienda y te encuentre.',
        items: [
          'Estructura, etiquetas y metadatos',
          'Sitemap y configuración de Search Console',
          'URLs limpias y enlazado interno',
        ],
      },
      {
        title: 'Formularios y conversión',
        description: 'Convertimos cada visita en un contacto.',
        items: [
          'Formularios de contacto y presupuesto',
          'Botones de WhatsApp y llamada',
          'Medición con analítica desde el día uno',
        ],
      },
      {
        title: 'Integraciones',
        description: 'Conectamos tu web con las herramientas que ya usas.',
        items: [
          'CRM, email marketing y hojas de cálculo',
          'Google Analytics, Ads y Search Console',
          'Reservas, calendarios y automatizaciones',
        ],
      },
      {
        title: 'Panel de contenidos',
        description: 'Edita tu web sin depender de nosotros.',
        items: [
          'Gestor para textos, imágenes y productos',
          'Formación para tu equipo',
          'Copias de seguridad y actualizaciones',
        ],
      },
      {
        title: 'Migración y modernización',
        description: 'Pasamos tu web antigua a tecnologías modernas como React, sin perder posiciones ni contenidos. De paso, reduces los riesgos de seguridad típicos de WordPress.',
        items: [
          'Migración desde WordPress, Joomla o HTML',
          'Nueva web en React, Next.js o Vite',
          'Conservamos URLs y SEO para no perder lo ganado',
          'Menos plugins y temas vulnerables: menos superficie de ataque',
        ],
      },
      {
        title: 'Seguridad y accesibilidad',
        description: 'Webs seguras, utilizables por todos y preparadas para crecer, sin los riesgos de las plataformas más atacadas.',
        items: [
          'Certificado SSL y copias de seguridad',
          'Protección y actualizaciones periódicas',
          'Sin la superficie de ataque de los plugins de WordPress',
        ],
      },
    ],
    kpis: [
      { title: 'Velocidad de carga', description: 'Tiempo de carga y Core Web Vitals, clave para el usuario y para Google.' },
      { title: 'Conversión', description: 'Cuántas visitas se convierten en contactos, llamadas o ventas.' },
      { title: 'Posicionamiento', description: 'Posiciones en Google para las palabras clave de tu negocio.' },
      { title: 'Tráfico y origen', description: 'De dónde llegan tus visitas y qué páginas funcionan mejor.' },
    ],
    process: [
      { title: 'Reunión y objetivos', description: 'Entendemos tu negocio, tu público y qué quieres conseguir con la web.' },
      { title: 'Estructura y diseño', description: 'Definimos páginas, contenidos y diseño, y te lo mostramos antes de programar.' },
      { title: 'Desarrollo', description: 'Construimos la web con velocidad, SEO y conversión desde el primer día.' },
      { title: 'Pruebas y lanzamiento', description: 'Revisamos en todos los dispositivos, publicamos y configuramos la analítica.' },
      { title: 'Optimización y mantenimiento', description: 'Medimos resultados, mejoramos y mantenemos la web actualizada y segura.' },
    ],
  },
  {
    slug: 'marketing-digital',
    title: 'Marketing digital',
    metaTitle: 'Marketing digital para empresas en Majadahonda y Madrid | Logical Net',
    metaDescription: 'Marketing digital para captar clientes y vender más: estrategia, SEO local y nacional, Google Ads, redes sociales, email marketing, webs que convierten y analítica. En Majadahonda y Madrid.',
    description: 'Atraemos a los clientes que tu negocio necesita y los acompañamos hasta la venta con una estrategia digital clara, canales que funcionan y resultados que se miden.',
    icon: 'M2.25 18L9 11.25l4.306 4.306a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941',
    includes: [
      'Estrategia digital adaptada a tu negocio y tu presupuesto',
      'SEO local y nacional, contenidos y perfil de Google',
      'Campañas de Google Ads, Meta Ads y LinkedIn Ads',
      'Redes sociales, email marketing y automatizaciones',
      'Webs y landing pages pensadas para convertir',
      'Analítica, informes mensuales y optimización continua',
    ],
    who: 'PYMEs y empresas de Majadahonda, la Comunidad de Madrid y toda España que quieren vender más por internet y no tienen tiempo (ni ganas) de gestionar solas la web, el SEO, los anuncios y las redes. También negocios locales que necesitan que les encuentren en su zona.',
    faqs: [
      { q: '¿Cuánto se tarda en ver resultados?', a: 'El SEO es un trabajo continuo: los primeros avances suelen verse entre los 3 y los 6 meses. La publicidad puede empezar a traer leads antes, aunque las campañas necesitan unas semanas de ajuste. Lo ideal es combinar ambas cosas y empezar por lo que más sentido tenga para tu negocio.' },
      { q: '¿Cuánto tengo que invertir en publicidad?', a: 'Depende de tu sector, tu zona y los clientes que quieras conseguir. Arrancamos con un presupuesto razonable, medimos el coste por lead y escalamos solo lo que demuestra que funciona. Todo se acuerda antes de empezar, sin sorpresas.' },
      { q: '¿Puedo contratar solo una parte?', a: 'Sí. Hay quien necesita solo SEO local, quien quiere únicamente gestionar sus campañas de Google Ads y quien prefiere delegar todo el marketing. Nos adaptamos a lo que ya tienes y a lo que necesitas en cada momento.' },
      { q: '¿Cómo sé si lo que hacéis funciona?', a: 'Medimos desde el primer día. Te enviamos un informe mensual claro con leads, coste por lead, conversiones y retorno, y lo revisamos contigo para explicarte qué estamos haciendo y decidir los siguientes pasos.' },
      { q: '¿Trabajáis con empresas de fuera de Madrid?', a: 'Sí. Para reuniones y proyectos presenciales trabajamos en Majadahonda, Madrid y el resto de la Comunidad de Madrid. El marketing digital se presta a distancia, así que también acompañamos a empresas de otras zonas de España.' },
      { q: '¿Hacéis también la web o solo el marketing?', a: 'Las dos cosas. Si tu web no está preparada para convertir, coordinamos marketing y desarrollo web para que el mensaje, la página y el anuncio vayan en la misma dirección.' },
      { q: '¿Qué papel tiene la IA en vuestro trabajo?', a: 'La usamos como apoyo para acelerar tareas repetitivas, crear borradores y automatizar respuestas. Las decisiones estratégicas, la revisión final y el trato con tus clientes siguen siendo humanos.' },
    ],
    areasTitle: 'Servicios de marketing digital',
    areasIntro: 'Puedes contratar el plan completo o empezar por el canal que más te urge. Lo importante es que todo sume: cada acción tiene que acercarte a un cliente.',
    areas: [
      {
        title: 'Estrategia y plan de captación',
        description: 'Antes de lanzar campañas, entendemos tu negocio, tu competencia y a quién merece la pena dirigirse.',
        items: [
          'Análisis de tu mercado y de la competencia',
          'Definición del cliente ideal y de su recorrido de compra',
          'Plan de canales, acciones y presupuesto por fases',
        ],
      },
      {
        title: 'SEO local y nacional',
        description: 'Trabajamos para que aparezcas en Google cuando alguien de tu zona o de toda España busca lo que ofreces.',
        items: [
          'Optimización de tu ficha de Google Business Profile',
          'Palabras clave con intención de compra y contenidos útiles',
          'SEO técnico, enlazado interno, reseñas y autoridad',
        ],
      },
      {
        title: 'Google Ads, Meta Ads y LinkedIn Ads',
        description: 'Diseñamos anuncios que llegan a personas con interés real y controlamos lo que cuesta cada contacto.',
        items: [
          'Campañas en Búsqueda, Performance Max, Display y redes',
          'Segmentación precisa y presupuesto repartido por objetivos',
          'Revisión semanal, pruebas A/B y control del coste por lead',
        ],
      },
      {
        title: 'Redes sociales y contenido',
        description: 'Mantenemos tus perfiles activos y con una voz coherente, con publicaciones que informan y dan ganas de escribirte.',
        items: [
          'Calendario mensual de contenidos y publicaciones',
          'Creatividades y vídeo adaptados a cada red',
          'Publicación, respuesta a mensajes y seguimiento de comunidad',
        ],
      },
      {
        title: 'Email marketing y automatización',
        description: 'Aprovechamos a quienes ya te conocen para que vuelvan, compren o te recomienden.',
        items: [
          'Newsletter y secuencias de bienvenida',
          'Campañas de recuperación, fidelización y reactivación',
          'Segmentación de contactos y medición de aperturas y clics',
        ],
      },
      {
        title: 'Webs y landing pages que convierten',
        description: 'Si el tráfico llega a una página que no convence, el esfuerzo se pierde. Creamos páginas claras y rápidas para que el visitante dé el siguiente paso.',
        items: [
          'Páginas de servicio y landing pages de campaña',
          'Formularios, WhatsApp y llamadas bien visibles',
          'Velocidad, diseño móvil y elementos de confianza',
        ],
      },
      {
        title: 'Analítica e informes que se entienden',
        description: 'Medimos lo justo para tomar decisiones: de dónde vienen los clientes y qué cuesta conseguirlos.',
        items: [
          'Configuración de Google Analytics 4 y Search Console',
          'Seguimiento de leads, citas y ventas',
          'Informe mensual y reunión para revisar resultados',
        ],
      },
      {
        title: 'IA aplicada al marketing',
        description: 'Usamos inteligencia artificial para ahorrar tiempo en tareas repetitivas sin perder el criterio ni el trato humano.',
        items: [
          'Borradores de contenidos, anuncios y variaciones',
          'Atención automática en WhatsApp y llamadas',
          'Automatizaciones entre tu web, tu CRM y tus canales',
        ],
      },
    ],
    kpis: [
      { title: 'Leads y citas', description: 'Cuántas personas te escriben, llaman o reservan y cuántas se convierten en clientes.' },
      { title: 'Coste por lead y por venta', description: 'Lo que inviertes por conseguir cada oportunidad y cada operación.' },
      { title: 'Tasa de conversión', description: 'El porcentaje de visitantes que realizan la acción que quieres que hagan.' },
      { title: 'Retorno de la inversión', description: 'Qué ingresos y beneficios genera cada canal para decidir dónde poner el siguiente euro.' },
    ],
    process: [
      { title: 'Diagnóstico y objetivos', description: 'Revisamos tu situación actual, tus competidores y las oportunidades reales. Definimos objetivos medibles: más llamadas, más formularios o más ventas.' },
      { title: 'Estrategia y plan', description: 'Elegimos los canales y mensajes con mejor relación resultado/esfuerzo. Te presentamos el plan y el presupuesto antes de empezar.' },
      { title: 'Lanzamiento', description: 'Preparamos la web o las landing pages, configuramos el seguimiento y ponemos en marcha campañas y contenidos.' },
      { title: 'Optimización', description: 'Analizamos resultados cada semana y ajustamos inversión, palabras clave, creatividades y textos para mejorar lo que funciona y cortar lo que no.' },
      { title: 'Crecimiento', description: 'Con datos ya validados, ampliamos el presupuesto y probamos nuevos canales para escalar la captación de clientes.' },
    ],
  },
  {
    slug: 'seo-google-ads',
    title: 'SEO y Google Ads',
    metaTitle: 'SEO y Google Ads para empresas | Logical Net',
    metaDescription: 'Aparece en Google cuando te buscan: SEO local y nacional, Google Ads, palabras clave rentables y medición de resultados. Capta clientes que ya están buscando lo que vendes.',
    description: 'Te posicionamos en Google y gestionamos tus campañas de pago para que te encuentren cuando te buscan, con palabras clave rentables y resultados medidos.',
    icon: 'M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z',
    includes: [
      'Auditoría SEO y plan de posicionamiento',
      'SEO local con Google Business Profile y reseñas',
      'SEO nacional: contenidos, enlazado y SEO técnico',
      'Campañas de Google Ads: Búsqueda, Performance Max y Display',
      'Palabras clave con intención de compra',
      'Informes mensuales y optimización continua',
    ],
    who: 'Negocios y empresas que quieren que les encuentren en Google cuando alguien busca lo que ofrecen, y que quieren captar clientes sin depender solo del boca a boca. Ideal para servicios locales (Majadahonda, Madrid) y para vender en toda España.',
    faqs: [
      { q: '¿Cuánto se tarda en posicionar en Google?', a: 'El SEO es un trabajo continuo: los primeros avances suelen verse entre 3 y 6 meses, y los resultados se consolidan con constancia. Con Google Ads puedes aparecer desde el primer día, aunque las campañas necesitan unas semanas de ajuste.' },
      { q: '¿SEO o anuncios de pago?', a: 'Depende de tus objetivos y de cuánta prisa tengas. Lo ideal suele ser combinar ambos: los anuncios dan resultados rápidos y el SEO construye visibilidad que se queda. Te recomendamos por dónde empezar según tu negocio y presupuesto.' },
      { q: '¿Qué es el SEO local y por qué me interesa?', a: 'El SEO local te hace aparecer en las búsquedas de tu zona (por ejemplo, "informático en Majadahonda") y en Google Maps. Incluye tu ficha de Google Business Profile, las reseñas y las citaciones locales.' },
      { q: '¿Cuánto tengo que invertir en Google Ads?', a: 'Depende de tu sector y de lo que cueste cada clic. Arrancamos con un presupuesto razonable, medimos el coste por lead y escalamos solo lo que funciona. Todo se acuerda antes de empezar.' },
      { q: '¿Cómo sé si las campañas funcionan?', a: 'Medimos lo que importa: clics, leads, llamadas, coste por lead y ventas. Te enviamos un informe mensual claro y lo revisamos contigo.' },
      { q: '¿Trabajáis con mi presupuesto o me cobráis comisión?', a: 'Trabajamos con una tarifa clara por la gestión, y el presupuesto de publicidad es tuyo y va directo a Google. Sin comisiones ocultas ni sorpresas.' },
      { q: '¿Puedo contratar solo SEO o solo Google Ads?', a: 'Sí. Hay quien empieza solo con SEO local, quien solo quiere gestionar Google Ads y quien prefiere delegar ambos. Nos adaptamos a tu momento y a tu presupuesto.' },
    ],
    areasTitle: 'Qué hacemos por ti',
    areasIntro: 'El objetivo es uno: que te encuentren cuando te buscan y que ese clic se convierta en cliente. SEO y publicidad trabajan juntos, pero puedes empezar por lo que más te urge.',
    areas: [
      {
        title: 'Auditoría SEO',
        description: 'Analizamos tu web, tu competencia y tus oportunidades antes de tocar nada.',
        items: [
          'Revisión técnica, de contenidos y de enlaces',
          'Estudio de la competencia y de palabras clave',
          'Plan de acción priorizado por impacto',
        ],
      },
      {
        title: 'SEO local',
        description: 'Te hacemos visible en tu zona y en Google Maps.',
        items: [
          'Optimización de tu ficha de Google Business Profile',
          'Reseñas, citaciones y presencia en directorios',
          'Posicionamiento para búsquedas de tu zona',
        ],
      },
      {
        title: 'SEO nacional',
        description: 'Construimos visibilidad para vender en toda España.',
        items: [
          'Estrategia de contenidos y palabras clave',
          'Enlazado interno y autoridad de dominio',
          'SEO técnico y estructura del sitio',
        ],
      },
      {
        title: 'Google Ads (Búsqueda)',
        description: 'Apareces justo cuando alguien busca lo que vendes.',
        items: [
          'Campañas de Búsqueda con intención de compra',
          'Anuncios y extensiones optimizados',
          'Control del coste por clic y por lead',
        ],
      },
      {
        title: 'Performance Max y Display',
        description: 'Ampliamos alcance y captamos demanda con formatos visuales.',
        items: [
          'Campañas Performance Max multicanal',
          'Remarketing a quienes ya te visitaron',
          'Creatividades y segmentación por audiencias',
        ],
      },
      {
        title: 'Palabras clave rentables',
        description: 'Invertimos en las búsquedas que de verdad traen clientes.',
        items: [
          'Investigación de palabras clave con intención de compra',
          'Palabras negativas para no gastar en clics inútiles',
          'Ajustes según lo que convierte',
        ],
      },
      {
        title: 'Analítica y conversión',
        description: 'Medimos cada euro para saber qué funciona.',
        items: [
          'Configuración de GA4 y Search Console',
          'Seguimiento de leads, llamadas y ventas',
          'Optimización de páginas y de la conversión',
        ],
      },
      {
        title: 'Informes y optimización',
        description: 'Te contamos qué hacemos y decidimos juntos los siguientes pasos.',
        items: [
          'Informe mensual claro y sin tecnicismos',
          'Revisión de resultados y próximas acciones',
          'Mejora continua de campañas y posicionamiento',
        ],
      },
    ],
    kpis: [
      { title: 'Posiciones en Google', description: 'En qué posición apareces para las palabras clave de tu negocio.' },
      { title: 'Tráfico orgánico', description: 'Visitas que llegan sin pagar, desde Google y Google Maps.' },
      { title: 'Coste por lead', description: 'Lo que pagas por cada contacto o llamada generada.' },
      { title: 'Retorno de la inversión', description: 'Ingresos generados frente a lo invertido en anuncios.' },
    ],
    process: [
      { title: 'Auditoría y objetivos', description: 'Analizamos tu situación actual y definimos qué queremos conseguir: más visitas, más llamadas o más ventas.' },
      { title: 'Estrategia y plan', description: 'Elegimos palabras clave, canales y presupuesto, y te presentamos el plan antes de empezar.' },
      { title: 'Puesta en marcha', description: 'Optimizamos tu web, configuramos la medición y lanzamos las campañas.' },
      { title: 'Optimización', description: 'Revisamos resultados cada semana y ajustamos anuncios, keywords y contenidos.' },
      { title: 'Informe y escalado', description: 'Te mostramos los resultados y ampliamos lo que funciona.' },
    ],
  },
  {
    slug: 'software-a-medida',
    title: 'Software a medida',
    metaTitle: 'Software a medida para empresas | Logical Net',
    metaDescription: 'Aplicaciones, paneles de gestión y software a medida que encaja con tu forma de trabajar. Automatización, integración con tus sistemas y soporte continuo. Logical Net.',
    description: 'Desarrollamos aplicaciones, paneles de gestión y software a medida que se adapta a tu negocio, integrado con tus sistemas y listo para crecer contigo.',
    icon: 'M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9',
    includes: [
      'Análisis de necesidades y propuesta por fases',
      'Apps web, paneles de gestión e informes a medida',
      'Automatización de procesos manuales',
      'Integración con tu CRM, ERP y herramientas',
      'Presupuesto cerrado y plazos claros',
      'Soporte, evolución y mejoras continuas',
    ],
    who: 'Empresas que no encuentran una herramienta estándar que encaje con su forma de trabajar, que mantienen procesos en hojas de cálculo dispersas o que necesitan un panel propio para gestionar su negocio.',
    faqs: [
      { q: '¿Es caro un software a medida?', a: 'Depende de lo que necesites. Empezamos por lo esencial y ampliamos por fases, con presupuesto cerrado para que sepas cuánto cuesta desde el principio. Muchas veces sale más rentable que pagar licencias de herramientas que no acabas de aprovechar.' },
      { q: '¿Y si mi negocio cambia?', a: 'El software a medida se adapta: vamos añadiendo y ajustando funciones según lo necesites. No te quedas atado a lo que hace una herramienta de terceros.' },
      { q: '¿Cuánto se tarda en tenerlo listo?', a: 'Una primera versión útil puede estar funcionando en pocas semanas. Te damos plazos por fases y vas viendo resultados pronto, sin esperar meses a un proyecto gigante.' },
      { q: '¿Se integra con lo que ya uso?', a: 'Sí. Conectamos el software con tu CRM, ERP, correo, hojas de cálculo o cualquier sistema que ya uses, para no duplicar trabajo.' },
      { q: '¿Tengo que preocuparme por el mantenimiento?', a: 'No. Nos encargamos de actualizaciones, copias de seguridad y soporte, para que el software siga funcionando y evolucionando.' },
      { q: '¿De qué está hecho y es seguro?', a: 'Usamos tecnologías modernas y seguras, con control de accesos por usuario y copias de seguridad. Tus datos son tuyos y quedan protegidos.' },
      { q: '¿Por dónde empezamos?', a: 'Con una reunión para entender tu negocio y tus dolores. Te proponemos una primera fase concreta, con alcance, precio y plazo claros.' },
    ],
    areasTitle: 'Qué podemos construir',
    areasIntro: 'No vendemos una herramienta genérica: analizamos tu negocio y construimos lo que de verdad necesitas, empezando por lo que más impacto tiene.',
    areas: [
      {
        title: 'Paneles de gestión',
        description: 'Un cuadro de mando propio con los datos que necesitas, en un solo sitio.',
        items: [
          'Indicadores y métricas de tu negocio',
          'Informes y vistas por departamento',
          'Alertas cuando algo se sale de lo normal',
        ],
      },
      {
        title: 'Aplicaciones web',
        description: 'Herramientas internas o para clientes, accesibles desde el navegador.',
        items: [
          'Portales de clientes y de proveedores',
          'Apps internas de gestión y operaciones',
          'Diseño responsive para móvil y escritorio',
        ],
      },
      {
        title: 'Automatización de procesos',
        description: 'Quitamos pasos manuales y repetitivos de tu día a día.',
        items: [
          'Flujos que se disparan solos',
          'Validación y movimiento de datos',
          'Conexión entre tus sistemas',
        ],
      },
      {
        title: 'Gestión de clientes y ventas',
        description: 'Organiza tus clientes, presupuestos y seguimiento.',
        items: [
          'CRM sencillo adaptado a tu proceso',
          'Presupuestos, facturas y estado de cada cliente',
          'Seguimiento de oportunidades y recordatorios',
        ],
      },
      {
        title: 'Inventario y operaciones',
        description: 'Controla stock, pedidos y logística sin hojas sueltas.',
        items: [
          'Control de inventario en tiempo real',
          'Gestión de pedidos y envíos',
          'Informes de rotación y reposición',
        ],
      },
      {
        title: 'Integraciones y APIs',
        description: 'Conectamos tu software con las herramientas que ya usas.',
        items: [
          'Integración con CRM, ERP y contabilidad',
          'APIs y conexión con sistemas externos',
          'Sincronización automática de datos',
        ],
      },
      {
        title: 'Informes y análisis',
        description: 'Convierte tus datos en decisiones.',
        items: [
          'Informes personalizados y automáticos',
          'Exportación a Excel o PDF',
          'Cuadros de mando en tiempo real',
        ],
      },
      {
        title: 'Soporte y evolución',
        description: 'No te dejamos solo después del lanzamiento.',
        items: [
          'Actualizaciones y copias de seguridad',
          'Soporte técnico cuando lo necesites',
          'Nuevas funciones por fases',
        ],
      },
    ],
    kpis: [
      { title: 'Horas ahorradas', description: 'El tiempo que tu equipo deja de perder en tareas manuales.' },
      { title: 'Errores evitados', description: 'Fallos por introducir datos a mano que desaparecen.' },
      { title: 'Procesos automatizados', description: 'Cuántos flujos ya funcionan solos.' },
      { title: 'Retorno de la inversión', description: 'Lo que ahorras frente a lo que inviertes.' },
    ],
    process: [
      { title: 'Análisis', description: 'Entendemos tu negocio, tus procesos y qué quieres conseguir.' },
      { title: 'Propuesta por fases', description: 'Definimos alcance, precio y plazos, y empezamos por lo que más impacto tiene.' },
      { title: 'Desarrollo', description: 'Construimos la primera versión con entregas periódicas para que veas avances.' },
      { title: 'Pruebas y lanzamiento', description: 'Probamos contigo, corregimos y lo dejamos funcionando.' },
      { title: 'Soporte y evolución', description: 'Mantenemos, mejoramos y ampliamos el software según lo necesites.' },
    ],
  },
  {
    slug: 'ciberseguridad',
    title: 'Ciberseguridad',
    metaTitle: 'Ciberseguridad para empresas | Logical Net',
    metaDescription: 'Protege tu empresa de ciberataques: auditoría de seguridad, copias de seguridad, protección de datos, seguridad del correo y plan de respuesta ante incidentes. Logical Net.',
    description: 'Protegemos tu empresa de ciberataques con auditorías, copias de seguridad, protección de datos y un plan claro de respuesta ante incidentes.',
    icon: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z',
    includes: [
      'Auditoría de seguridad y diagnóstico',
      'Copias de seguridad automáticas y verificadas',
      'Protección de datos y cumplimiento RGPD',
      'Seguridad del correo y de los accesos',
      'Formación básica para tu equipo',
      'Plan de respuesta ante incidentes',
    ],
    who: 'Empresas que guardan datos de clientes y no pueden permitirse un ciberataque, que no saben si sus copias de seguridad funcionan, o que quieren cumplir el RGPD y dormir tranquilas.',
    faqs: [
      { q: '¿Soy demasiado pequeño para ser atacado?', a: 'No. Las PYMEs son el objetivo principal de muchos ataques porque suelen tener menos protección. Con medidas básicas reduces mucho el riesgo.' },
      { q: '¿Por dónde empezamos?', a: 'Con una auditoría: revisamos tu situación actual y te decimos qué conviene proteger primero, ordenado por prioridad y presupuesto.' },
      { q: '¿Mis copias de seguridad sirven de algo?', a: 'Muchas veces no se comprueban hasta que es tarde. Revisamos que se hagan bien y, sobre todo, que se puedan restaurar cuando las necesites.' },
      { q: '¿Y si ya he sufrido un ataque?', a: 'Te ayudamos a contenerlo, recuperar los sistemas y los datos, y a cerrar la vía por la que entró para que no se repita.' },
      { q: '¿Tenéis que cumplir el RGPD?', a: 'Sí. Te ayudamos a proteger los datos personales que manejas y a documentar las medidas, para cumplir la normativa sin volverte loco.' },
      { q: '¿Cómo protejo a mi equipo?', a: 'La mayoría de los ataques empiezan por un correo o un error humano. Damos formación básica y configuramos los accesos para que un despiste no lo comprometa todo.' },
      { q: '¿Cuánto cuesta protegerse?', a: 'Depende de tu tamaño y de lo que ya tengas. La auditoría te dice exactamente dónde invertir primero, sin venderte de más.' },
    ],
    areasTitle: 'Qué protegemos',
    areasIntro: 'La seguridad no es un producto que se compra una vez, sino medidas que se aplican y se mantienen. Empezamos por lo que más riesgo te quita.',
    areas: [
      {
        title: 'Auditoría de seguridad',
        description: 'Sabemos exactamente cómo estás antes de tocar nada.',
        items: [
          'Revisión de sistemas, red y accesos',
          'Detección de vulnerabilidades y riesgos',
          'Informe con prioridades y plan de acción',
        ],
      },
      {
        title: 'Copias de seguridad',
        description: 'Que tus datos estén a salvo y se puedan recuperar.',
        items: [
          'Copias automáticas y verificadas',
          'Pruebas de restauración periódicas',
          'Estrategia 3-2-1 (3 copias, 2 soportes, 1 fuera)',
        ],
      },
      {
        title: 'Protección de datos y RGPD',
        description: 'Cumple la normativa y protege los datos de tus clientes.',
        items: [
          'Clasificación y control de accesos',
          'Cifrado de datos sensibles',
          'Documentación y cumplimiento normativo',
        ],
      },
      {
        title: 'Seguridad del correo',
        description: 'El correo es la puerta de entrada más habitual.',
        items: [
          'Filtrado de spam y phishing',
          'Protección frente a suplantación',
          'Configuración segura del dominio',
        ],
      },
      {
        title: 'Accesos y contraseñas',
        description: 'Que solo entre quien debe entrar.',
        items: [
          'Autenticación en dos pasos (2FA)',
          'Gestión de contraseñas seguras',
          'Control de permisos por usuario',
        ],
      },
      {
        title: 'Seguridad de la red y WiFi',
        description: 'Protege la infraestructura de tu oficina.',
        items: [
          'Firewall y segmentación de red',
          'WiFi segura para empleados y visitas',
          'Monitorización de actividad anómala',
        ],
      },
      {
        title: 'Formación del equipo',
        description: 'Tu equipo es tu primera línea de defensa.',
        items: [
          'Píldoras de concienciación',
          'Simulaciones de phishing',
          'Buenas prácticas para el día a día',
        ],
      },
      {
        title: 'Respuesta ante incidentes',
        description: 'Un plan claro para cuando algo salga mal.',
        items: [
          'Contención y recuperación',
          'Análisis de lo ocurrido',
          'Medidas para que no se repita',
        ],
      },
    ],
    kpis: [
      { title: 'Vulnerabilidades corregidas', description: 'Riesgos detectados y resueltos en la auditoría.' },
      { title: 'Copias verificadas', description: 'Backups que se restauran correctamente cuando se prueban.' },
      { title: 'Incidentes evitados', description: 'Amenazas bloqueadas antes de causar daño.' },
      { title: 'Tiempo de recuperación', description: 'Lo que tardarías en volver a funcionar tras un incidente.' },
    ],
    process: [
      { title: 'Auditoría', description: 'Revisamos tus sistemas, tu red y tus accesos para saber cómo estás.' },
      { title: 'Plan de acción', description: 'Te proponemos medidas ordenadas por prioridad y presupuesto.' },
      { title: 'Implementación', description: 'Aplicamos copias, protecciones, accesos y configuraciones.' },
      { title: 'Formación y pruebas', description: 'Formamos a tu equipo y comprobamos que todo funciona.' },
      { title: 'Supervisión y mejora', description: 'Monitorizamos y actualizamos para mantenerte protegido.' },
    ],
  },
];
