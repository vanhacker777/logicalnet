import { useScrollAnimation } from '../hooks/useScrollAnimation';

const valores = [
  {
    title: 'Cercanía',
    desc: 'Hablamos claro, sin tecnicismos. Te explicamos qué hacemos y por qué, y siempre tienes a quién llamar.',
    icon: 'M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z',
  },
  {
    title: 'Transparencia',
    desc: 'Presupuestos cerrados y sin sorpresas. Sabes qué pagas desde el principio.',
    icon: 'M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178zM15 12a3 3 0 11-6 0 3 3 0 016 0z',
  },
  {
    title: 'Experiencia',
    desc: 'Más de 20 años ayudando a hostelería, farmacias, tiendas y pequeñas empresas a funcionar mejor.',
    icon: 'M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z',
  },
  {
    title: 'Resultados',
    desc: 'Medimos lo que hacemos: menos tareas repetitivas, más clientes atendidos y más tiempo para ti.',
    icon: 'M2.25 18L9 11.25l4.306 4.306a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941',
  },
];

export default function Values() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);

  return (
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={titleRef} className="text-center mb-16">
          <span className={`scroll-hidden ${titleVisible ? 'scroll-visible' : ''} text-brand text-sm font-bold tracking-widest uppercase`}>
            Nuestros valores
          </span>
          <h2 className={`scroll-hidden scroll-hidden-delay-1 ${titleVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl font-bold text-ink mt-4 tracking-tight`}>
            Cómo trabajamos
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {valores.map((v, i) => (
            <div
              key={v.title}
              className={`scroll-hidden ${titleVisible ? 'scroll-visible' : ''} glass-card rounded-3xl p-8 border border-line hover:border-brand/30 transition-all duration-300`}
              style={{ transitionDelay: `${0.1 * i}s` }}
            >
              <div className="w-12 h-12 rounded-2xl bg-brand/15 border border-brand/25 text-brand flex items-center justify-center mb-5">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={v.icon} />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-ink mb-2">{v.title}</h3>
              <p className="text-body text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
