import { useScrollAnimation } from '../hooks/useScrollAnimation';

const cases = [
  {
    title: 'Hostelería',
    description: 'Reservas por WhatsApp, llamadas atendidas en plena hora punta y avisos claros para el equipo. Los clientes consiguen mesa sin esperar y tú no dejas el servicio para coger el teléfono.',
    result: '24/7',
    resultLabel: 'atención sin interrupciones',
    image: '/img-ai-brain.jpg',
  },
  {
    title: 'Farmacias',
    description: 'Las consultas de siempre (horarios, guardias, disponibilidad) resueltas al instante por WhatsApp. Avisos de recogida de pedidos y menos llamadas interrumpiendo el mostrador.',
    result: 'Sin colas',
    resultLabel: 'consultas resueltas al momento',
    image: '/img-cybersecurity.jpg',
  },
  {
    title: 'Tiendas y comercio local',
    description: 'Una web clara, tu ficha de Google al día y respuestas rápidas por WhatsApp. La gente de tu zona te encuentra, pregunta y compra sin fricción.',
    result: 'Más ventas',
    resultLabel: 'en tu barrio',
    image: '/img-dashboard.jpg',
  },
];

function CaseItem({ item }: { item: typeof cases[0] }) {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <div ref={ref} className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} glass-card rounded-3xl overflow-hidden glass-card-hover transition-all duration-500 group`}>
      <div className="flex flex-col lg:flex-row">
        <div className="lg:w-1/2 relative overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-64 lg:h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
        </div>
        <div className="lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
          <div className="mb-6">
            <span className="text-5xl sm:text-6xl font-bold text-ink">{item.result}</span>
            <span className="text-xl text-body ml-2">{item.resultLabel}</span>
          </div>
          <h3 className="text-2xl font-bold text-ink mb-4">{item.title}</h3>
          <p className="text-body leading-relaxed text-lg">{item.description}</p>
        </div>
      </div>
    </div>
  );
}

export default function AICases() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);

  return (
    <section className="py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={titleRef} className="text-center mb-20">
          <span className={`scroll-hidden ${titleVisible ? 'scroll-visible' : ''} text-brand text-sm font-bold tracking-widest uppercase`}>
            Ejemplos reales
          </span>
          <h2 className={`scroll-hidden scroll-hidden-delay-1 ${titleVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mt-4 tracking-tight`}>
            Lo que cambia en tu día a día
          </h2>
        </div>

        <div className="space-y-8">
          {cases.map((item, index) => (
            <CaseItem key={index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
