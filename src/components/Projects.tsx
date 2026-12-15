import { useScrollAnimation } from '../hooks/useScrollAnimation';

export interface Project {
  title: string;
  url?: string;
  description: string;
  sector: string;
  date: string; // 'YYYY-MM-DD', used to sort and to show the year
  image?: string;
  reto?: string;
  solucion?: string;
  resultados?: { metric: string; label: string }[];
  gradient: string;
  border: string;
  highlight?: boolean;
  tags: string[];
}

// One entry per client project. Ordered by creation date, newest first.
export const projects: Project[] = [
  {
    title: 'RUV INGENIERIA',
    description: 'Consultoría técnica y web de ingeniería estructural.',
    sector: 'Ingeniería civil',
    date: '2026-07-30',
    gradient: 'from-slate-600/20 to-indigo-600/20',
    border: 'border-slate-500/20',
    tags: ['Ingeniería', 'Web corporativa'],
  },
  {
    title: 'MAJADAHONDA MEETINGS',
    description: 'Portal de encuentros profesionales y eventos en Majadahonda.',
    sector: 'Eventos',
    date: '2026-06-03',
    gradient: 'from-blue-600/20 to-indigo-700/20',
    border: 'border-blue-500/20',
    tags: ['Eventos', 'Networking'],
  },
  {
    title: 'ISUAREZ',
    description: 'Desarrollo web corporativo y presencia digital.',
    sector: 'Servicios profesionales',
    date: '2026-05-18',
    gradient: 'from-slate-600/20 to-indigo-600/20',
    border: 'border-slate-500/20',
    tags: ['Web corporativa', 'Marca'],
  },
  {
    title: 'PLAYABLANCA CLEANING',
    url: 'playablancacleaning.com',
    description: 'Web corporativa para empresa de limpieza en Playa Blanca, Lanzarote.',
    sector: 'Limpieza y mantenimiento',
    date: '2025-11-28',
    gradient: 'from-green-600/20 to-teal-600/20',
    border: 'border-green-500/20',
    tags: ['Limpieza', 'Web corporativa'],
  },
  {
    title: 'VILLAS PLAYA BLANCA',
    url: 'villasplayablanca.es',
    description: 'Portal de gestión y alquiler de villas en Lanzarote.',
    sector: 'Turismo y alquiler vacacional',
    date: '2025-10-27',
    gradient: 'from-cyan-600/20 to-sky-700/20',
    border: 'border-cyan-500/20',
    tags: ['Turismo', 'Alquiler vacacional'],
  },
  {
    title: 'SALVAESCALERAS MADRID',
    description: 'Web orientada a SEO local y captación de leads en Madrid.',
    sector: 'Accesibilidad y movilidad',
    date: '2025-09-25',
    gradient: 'from-green-600/20 to-teal-600/20',
    border: 'border-green-500/20',
    tags: ['SEO local', 'Captación de leads'],
  },
  {
    title: 'INFOMARINE',
    url: 'infomarine.es',
    description: 'Plataforma de información y servicios náuticos.',
    sector: 'Náutica',
    date: '2025-09-01',
    gradient: 'from-cyan-600/20 to-sky-700/20',
    border: 'border-cyan-500/20',
    tags: ['Náutica', 'Servicios'],
  },
  {
    title: 'RESTAURANTE ONECA',
    description: 'Web de restaurante, carta digital y reservas.',
    sector: 'Hostelería',
    date: '2025-02-02',
    gradient: 'from-amber-600/20 to-yellow-500/20',
    border: 'border-amber-500/20',
    tags: ['Restaurante', 'Reservas'],
  },
  {
    title: 'SIN MOCHILA',
    url: 'sinmochila.es',
    description: 'Centro de psicología acreditado en Las Rozas.',
    sector: 'Salud · Psicología',
    date: '2024-08-01',
    image: '/img-office.jpg',
    reto: 'El centro necesitaba una web cercana y profesional que apareciera cuando alguien busca un psicólogo en Las Rozas.',
    solucion: 'Desarrollamos una web clara con los servicios, el equipo y un sistema de citas, con posicionamiento local en Las Rozas.',
    resultados: [
      { metric: 'Las Rozas', label: 'posicionado en búsquedas locales' },
    ],
    gradient: 'from-green-600/20 to-teal-600/20',
    border: 'border-green-500/20',
    tags: ['Salud', 'Psicología'],
  },
  {
    title: 'ACP-SOLAR',
    url: 'acp-solar.com',
    description: 'Web con app de control de clientes y área privada para gestión de energía solar.',
    sector: 'Energía solar',
    date: '2024-04-01',
    image: '/img-dashboard.jpg',
    reto: 'ACP Solar gestionaba clientes e instalaciones con hojas de cálculo y llamadas, sin un sitio donde el cliente pudiera seguir el estado de su proyecto.',
    solucion: 'Creamos una web con área privada y una app de control de clientes: cada cliente consulta su instalación y el equipo organiza proyectos, documentos y avisos desde un único panel.',
    resultados: [
      { metric: '1', label: 'panel único para clientes y proyectos' },
      { metric: '24/7', label: 'consulta del estado de cada instalación' },
    ],
    gradient: 'from-amber-600/20 to-yellow-500/20',
    border: 'border-amber-500/20',
    highlight: true,
    tags: ['App clientes', 'Área privada', 'Control de proyectos'],
  },
  {
    title: 'KONG SPIIRIT',
    description: 'Desarrollo de marca y plataforma online.',
    sector: 'Retail · Bebidas',
    date: '2024-03-06',
    gradient: 'from-rose-600/20 to-pink-700/20',
    border: 'border-rose-500/20',
    tags: ['Marca', 'Ecommerce'],
  },
  {
    title: 'SEINMA',
    description: 'Soporte de sistemas, infraestructura y consultoría.',
    sector: 'Servicios IT',
    date: '2024-01-19',
    gradient: 'from-purple-600/20 to-violet-700/20',
    border: 'border-purple-500/20',
    tags: ['IT', 'Infraestructura'],
  },
  {
    title: 'INVERSO GROUP',
    description: 'Grupo empresarial y servicios corporativos.',
    sector: 'Consultoría e inversión',
    date: '2023-11-02',
    gradient: 'from-slate-600/20 to-indigo-600/20',
    border: 'border-slate-500/20',
    tags: ['Corporativo', 'Consultoría'],
  },
  {
    title: 'MRG COMUNICACION',
    description: 'Colaboración técnica, desarrollo web y soporte IT.',
    sector: 'Comunicación y marketing',
    date: '2023-10-02',
    gradient: 'from-blue-600/20 to-indigo-700/20',
    border: 'border-blue-500/20',
    tags: ['Marketing', 'Desarrollo web'],
  },
  {
    title: 'VCAM SECURITY',
    description: 'Instalación de sistemas CCTV, seguridad y web corporativa.',
    sector: 'Seguridad electrónica',
    date: '2023-06-30',
    gradient: 'from-red-600/20 to-orange-600/20',
    border: 'border-red-500/20',
    tags: ['CCTV', 'Videovigilancia'],
  },
  {
    title: 'INMOPLUS',
    description: 'Gestión y portal de propiedades inmobiliarias.',
    sector: 'Inmobiliaria',
    date: '2023-06-08',
    gradient: 'from-amber-600/20 to-yellow-500/20',
    border: 'border-amber-500/20',
    tags: ['Inmobiliaria', 'Portal'],
  },
  {
    title: 'JUEPEO',
    description: 'Proyecto web y branding digital.',
    sector: 'Ocio · Entretenimiento',
    date: '2023-06-01',
    gradient: 'from-rose-600/20 to-pink-700/20',
    border: 'border-rose-500/20',
    tags: ['Ocio', 'Branding'],
  },
  {
    title: 'MAESN SEGURO',
    description: 'Soluciones digitales para el sector asegurador.',
    sector: 'Correduría de seguros',
    date: '2023-06-01',
    gradient: 'from-blue-600/20 to-indigo-700/20',
    border: 'border-blue-500/20',
    tags: ['Seguros', 'Correduría'],
  },
  {
    title: 'POVEDA MENDEZ',
    description: 'Presencia digital corporativa.',
    sector: 'Despacho profesional',
    date: '2023-06-01',
    gradient: 'from-slate-600/20 to-indigo-600/20',
    border: 'border-slate-500/20',
    tags: ['Corporativo', 'Web'],
  },
  {
    title: 'SMART INVESTOR ACADEMY SL',
    description: 'Academia online de inversión y educación financiera.',
    sector: 'Formación financiera · EdTech',
    date: '2023-06-01',
    gradient: 'from-purple-600/20 to-violet-700/20',
    border: 'border-purple-500/20',
    tags: ['EdTech', 'Inversión'],
  },
  {
    title: 'TERRANOVA',
    description: 'Desarrollo web y posicionamiento digital.',
    sector: 'Inmobiliaria · Retail',
    date: '2023-06-01',
    gradient: 'from-amber-600/20 to-yellow-500/20',
    border: 'border-amber-500/20',
    tags: ['Inmobiliaria', 'SEO'],
  },
  {
    title: 'TU REVISTA',
    description: 'Publicación digital y gestión de contenidos.',
    sector: 'Medios digitales',
    date: '2023-06-01',
    gradient: 'from-blue-600/20 to-indigo-700/20',
    border: 'border-blue-500/20',
    tags: ['Editorial', 'CMS'],
  },
  {
    title: 'WWIPROCAT',
    description: 'Plataforma web corporativa.',
    sector: 'Industria',
    date: '2023-06-01',
    gradient: 'from-slate-600/20 to-indigo-600/20',
    border: 'border-slate-500/20',
    tags: ['Industrial', 'Web'],
  },
  {
    title: 'MISEGURO',
    description: 'Plataforma de comparación y gestión de pólizas.',
    sector: 'Seguros',
    date: '2023-05-06',
    gradient: 'from-blue-600/20 to-indigo-700/20',
    border: 'border-blue-500/20',
    tags: ['Seguros', 'Comparador'],
  },
  {
    title: 'DYNAMIC-PARTNERS',
    url: 'dynamic-partners.es',
    description: 'Gestión integral de eventos y experiencias corporativas.',
    sector: 'Eventos corporativos',
    date: '2023-03-01',
    image: '/img-team.jpg',
    reto: 'Dynamic Partners organizaba eventos de empresa sin un sistema que unificara inscripciones, agenda y comunicación con los asistentes.',
    solucion: 'Diseñamos una plataforma integral de gestión de eventos: inscripciones, agenda, comunicación con asistentes y panel de control para el equipo.',
    resultados: [
      { metric: '1', label: 'plataforma para todo el evento' },
      { metric: 'Menos', label: 'gestión manual y duplicidades' },
    ],
    gradient: 'from-blue-600/20 to-indigo-700/20',
    border: 'border-blue-500/20',
    tags: ['Eventos', 'Corporate'],
  },
  {
    title: 'EFFEKT SECURITY',
    url: 'effektsecurity.com',
    description: 'Seguridad integral con más de 20 años de experiencia.',
    sector: 'Seguridad',
    date: '2023-01-15',
    image: '/img-cyber.jpg',
    reto: 'Effekt Security necesitaba una web a la altura de sus más de 20 años de experiencia, que transmitiera confianza y captara nuevos clientes.',
    solucion: 'Creamos una web corporativa con imagen sólida, secciones de servicios claras y formularios de contacto, optimizada para buscadores.',
    resultados: [
      { metric: '20+ años', label: 'de experiencia, ahora visibles online' },
    ],
    gradient: 'from-red-600/20 to-orange-600/20',
    border: 'border-red-500/20',
    tags: ['Seguridad', 'Integral'],
  },
  {
    title: 'COMPUTERMANIA.ES',
    url: 'computermania.es',
    description: 'Servicio técnico de ordenadores y recuperación de datos.',
    sector: 'Servicio técnico IT',
    date: '2022-05-01',
    image: '/img-tech.jpg',
    reto: 'Computermania necesitaba una web que explicara sus servicios de reparación y recuperación de datos y recibiera presupuestos online.',
    solucion: 'Creamos una web de servicios con secciones claras de reparación, recuperación de datos y un formulario de presupuesto.',
    resultados: [
      { metric: 'Más', label: 'solicitudes de presupuesto online' },
    ],
    gradient: 'from-purple-600/20 to-violet-700/20',
    border: 'border-purple-500/20',
    tags: ['IT', 'Soporte'],
  },
];

