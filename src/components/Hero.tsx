import { useScrollAnimation } from '../hooks/useScrollAnimation';

const highlights = [
  { icon: '⚡', title: 'IA & Automatización', desc: 'Webs, apps y chatbots', tint: 'tint-mint' },
  { icon: '☁️', title: 'Servidores Cloud', desc: 'Correo y nube', tint: 'tint-sky' },
  { icon: '🔒', title: 'Ciberseguridad', desc: 'Protección total', tint: 'tint-sky' },
  { icon: '🛠️', title: 'Soporte IT', desc: 'NAS, servidores, redes', tint: 'tint-mint' },
];

export default function Hero() {
  const { ref: heroRef, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 right-[-10%] w-[560px] h-[560px] bg-accent/25 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 left-[-15%] w-[520px] h-[520px] bg-brand/15 rounded-full blur-[140px]" />
      </div>

      <div ref={heroRef} className="relative max-w-6xl mx-auto px-6 pt-36 pb-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''}`}>
              <div className="inline-flex items-center gap-2 bg-white border border-line rounded-full px-4 py-1.5 mb-6 shadow-sm">
                <span className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-brand text-xs font-bold tracking-widest uppercase">Logical Net</span>
              </div>
            </div>

            <h1 className={`scroll-hidden scroll-hidden-delay-1 ${isVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] mb-6`}>
              <span className="text-ink">Tu empresa, </span>
              <span className="text-primary">potenciada por IA</span>
            </h1>

            <p className={`scroll-hidden scroll-hidden-delay-2 ${isVisible ? 'scroll-visible' : ''} text-lg sm:text-xl text-body max-w-md mb-9 leading-relaxed`}>
              Automatización, desarrollo web y soporte IT para empresas que quieren crecer más rápido.
            </p>

            <div className={`scroll-hidden scroll-hidden-delay-3 ${isVisible ? 'scroll-visible' : ''} flex flex-wrap items-center gap-4 mb-12`}>
              <a
                href="/contacto"
                className="btn-accent px-8 py-3.5 rounded-full text-base font-bold transition-all duration-300 hover:shadow-lg hover:shadow-accent/40 flex items-center gap-2"
              >
                Diagnóstico gratuito
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="/soporte"
                className="btn-secondary px-8 py-3.5 rounded-full text-base font-semibold transition-all duration-300 flex items-center gap-2"
              >
                Ver soporte IT
              </a>
            </div>

            <div className={`scroll-hidden scroll-hidden-delay-4 ${isVisible ? 'scroll-visible' : ''} flex items-center gap-8`}>
              <div className="flex items-center gap-3">
                <span className="text-3xl font-extrabold text-ink">20+</span>
                <span className="text-sm text-body leading-tight">años de<br />experiencia</span>
              </div>
              <div className="w-px h-10 bg-line" />
              <div className="flex items-center gap-3">
                <span className="text-3xl font-extrabold text-ink">100+</span>
                <span className="text-sm text-body leading-tight">proyectos<br />entregados</span>
              </div>
            </div>
          </div>

          <div className={`scroll-scale ${isVisible ? 'scroll-visible' : ''} relative hidden lg:block`}>
            <div className="absolute -inset-8 bg-gradient-to-br from-accent/40 via-brand/15 to-accent-light/40 rounded-[3rem] blur-3xl" />
            <div className="relative rounded-[2rem] overflow-hidden border border-white shadow-[0_30px_60px_-20px_rgba(10,27,87,0.35)]">
              <img
                src="/hero-ai.jpg"
                alt="Inteligencia Artificial para empresas y automatización de proceso comerciales"
                className="w-full h-[420px] object-cover"
                loading="eager"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 glass-card rounded-2xl px-4 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/25 flex items-center justify-center">
                <svg className="w-5 h-5 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <p className="text-ink text-sm font-bold leading-tight">Automatización</p>
                <p className="text-body text-xs">Activa 24/7</p>
              </div>
            </div>
            <div className="absolute -top-5 -right-5 glass-card rounded-2xl px-4 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand/15 flex items-center justify-center">
                <svg className="w-5 h-5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3" />
                </svg>
              </div>
              <div>
                <p className="text-ink text-sm font-bold leading-tight">Cloud</p>
                <p className="text-body text-xs">Migración completa</p>
              </div>
            </div>
          </div>
        </div>

        <div className={`scroll-hidden scroll-hidden-delay-4 ${isVisible ? 'scroll-visible' : ''} grid grid-cols-2 sm:grid-cols-4 gap-5 mt-20`}>
          {highlights.map((item) => (
            <div key={item.title} className={`glass-card ${item.tint} glass-card-hover rounded-2xl p-5 transition-all duration-300`}>
              <div className="w-11 h-11 rounded-2xl bg-white shadow-sm flex items-center justify-center text-xl mb-4">{item.icon}</div>
              <h4 className="text-ink text-sm font-bold mb-1">{item.title}</h4>
              <p className="text-body text-xs">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-body text-[10px] font-bold tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 border border-line rounded-full flex justify-center pt-1.5 bg-white">
          <div className="w-1 h-2 bg-brand rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
