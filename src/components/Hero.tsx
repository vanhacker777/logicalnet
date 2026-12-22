import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const stats = [
  { value: '20+', label: 'años de experiencia' },
  { value: '100+', label: 'negocios atendidos' },
  { value: '< 24h', label: 'tiempo de respuesta' },
];

const sectores = ['PYMEs', 'Autónomos', 'Comercios', 'Negocios locales'];

const soluciones = [
  { label: 'Web que atrae clientes', to: '/servicios/desarrollo-web', icon: 'M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5' },
  { label: 'Aparecer en Google', to: '/servicios/seo-google-ads', icon: 'M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z' },
  { label: 'WhatsApp que atiende solo', to: '/servicios/whatsapp-ia', icon: 'M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z' },
  { label: 'Llamadas siempre contestadas', to: '/servicios/llamadas-ia', icon: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z' },
  { label: 'Reservas y citas sin esfuerzo', to: '/servicios/agentes-autonomos', icon: 'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5' },
  { label: 'Menos tareas repetitivas', to: '/servicios/ia-automatizacion', icon: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z' },
  { label: 'Más clientes con campañas', to: '/servicios/marketing-digital', icon: 'M2.25 18L9 11.25l4.306 4.306a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941' },
  { label: 'Programa a tu medida', to: '/servicios/software-a-medida', icon: 'M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9' },
  { label: 'Soporte informático cercano', to: '/soporte', icon: 'M21.75 6.75a4.5 4.5 0 01-4.884 4.484c-1.076-.091-2.264.071-2.95.904l-7.152 8.684a2.548 2.548 0 11-3.586-3.586l8.684-7.152c.833-.686.995-1.874.904-2.95a4.5 4.5 0 016.336-4.486l-3.276 3.276a3.004 3.004 0 002.25 2.25l3.276-3.276c.256.565.398 1.192.398 1.852z' },
  { label: 'Protege tu negocio', to: '/servicios/ciberseguridad', icon: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z' },
];

export default function Hero() {
  const { ref: heroRef, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#05070d]">
      {/* Fondo */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(41,151,255,0.16),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(12,243,135,0.10),transparent_50%)]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#05070d]" />
      </div>

      <div ref={heroRef} className="relative max-w-6xl mx-auto px-6 pt-32 pb-24 w-full">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Columna izquierda */}
          <div>
            <div className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''}`}>
              <div className="inline-flex items-center gap-2.5 border border-white/15 bg-white/[0.04] rounded-full px-4 py-1.5 mb-7">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0cf387] opacity-60" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0cf387]" />
                </span>
                <span className="text-white/80 text-xs font-semibold tracking-widest uppercase">Para PYMEs, autónomos y pequeños negocios</span>
              </div>
            </div>

            <h1 className={`scroll-hidden scroll-hidden-delay-1 ${isVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.06] mb-6`}>
              <span className="text-white">Llena tu negocio de clientes: </span>
              <span className="bg-gradient-to-r from-[#2997ff] to-[#0cf387] bg-clip-text text-transparent">un agente de IA que atiende, agenda y capta 24/7</span>
            </h1>

            <p className={`scroll-hidden scroll-hidden-delay-2 ${isVisible ? 'scroll-visible' : ''} text-lg sm:text-xl text-white/60 max-w-lg mb-9 leading-relaxed`}>
              Soporte informático, web y un agente de IA para PYMEs, autónomos y pequeños negocios: consigue más clientes, atiende mejor y ahorra tiempo. Soluciones sencillas, explicadas sin tecnicismos y con resultados que se notan.
            </p>

            <div className={`scroll-hidden scroll-hidden-delay-3 ${isVisible ? 'scroll-visible' : ''} flex flex-wrap items-center gap-4 mb-5`}>
              <a
                href="/contacto"
                className="btn-accent px-7 py-3.5 rounded-full text-base font-bold transition-all duration-300 hover:shadow-lg hover:shadow-[#0cf387]/30 flex items-center gap-2"
              >
                Quiero más clientes
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="https://wa.me/34601475239?text=Hola,%20tengo%20un%20negocio%20y%20me%20gustar%C3%ADa%20saber%20c%C3%B3mo%20me%20pod%C3%A9is%20ayudar"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] hover:bg-white/10 text-white px-7 py-3.5 rounded-full text-base font-semibold transition-all duration-300"
              >
                <svg className="w-5 h-5 text-[#25d366]" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                Cuéntanos tu caso
              </a>
            </div>

            <div className={`scroll-hidden scroll-hidden-delay-3 ${isVisible ? 'scroll-visible' : ''} flex flex-wrap items-center gap-3 mb-8`}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0cf387]/30 bg-[#0cf387]/10 px-4 py-1.5 text-sm font-bold text-[#0cf387]">
                Desde 199 €/mes
              </span>
              <span className="text-white/50 text-sm">Sin permanencia · Diagnóstico gratuito</span>
            </div>

            <div className={`scroll-hidden scroll-hidden-delay-3 ${isVisible ? 'scroll-visible' : ''} flex flex-wrap items-center gap-2 mb-10`}>
              <span className="text-white/40 text-xs font-bold tracking-widest uppercase mr-1">Especialistas en</span>
              {sectores.map((s) => (
                <span key={s} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-white/75">
                  {s}
                </span>
              ))}
            </div>

            <div className={`scroll-hidden scroll-hidden-delay-4 ${isVisible ? 'scroll-visible' : ''} flex items-center gap-8`}>
              {stats.map((s, i) => (
                <div key={s.value} className="flex items-center gap-8">
                  {i > 0 && <div className="w-px h-10 bg-white/15" />}
                  <div>
                    <span className="text-3xl font-extrabold text-white">{s.value}</span>
                    <span className="block text-sm text-white/50 leading-tight">{s.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Columna derecha: asistente de IA */}
          <div className={`scroll-scale ${isVisible ? 'scroll-visible' : ''} relative hidden lg:block`}>
            <div className="absolute -inset-8 bg-gradient-to-br from-[#2997ff]/25 via-transparent to-[#0cf387]/20 rounded-[2.5rem] blur-3xl" />

            <div className="relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)] overflow-hidden">
              <div className="relative">
                <img
                  src="/hero-negocio.jpg"
                  alt="Negocio con una pantalla mostrando la entrada de mensajes de WhatsApp"
                  className="w-full h-[560px] object-cover object-[center_30%]"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070d] via-[#05070d]/35 to-[#05070d]/10" />

                <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#05070d]/70 backdrop-blur px-4 py-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0cf387] opacity-60" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0cf387]" />
                  </span>
                  <span className="text-white/90 text-xs font-semibold tracking-widest uppercase">Asistente IA · 24/7</span>
                </div>

                {/* Pantalla con la entrada de WhatsApp */}
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-[#0b141a] shadow-2xl overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 bg-[#075e54]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#25d366] flex items-center justify-center shrink-0">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                      </div>
                      <div>
                        <p className="text-white text-sm font-bold leading-tight">WhatsApp · Tu negocio</p>
                        <p className="text-white/70 text-[10px]">2 mensajes nuevos</p>
                      </div>
                    </div>
                    <span className="flex items-center gap-1.5 text-[11px] text-[#25d366] font-semibold">
                      <span className="w-1.5 h-1.5 bg-[#25d366] rounded-full animate-pulse" /> en directo
                    </span>
                  </div>
                  <div className="p-3.5 space-y-2 bg-[#0b141a]">
                    <div className="flex gap-2">
                      <div className="w-7 h-7 rounded-full bg-white/10 text-white/70 text-[10px] flex items-center justify-center font-bold shrink-0">MC</div>
                      <div className="max-w-[82%] rounded-xl rounded-tl-sm bg-[#202c33] px-3 py-2 text-xs text-[#e9edef]">
                        Hola, ¿tenéis mesa para 4 esta noche?
                        <span className="block text-[9px] text-white/35 mt-1">20:14 · nuevo</span>
                      </div>
                    </div>
                    <div className="max-w-[88%] ml-auto rounded-xl rounded-tr-sm bg-[#005c4b] px-3 py-2 text-xs text-white">
                      ¡Hola Marta! Sí, a las 21:00. Te la reservo ahora mismo.
                      <span className="block text-[9px] text-white/50 mt-1">20:14 · respondido solo</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-7 h-7 rounded-full bg-white/10 text-white/70 text-[10px] flex items-center justify-center font-bold shrink-0">JL</div>
                      <div className="max-w-[82%] rounded-xl rounded-tl-sm bg-[#202c33] px-3 py-2 text-xs text-[#e9edef]">
                        ¿A qué hora cerráis hoy?
                        <span className="block text-[9px] text-white/35 mt-1">20:15 · nuevo</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Soluciones */}
        <div className={`scroll-hidden scroll-hidden-delay-4 ${isVisible ? 'scroll-visible' : ''} mt-16 pt-8 border-t border-white/10`}>
          <p className="text-white/40 text-[11px] font-bold tracking-widest uppercase mb-5">Soluciones para tu negocio</p>
          <ul className="flex flex-wrap gap-2.5">
            {soluciones.map((s) => (
              <li key={s.label}>
                <Link to={s.to} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] px-3.5 py-2 text-xs text-white/70 hover:text-white transition-colors duration-300">
                  <svg className="w-3.5 h-3.5 text-[#2997ff] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
                  </svg>
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/40 text-[10px] font-bold tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 border border-white/20 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-[#2997ff] rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
