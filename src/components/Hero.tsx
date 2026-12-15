import { useScrollAnimation } from '../hooks/useScrollAnimation';

const waveBars = [8, 16, 24, 12, 28, 20, 10, 26, 14, 8, 22, 16, 28, 12, 20, 24];

const stats = [
  { value: '20+', label: 'años de experiencia' },
  { value: '100+', label: 'proyectos entregados' },
  { value: '24/7', label: 'atención con IA' },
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

      <div ref={heroRef} className="relative max-w-6xl mx-auto px-6 pt-32 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Columna izquierda */}
          <div>
            <div className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''}`}>
              <div className="inline-flex items-center gap-2.5 border border-white/15 bg-white/[0.04] rounded-full px-4 py-1.5 mb-7">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0cf387] opacity-60" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0cf387]" />
                </span>
                <span className="text-white/80 text-xs font-semibold tracking-widest uppercase">Asistente de IA · Ya disponible</span>
              </div>
            </div>

            <h1 className={`scroll-hidden scroll-hidden-delay-1 ${isVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.06] mb-6`}>
              <span className="text-white">El asistente de IA que </span>
              <span className="bg-gradient-to-r from-[#2997ff] to-[#0cf387] bg-clip-text text-transparent">atiende, vende y trabaja por ti</span>
            </h1>

            <p className={`scroll-hidden scroll-hidden-delay-2 ${isVisible ? 'scroll-visible' : ''} text-lg sm:text-xl text-white/60 max-w-lg mb-9 leading-relaxed`}>
              Contesta tus llamadas, responde por WhatsApp y ejecuta tareas con agentes de IA. Tus clientes, siempre atendidos. Tu equipo, enfocado en crecer.
            </p>

            <div className={`scroll-hidden scroll-hidden-delay-3 ${isVisible ? 'scroll-visible' : ''} flex flex-wrap items-center gap-4 mb-12`}>
              <a
                href="/contacto"
                className="btn-accent px-7 py-3.5 rounded-full text-base font-bold transition-all duration-300 hover:shadow-lg hover:shadow-[#0cf387]/30 flex items-center gap-2"
              >
                Diagnóstico gratuito
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="https://wa.me/34601475239?text=Hola,%20me%20interesa%20el%20asistente%20de%20IA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] hover:bg-white/10 text-white px-7 py-3.5 rounded-full text-base font-semibold transition-all duration-300"
              >
                <svg className="w-5 h-5 text-[#25d366]" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                Probar el asistente
              </a>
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

          {/* Columna derecha: consola en vivo */}
          <div className={`scroll-scale ${isVisible ? 'scroll-visible' : ''} relative hidden lg:block`}>
            <div className="absolute -inset-8 bg-gradient-to-br from-[#2997ff]/25 via-transparent to-[#0cf387]/20 rounded-[2.5rem] blur-3xl" />

            <div className="relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)] overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2997ff] to-[#0cf387] flex items-center justify-center text-white font-extrabold text-sm">LN</div>
                  <div>
                    <p className="text-white text-sm font-bold leading-tight">Asistente de IA</p>
                    <p className="text-[#0cf387] text-xs flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-[#0cf387] rounded-full" /> en línea · 24/7
                    </p>
                  </div>
                </div>
                <span className="text-white/40 text-xs">En directo</span>
              </div>

              <div className="p-5 space-y-3">
                {/* Llamada */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#2997ff]/15 text-[#2997ff] flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-bold">Llamada entrante</p>
                      <p className="text-white/50 text-xs truncate">Cliente pide presupuesto</p>
                    </div>
                    <div className="flex items-end gap-[2px] h-6" aria-hidden="true">
                      {waveBars.map((h, i) => (
                        <span key={i} className="w-[3px] rounded-full bg-[#2997ff] animate-pulse" style={{ height: `${h}px`, animationDelay: `${(i % 7) * 0.12}s` }} />
                      ))}
                    </div>
                  </div>
                  <p className="text-white/60 text-xs mt-3">«Le agendo una cita con un técnico. ¿Le va bien el jueves a las 11:00?»</p>
                </div>

                {/* WhatsApp */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-full bg-[#25d366]/15 text-[#25d366] flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm font-bold">WhatsApp</p>
                      <p className="text-white/50 text-xs">Conversación en curso</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="max-w-[85%] rounded-xl rounded-bl-sm bg-white/10 px-3 py-2 text-xs text-white/80">Hola, ¿hacéis páginas web para restaurantes?</div>
                    <div className="max-w-[85%] ml-auto rounded-xl rounded-br-sm bg-[#2997ff]/20 border border-[#2997ff]/30 px-3 py-2 text-xs text-white/90">¡Hola! Sí. Cuéntame qué necesitas y te preparo una propuesta.</div>
                  </div>
                </div>

                {/* Agente */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-full bg-[#0cf387]/15 text-[#0cf387] flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" /></svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm font-bold">Agente autónomo</p>
                      <p className="text-white/50 text-xs">Tareas completadas</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-xs text-white/70">
                    {['Cita añadida al calendario', 'Lead guardado en el CRM', 'Resumen enviado a tu equipo'].map((t) => (
                      <li key={t} className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-[#0cf387] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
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
