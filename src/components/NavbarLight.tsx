import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { serviciosSoporte } from '../data/soporte';

const soporteResumen: Record<string, string> = {
  'servidores-nube': 'Todo funcionando sin preocupaciones',
  'servidores-fisicos': 'Instalación y reparación',
  'nas-synology': 'Archivos compartidos y a salvo',
  'correo-nube': 'Correo profesional con tu nombre',
  'redes-wifi-empresa': 'WiFi que llega a todas partes',
  'mantenimiento-informatico': 'Cuidado continuado de tus equipos',
};

const serviciosGenerales = [
  { label: 'Ahorrar tiempo', slug: 'ia-automatizacion', text: 'Lo repetitivo se hace solo' },
  { label: 'Llamadas atendidas', slug: 'llamadas-ia', text: 'Nunca pierdas una llamada' },
  { label: 'WhatsApp que atiende', slug: 'whatsapp-ia', text: 'Responde y toma reservas' },
  { label: 'Reservas y citas', slug: 'agentes-autonomos', text: 'Agenda y avisos automáticos' },
  { label: 'Web para tu negocio', slug: 'desarrollo-web', text: 'Atrae y convierte clientes' },
  { label: 'Más clientes', slug: 'marketing-digital', text: 'Campañas y redes para tu zona' },
  { label: 'Aparecer en Google', slug: 'seo-google-ads', text: 'Que te encuentren primero' },
  { label: 'Programas a medida', slug: 'software-a-medida', text: 'Herramientas hechas para ti' },
  { label: 'Proteger tu negocio', slug: 'ciberseguridad', text: 'Datos y copias seguras' },
];

const empresaLinks = [
  { label: 'Conócenos', href: '/sobre-nosotros', img: '/img-team.jpg' },
  { label: 'Proyectos realizados', href: '/portfolio', img: '/img-dashboard.jpg' },
  { label: 'Precios', href: '/precios', img: '/img-analytics.jpg' },
  { label: 'Consejos', href: '/blog', img: '/img-ai-brain.jpg' },
  { label: 'Preguntas frecuentes', href: '/faq', img: '/img-office.jpg' },
  { label: 'Contacto', href: '/contacto', img: '/img-team-collab.jpg' },
];

type Menu = 'servicios' | 'soporte' | 'empresa' | null;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function MenuLink({ to, label, text, img }: { to: string; label: string; text?: string; img?: string }) {
  return (
    <Link to={to} className="group flex items-center gap-3 rounded-2xl p-2.5 hover:bg-surface transition-colors">
      {img && <img src={img} alt="" className="w-12 h-12 rounded-xl object-cover shrink-0" loading="lazy" />}
      <span>
        <span className="block text-sm font-bold text-ink group-hover:text-brand transition-colors">{label}</span>
        {text && <span className="block text-xs text-body">{text}</span>}
      </span>
    </Link>
  );
}

function MenuTitle({ children }: { children: string }) {
  return <p className="text-brand text-xs font-bold tracking-widest uppercase px-2.5 mb-2">{children}</p>;
}

