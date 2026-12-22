import { useScrollAnimation } from '../hooks/useScrollAnimation';

const steps = [
  {
    number: '01',
    title: 'Nos cuentas qué te pasa',
    description: 'Nos dices qué te quita tiempo, qué clientes se te escapan o qué quieres mejorar. Sin tecnicismos.',
  },
  {
    number: '02',
    title: 'Te proponemos algo claro',
    description: 'Te explicamos qué solución encaja contigo, cuánto cuesta y cuánto tardamos. Sin letra pequeña.',
  },
  {
    number: '03',
    title: 'Lo ponemos en marcha',
    description: 'Nos ocupamos de todo con el menor trastorno posible para tu día a día.',
  },
  {
    number: '04',
    title: 'Vemos resultados y mejoramos',
    description: 'Medimos cómo va y lo ajustamos contigo para que siga funcionando cada vez mejor.',
  },
];

function StepItem({ step }: { step: typeof steps[0] }) {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <div ref={ref} className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} flex gap-8 items-start`}>
      <div className="hidden md:flex flex-shrink-0 w-12 h-12 rounded-full bg-brand/10 border border-brand/20 items-center justify-center text-brand text-sm font-bold relative z-10">
        {step.number}
      </div>
      <div className="flex-1 glass-card-light rounded-2xl p-8 hover:border-brand/20 transition-all duration-300">
        <span className="md:hidden text-brand text-sm font-bold block mb-2">Paso {step.number}</span>
        <h3 className="text-xl font-bold text-ink mb-3">{step.title}</h3>
        <p className="text-body leading-relaxed">{step.description}</p>
      </div>
    </div>
  );
}

export default function Process() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);

  return (
    <section className="py-32 relative" style={{background: 'linear-gradient(180deg, #05070d 0%, #0a1120 100%)'}}>
      <div className="max-w-6xl mx-auto px-6">
        <div ref={titleRef} className="text-center mb-20">
          <span className={`scroll-hidden ${titleVisible ? 'scroll-visible' : ''} text-brand text-sm font-bold tracking-widest uppercase`}>
            Así trabajamos
          </span>
          <h2 className={`scroll-hidden scroll-hidden-delay-1 ${titleVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mt-4 tracking-tight`}>
            Fácil para ti, desde el primer día
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gray-200 hidden md:block" />

          <div className="space-y-12 md:space-y-16">
            {steps.map((step, index) => (
              <StepItem key={index} step={step} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