export default function Projects() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation(0.1);

  return (
    <section id="proyectos" className="py-32 relative" style={{background: 'linear-gradient(180deg, #ffffff 0%, #f5f7fa 50%, #ffffff 100%)'}}>
      <div className="max-w-6xl mx-auto px-6">
        <div ref={titleRef} className="text-center mb-20">
          <span className={`scroll-hidden ${titleVisible ? 'scroll-visible' : ''} text-brand text-sm font-bold tracking-widest uppercase`}>
            Portfolio
          </span>
          <h2 className={`scroll-hidden scroll-hidden-delay-1 ${titleVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mt-4 tracking-tight`}>
            Qué creamos
          </h2>
        </div>

        <div ref={gridRef} className={`scroll-hidden ${gridVisible ? 'scroll-visible' : ''} grid sm:grid-cols-2 gap-6 mb-12`}>
          {projects.map((project, index) => (
            <div
              key={index}
              className={`glass-card-light rounded-2xl p-8 hover:border-brand/20 transition-all duration-300 group cursor-pointer ${
                project.highlight ? 'ring-1 ring-amber-500/30' : ''
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} border ${project.border} flex items-center justify-center`}>
                  <svg className="w-5 h-5 text-body" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                  </svg>
                </div>
                {project.highlight && (
                  <span className="bg-amber-500/15 border border-amber-500/25 text-amber-400 text-xs px-2.5 py-0.5 rounded-full font-medium">
                    Destacado
                  </span>
                )}
              </div>
              {project.url && <span className="text-body/80 text-sm">{project.url}</span>}
              <h3 className="text-xl font-bold text-ink mt-1 mb-2">{project.title}</h3>
              <p className="text-body text-sm leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-gray-100 border border-gray-200 text-body px-2.5 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={`scroll-hidden ${gridVisible ? 'scroll-visible' : ''} text-center`}>
          <a
            href="/portfolio"
            className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 border border-gray-200 text-ink px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300"
          >
            Ver todo
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