// Floating pill header of the site, with drop-down menus on large screens.
export default function NavbarLight() {
  const [menu, setMenu] = useState<Menu>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    check();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(null); };
    window.addEventListener('resize', check);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('resize', check);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const close = () => { setMenu(null); setMobileOpen(false); };

  const items: { key: Menu; label: string }[] = [
    { key: 'servicios', label: 'Soluciones' },
    { key: 'soporte', label: 'Soporte' },
    { key: 'empresa', label: 'Conócenos' },
  ];

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4" onMouseLeave={() => setMenu(null)}>
      <nav className="mx-auto max-w-6xl h-16 rounded-full bg-[#0a1120]/90 backdrop-blur-xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.45)] pl-5 pr-2 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center shrink-0" onClick={close}>
          <img src="/logo.png" alt="Logical Net" className="h-9 w-auto brightness-0 invert" />
        </Link>

        {isDesktop && (
          <ul className="flex items-center gap-2">
            {items.map((item, i) => (
              <li key={item.label + i}>
                <button
                  type="button"
                  onMouseEnter={() => setMenu(item.key)}
                  onFocus={() => setMenu(item.key)}
                  onClick={() => setMenu(menu === item.key ? null : item.key)}
                  aria-expanded={menu === item.key}
                  aria-haspopup="true"
                  className={`flex items-center gap-1.5 text-sm font-bold rounded-full px-4 py-2 transition-colors ${menu === item.key ? 'text-brand bg-surface' : 'text-ink hover:text-brand'}`}
                >
                  {item.label}
                  <Chevron open={menu === item.key} />
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="tel:+34601475239"
            className="hidden xl:inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-brand transition-colors px-3 py-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            601 475 239
          </a>

          <Link
            to="/contacto"
            onClick={close}
            className="btn-accent px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 hover:shadow-lg hover:shadow-accent/40"
          >
            Hablemos
          </Link>

          {!isDesktop && (
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
              className="w-11 h-11 rounded-full bg-surface text-ink flex items-center justify-center"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          )}
        </div>
      </nav>

      {isDesktop && menu === 'soporte' && (
        <div className="mx-auto max-w-6xl mt-2 rounded-3xl bg-[#0a1120] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.5)] p-6 grid grid-cols-[1.35fr_1fr] gap-6">
          <div>
            <MenuTitle>Soporte informático</MenuTitle>
            <ul>
              {serviciosSoporte.map((s) => (
                <li key={s.slug}><MenuLink to={`/soporte/${s.slug}`} label={s.title} text={soporteResumen[s.slug]} /></li>
              ))}
            </ul>
            <Link to="/soporte" onClick={close} className="inline-block text-brand text-sm font-bold px-2.5 mt-2 hover:underline">Ver todo el soporte →</Link>
          </div>
          <Link to="/soporte" onClick={close} className="group relative rounded-2xl overflow-hidden min-h-[300px]">
            <img src="/img-team-collab.jpg" alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            <span className="absolute inset-0 bg-gradient-to-t from-[#0a1b57]/85 to-transparent" />
            <span className="absolute bottom-4 left-4 text-white font-extrabold">Soporte cercano para tu negocio</span>
          </Link>
        </div>
      )}

      {isDesktop && menu === 'servicios' && (
        <div className="mx-auto max-w-6xl mt-2 rounded-3xl bg-[#0a1120] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.5)] p-6 grid grid-cols-[1.35fr_1fr] gap-6">
          <div>
            <MenuTitle>Soluciones</MenuTitle>
            <ul className="grid grid-cols-2 gap-x-4">
              {serviciosGenerales.map((s) => (
                <li key={s.slug}><MenuLink to={`/servicios/${s.slug}`} label={s.label} text={s.text} /></li>
              ))}
            </ul>
            <Link to="/servicios" onClick={close} className="inline-block text-brand text-sm font-bold px-2.5 mt-2 hover:underline">Ver todas las soluciones →</Link>
          </div>
          <Link to="/servicios" onClick={close} className="group relative rounded-2xl overflow-hidden min-h-[300px]">
            <img src="/img-ai-brain.jpg" alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            <span className="absolute inset-0 bg-gradient-to-r from-[#0a1b57]/85 to-transparent" />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white font-extrabold">Más clientes, menos tareas</span>
          </Link>
        </div>
      )}

      {isDesktop && menu === 'empresa' && (
        <div className="mx-auto max-w-6xl mt-2 flex justify-end">
          <div className="w-80 rounded-3xl bg-[#0a1120] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.5)] p-4">
            <MenuTitle>Conócenos</MenuTitle>
            <ul>
              {empresaLinks.map((l) => (
                <li key={l.href}><MenuLink to={l.href} label={l.label} img={l.img} /></li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {mobileOpen && !isDesktop && (
        <div className="mx-auto max-w-6xl mt-2 rounded-3xl bg-[#0a1120] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-4 max-h-[75vh] overflow-y-auto">
          <MenuTitle>Soporte informático</MenuTitle>
          <ul className="mb-3">
            {serviciosSoporte.map((s) => (
              <li key={s.slug} className="border-b border-line last:border-b-0">
                <Link to={`/soporte/${s.slug}`} onClick={close} className="block py-3 text-base font-bold text-ink hover:text-brand transition-colors">{s.title}</Link>
              </li>
            ))}
          </ul>
          <MenuTitle>Soluciones</MenuTitle>
          <ul className="mb-3">
            {serviciosGenerales.map((s) => (
              <li key={s.slug} className="border-b border-line last:border-b-0">
                <Link to={`/servicios/${s.slug}`} onClick={close} className="block py-3 text-base font-bold text-ink hover:text-brand transition-colors">{s.label}</Link>
              </li>
            ))}
          </ul>
          <MenuTitle>Conócenos</MenuTitle>
          <ul className="mb-2">
            {empresaLinks.map((l) => (
              <li key={l.href} className="border-b border-line last:border-b-0">
                <Link to={l.href} onClick={close} className="block py-3 text-base font-bold text-ink hover:text-brand transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
          <a href="tel:+34601475239" className="flex items-center gap-2 py-3 text-base font-bold text-ink hover:text-brand transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            601 475 239
          </a>
        </div>
      )}
    </header>
  );
}
