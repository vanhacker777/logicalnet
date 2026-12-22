import { useScrollAnimation } from '../hooks/useScrollAnimation';

const steps = [
  {
    title: 'Te encuentran',
    description: 'Tu web y tu ficha de Google trabajan por ti para que nuevos clientes te descubran en tu zona.',
    tint: 'tint-sky',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
  },
  {
    title: 'Te escriben o te llaman',
    description: 'Contestamos cada llamada y cada WhatsApp al momento, también cuando estás ocupado o cerrado.',
    tint: 'tint-mint',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z" />
      </svg>
    ),
  },
  {
    title: 'Se lo pones fácil',
    description: 'Reservas, citas, pedidos o dudas resueltas sin que tengas que estar pendiente del móvil.',
    tint: 'tint-sky',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
      </svg>
    ),
  },
  {
    title: 'Vuelven y te recomiendan',
    description: 'Recordatorios y seguimiento para que tus clientes vuelvan y hablen bien de tu negocio.',
    tint: 'tint-mint',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  },
];

export default function SalesFlowDiagram() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="py-24 relative overflow-hidden section-band">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={ref} className="text-center mb-16">
          <span className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} text-brand text-sm font-bold tracking-widest uppercase`}>
            Cómo trabajamos
          </span>
          <h2 className={`scroll-hidden scroll-hidden-delay-1 ${isVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl font-extrabold text-ink mt-4 mb-6 tracking-tight`}>
            De que te encuentren a que vuelvan
          </h2>
          <p className={`scroll-hidden scroll-hidden-delay-2 ${isVisible ? 'scroll-visible' : ''} text-xl text-body max-w-2xl mx-auto leading-relaxed`}>
            Todo pensado para que tu negocio consiga más clientes y tú tengas que preocuparte de menos.
          </p>
        </div>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} glass-card ${step.tint} rounded-3xl p-7 relative`}
              style={{ transitionDelay: `${0.2 + i * 0.12}s` }}
            >
              <div className="flex items-center justify-between mb-8">
                <div className="w-12 h-12 rounded-2xl bg-surface text-brand flex items-center justify-center">
                  {step.icon}
                </div>
                <span className="text-sm font-extrabold text-brand tracking-widest">0{i + 1}</span>
              </div>
              <h3 className="text-xl font-extrabold text-ink mb-2">{step.title}</h3>
              <p className="text-body text-sm leading-relaxed">{step.description}</p>
              {i < steps.length - 1 && (
                <svg className="hidden lg:block absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 text-brand z-10" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="11" fill="white" stroke="none" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
