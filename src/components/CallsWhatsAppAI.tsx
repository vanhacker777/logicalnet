import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const features = [
  {
    title: 'Contesta a cualquier hora',
    description: 'La IA atiende llamadas y mensajes 24/7, también fuera de tu horario.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Conversaciones con voz natural',
    description: 'Agentes de voz que entienden a tu cliente y le responden por teléfono con naturalidad.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
  },
  {
    title: 'WhatsApp que responde y hace seguimiento',
    description: 'Resuelve dudas, envía información y acompaña cada conversación hasta el siguiente paso.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
      </svg>
    ),
  },
  {
    title: 'Tu equipo entra cuando importa',
    description: 'Deriva a una persona las conversaciones que lo necesitan y registra el resto.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
];

const chatMessages = [
  { from: 'client' as const, text: 'Hola, ¿hacéis páginas web para restaurantes?' },
  { from: 'ai' as const, text: '¡Hola! Sí. Cuéntame qué necesitas y te preparo una propuesta sin compromiso.' },
  { from: 'client' as const, text: 'Quiero que mis clientes puedan reservar mesa desde la web.' },
  { from: 'ai' as const, text: 'Perfecto. ¿Te parece si un técnico te llama el martes a las 10:00 para verlo en detalle?' },
];

const steps = [
  { title: 'Analizamos tu negocio', description: 'Definimos guiones de llamada, preguntas frecuentes y el tono de tu marca.' },
  { title: 'Configuramos y probamos', description: 'Preparamos al agente con la información de tu empresa y validamos contigo cada respuesta.' },
  { title: 'Lo activamos y medimos', description: 'Ponemos el agente en marcha y revisamos los resultados contigo para ir afinándolo.' },
];

const waveBars = [10, 18, 26, 14, 30, 22, 12, 28, 18, 8, 24, 16, 30, 12, 20, 26, 10, 18, 28, 14];

export default function CallsWhatsAppAI() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section className="py-32 relative overflow-hidden" style={{background: 'linear-gradient(180deg, #0a1428 0%, #0e1c35 50%, #0a1428 100%)'}}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[150px]" />
      </div>

      <div ref={ref} className="relative max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Texto */}
          <div>
            <div className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} inline-flex items-center gap-2 bg-brand/10 border border-brand/20 rounded-full px-4 py-1.5 mb-6`}>
              <span className="w-1.5 h-1.5 bg-brand rounded-full animate-pulse" />
              <span className="text-brand text-xs tracking-widest uppercase font-medium">Llamadas y WhatsApp con IA</span>
            </div>
            <h2 className={`scroll-hidden scroll-hidden-delay-1 ${isVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl font-bold text-white tracking-tight mb-6`}>
              Tus llamadas y tu WhatsApp, atendidos por{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-brand to-cyan-400">IA</span>
            </h2>
            <p className={`scroll-hidden scroll-hidden-delay-2 ${isVisible ? 'scroll-visible' : ''} text-lg text-white/70 leading-relaxed mb-10 max-w-xl`}>
              Configuramos agentes de IA que contestan el teléfono, responden mensajes y acompañan a tus clientes hasta la cita o la venta. Tú y tu equipo entráis solo cuando hace falta.
            </p>

            <ul className="space-y-5 mb-10">
              {features.map((feature, i) => (
                <li
                  key={feature.title}
                  className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} flex gap-4`}
                  style={{ transitionDelay: `${0.3 + i * 0.1}s` }}
                >
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-brand/10 border border-brand/20 text-brand flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{feature.title}</p>
                    <p className="text-white/60 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} flex flex-wrap items-center gap-4`} style={{ transitionDelay: '0.7s' }}>
              <Link
                to="/contacto"
                className="bg-brand hover:bg-brand-dark text-white px-8 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-brand/25 inline-flex items-center gap-2"
              >
                Pedir diagnóstico gratuito
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <a
                href="https://wa.me/34601475239?text=Hola,%20me%20interesa%20la%20automatizaci%C3%B3n%20de%20llamadas%20y%20WhatsApp%20con%20IA"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25d366] hover:bg-[#20bd5a] text-white px-8 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#25d366]/25 inline-flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Escríbenos por WhatsApp
              </a>
            </div>
          </div>

          {/* Simulación */}
          <div className={`scroll-right ${isVisible ? 'scroll-visible' : ''} relative`}>
            <div className="glass-card rounded-[2rem] border border-white/10 p-5 pb-20 sm:p-6 sm:pb-20">
              <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white font-bold text-sm">LN</div>
                <div className="flex-1">
                  <p className="text-white text-sm font-semibold">Logical Net</p>
                  <p className="text-emerald-400 text-xs flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                    en línea
                  </p>
                </div>
                <span className="text-white/40 text-xs">Ejemplo</span>
              </div>

              <div className="pt-4 flex flex-col gap-3">
                {chatMessages.map((message, i) => (
                  <div
                    key={i}
                    className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed transition-all duration-500 ${
                      message.from === 'ai'
                        ? 'self-end bg-brand/25 border border-brand/30 text-white rounded-br-md'
                        : 'self-start bg-white/10 border border-white/10 text-white/90 rounded-bl-md'
                    } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
                    style={{ transitionDelay: `${0.4 + i * 0.4}s` }}
                  >
                    {message.text}
                  </div>
                ))}
                <div
                  className={`self-end inline-flex items-center gap-2 text-xs text-white/70 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
                  style={{ transitionDelay: `${0.4 + chatMessages.length * 0.4}s` }}
                >
                  <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Cita propuesta a tu equipo
                </div>
              </div>
            </div>

            <div
              className={`glass-card rounded-2xl border border-white/10 p-5 relative -mt-12 ml-6 sm:ml-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              style={{ transitionDelay: '1s' }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">Llamada entrante</p>
                  <p className="text-white/50 text-xs">Atendida por IA</p>
                </div>
              </div>

              <div className="flex items-center gap-[3px] h-8" aria-hidden="true">
                {waveBars.map((height, i) => (
                  <span
                    key={i}
                    className="w-[3px] rounded-full bg-emerald-400 animate-pulse motion-reduce:animate-none"
                    style={{ height: `${height}px`, animationDelay: `${(i % 7) * 0.15}s` }}
                  />
                ))}
              </div>

              <div className="mt-4 space-y-2 text-sm leading-relaxed">
                <p className="text-white/80">
                  <span className="text-white/50">Cliente:</span> «Quería presupuesto para una página web».
                </p>
                <p className="text-white/80">
                  <span className="text-emerald-400 font-medium">IA:</span> «¡Claro! Le agendo una llamada con un técnico. ¿Le va bien el jueves a las 11:00?».
                </p>
              </div>
            </div>

            <p className="text-white/40 text-xs mt-6 text-right">Simulación ilustrativa de una conversación.</p>
          </div>
        </div>

        {/* Cómo lo implantamos */}
        <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 mt-24">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} glass-card rounded-2xl border border-white/5 p-6`}
              style={{ transitionDelay: `${0.8 + i * 0.1}s` }}
            >
              <span className="text-brand text-sm font-bold tracking-widest">0{i + 1}</span>
              <h3 className="text-white font-semibold mt-2 mb-2">{step.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
