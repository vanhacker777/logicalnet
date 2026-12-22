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

const soporteIconos: Record<string, string> = {
  'servidores-nube': 'M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z',
  'servidores-fisicos': 'M21.75 17.25v-.228a4.5 4.5 0 00-.12-1.03l-2.268-9.64a3.375 3.375 0 00-3.285-2.602H7.923a3.375 3.375 0 00-3.285 2.602l-2.268 9.64a4.5 4.5 0 00-.12 1.03v.228m19.5 0a3 3 0 01-3 3H5.25a3 3 0 01-3-3m19.5 0a3 3 0 00-3-3H5.25a3 3 0 00-3 3m16.5 0h.008v.008h-.008v-.008zm-3 0h.008v.008h-.008v-.008z',
  'nas-synology': 'M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 5.625c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125',
  'correo-nube': 'M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75',
  'redes-wifi-empresa': 'M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z',
  'mantenimiento-informatico': 'M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z',
};

const serviciosGenerales = [
  { label: 'Ahorrar tiempo', slug: 'ia-automatizacion', text: 'Lo repetitivo se hace solo', icon: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z' },
  { label: 'Llamadas atendidas', slug: 'llamadas-ia', text: 'Nunca pierdas una llamada', icon: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z' },
  { label: 'WhatsApp que atiende', slug: 'whatsapp-ia', text: 'Responde y toma reservas', icon: 'M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z' },
  { label: 'Reservas y citas', slug: 'agentes-autonomos', text: 'Agenda y avisos automáticos', icon: 'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5' },
  { label: 'Web para tu negocio', slug: 'desarrollo-web', text: 'Atrae y convierte clientes', icon: 'M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5' },
  { label: 'Más clientes', slug: 'marketing-digital', text: 'Campañas y redes para tu zona', icon: 'M2.25 18L9 11.25l4.306 4.306a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941' },
  { label: 'Aparecer en Google', slug: 'seo-google-ads', text: 'Que te encuentren primero', icon: 'M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z' },
  { label: 'Programas a medida', slug: 'software-a-medida', text: 'Herramientas hechas para ti', icon: 'M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9' },
  { label: 'Proteger tu negocio', slug: 'ciberseguridad', text: 'Datos y copias seguras', icon: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z' },
];

const empresaLinks = [
  { label: 'Conócenos', href: '/sobre-nosotros', icon: 'M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z' },
  { label: 'Proyectos realizados', href: '/portfolio', icon: 'M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z' },
  { label: 'Precios', href: '/precios', icon: 'M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3zM6 6h.008v.008H6V6z' },
  { label: 'Consejos', href: '/blog', icon: 'M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z' },
  { label: 'Preguntas frecuentes', href: '/faq', icon: 'M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z' },
  { label: 'Contacto', href: '/contacto', icon: 'M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z' },
];

type Menu = 'servicios' | 'soporte' | 'empresa' | null;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function MenuLink({ to, label, text, icon, onClick }: { to: string; label: string; text?: string; icon?: string; onClick?: () => void }) {
  return (
    <Link to={to} onClick={onClick} className="group flex items-center gap-3 rounded-2xl p-2.5 hover:bg-surface transition-colors">
      {icon && (
        <span className="w-9 h-9 rounded-xl bg-brand/10 border border-brand/15 text-brand flex items-center justify-center shrink-0 group-hover:bg-brand/20 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
          </svg>
        </span>
      )}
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
    <header className="fixed top-12 inset-x-0 z-50 px-4" onMouseLeave={() => setMenu(null)}>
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
                <li key={s.slug}><MenuLink to={`/soporte/${s.slug}`} label={s.title} text={soporteResumen[s.slug]} icon={soporteIconos[s.slug]} onClick={close} /></li>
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
                <li key={s.slug}><MenuLink to={`/servicios/${s.slug}`} label={s.label} text={s.text} icon={s.icon} onClick={close} /></li>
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
                <li key={l.href}><MenuLink to={l.href} label={l.label} icon={l.icon} onClick={close} /></li>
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
