import { useScrollAnimation } from '../hooks/useScrollAnimation';

const comparisons = [
  {
    before: { icon: '📞', title: 'Llamadas perdidas', desc: 'Suena el teléfono mientras sirves o atiendes y el cliente se va a otro sitio' },
    after: { icon: '✅', title: 'Siempre atendido', desc: 'Cada llamada y cada WhatsApp contestados al momento, también fuera de horario' },
  },
  {
    before: { icon: '📋', title: 'Reservas y citas en papel', desc: 'Notas sueltas, citas duplicadas y clientes que se olvidan' },
    after: { icon: '📅', title: 'Todo apuntado y confirmado', desc: 'Cada reserva o cita queda registrada y el cliente recibe su confirmación' },
  },
  {
    before: { icon: '🔍', title: 'Una web que nadie encuentra', desc: 'La gente busca en Google y no sabe ni que existes' },
    after: { icon: '📍', title: 'Apareces en tu zona', desc: 'Te encuentran cuando buscan lo que ofreces cerca y entienden a la primera qué haces' },
  },
  {
    before: { icon: '⏳', title: 'Tareas que te comen el día', desc: 'Copiar datos, avisar a clientes, preparar informes a mano' },
    after: { icon: '⚡', title: 'Tiempo para tus clientes', desc: 'Lo repetitivo se hace solo y tú te centras en atender y vender' },
  },
];

export default function BeforeAfter() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);

  return (
    <section className="py-32 relative overflow-hidden" style={{background: 'linear-gradient(180deg, #0a1120 0%, #05070d 100%)'}}>
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand/5 rounded-full blur-[150px]" />
      </div>

      <div ref={titleRef} className="relative max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className={`scroll-hidden ${titleVisible ? 'scroll-visible' : ''} text-brand text-sm font-bold tracking-widest uppercase`}>
            Mejoras que se notan
          </span>
          <h2 className={`scroll-hidden scroll-hidden-delay-1 ${titleVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mt-4 tracking-tight`}>
            Antes y después en tu negocio
          </h2>
          <p className={`scroll-hidden scroll-hidden-delay-2 ${titleVisible ? 'scroll-visible' : ''} text-body text-lg mt-6 max-w-2xl mx-auto`}>
            Pequeños cambios que te ahorran tiempo y hacen que tus clientes vuelvan.
          </p>
        </div>

        <div className="space-y-8">
          {comparisons.map((item, i) => (
            <ComparisonRow key={i} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ComparisonRow({ item }: { item: typeof comparisons[0] }) {
  const { ref, isVisible } = useScrollAnimation(0.15);

  return (
    <div ref={ref} className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''}`}>
      <div className="grid md:grid-cols-2 gap-4 sm:gap-6 items-center">
        {/* Before */}
        <div className="glass-card-light rounded-2xl p-6 sm:p-8 border border-gray-200 bg-red-50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-red-500/30" />
          <span className="text-red-400/60 text-xs font-medium uppercase tracking-widest mb-3 block">Antes</span>
          <div className="flex items-start gap-4">
            <span className="text-3xl">{item.before.icon}</span>
            <div>
              <h3 className="text-ink font-bold text-lg">{item.before.title}</h3>
              <p className="text-body/80 text-sm mt-1">{item.before.desc}</p>
            </div>
          </div>
        </div>

        {/* Arrow */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-brand/20 border border-brand/30 items-center justify-center z-10">
          <svg className="w-5 h-5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </div>

        {/* After */}
        <div className="glass-card-light rounded-2xl p-6 sm:p-8 border border-gray-200 bg-green-50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-green-500/30" />
          <span className="text-green-700 text-xs font-medium uppercase tracking-widest mb-3 block">Después</span>
          <div className="flex items-start gap-4">
            <span className="text-3xl">{item.after.icon}</span>
            <div>
              <h3 className="text-ink font-bold text-lg">{item.after.title}</h3>
              <p className="text-body/80 text-sm mt-1">{item.after.desc}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
