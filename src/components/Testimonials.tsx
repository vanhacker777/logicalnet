import { useScrollAnimation } from '../hooks/useScrollAnimation';

const ejemplos = [
  {
    sector: 'Hostelería',
    avatar: 'H',
    text: 'Carta digital, reservas por WhatsApp y llamadas atendidas aunque el local esté a tope. Menos interrupciones durante el servicio y más mesas ocupadas.',
    metric: '24/7',
    metricLabel: 'reservas atendidas',
  },
  {
    sector: 'Farmacias',
    avatar: 'F',
    text: 'Respondemos al instante las dudas más frecuentes (horarios, guardias, disponibilidad), enviamos avisos de recogida y evitamos que el teléfono interrumpa la atención en el mostrador.',
    metric: 'Sin colas',
    metricLabel: 'consultas resueltas al momento',
  },
  {
    sector: 'Tiendas y comercio local',
    avatar: 'T',
    text: 'Web y ficha de Google bien trabajadas para que te encuentren en tu barrio, WhatsApp con respuestas rápidas y un catálogo sencillo para recibir pedidos.',
    metric: 'Más ventas',
    metricLabel: 'en tu zona',
  },
];

function EjemploCard({ item }: { item: typeof ejemplos[0] }) {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <div ref={ref} className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} glass-card rounded-2xl p-8 border border-line hover:border-brand/20 transition-all duration-500`}>
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-full bg-brand/20 border border-brand/30 flex items-center justify-center text-brand font-bold text-sm">
          {item.avatar}
        </div>
        <div>
          <h4 className="text-ink font-semibold">{item.sector}</h4>
          <p className="text-body text-sm">Ejemplo de solución</p>
        </div>
      </div>
      <p className="text-body leading-relaxed mb-6 text-sm">"{item.text}"</p>
      <div className="flex items-center gap-2 pt-4 border-t border-line">
        <span className="text-2xl font-bold text-brand">{item.metric}</span>
        <span className="text-body text-sm">{item.metricLabel}</span>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);

  return (
    <section className="py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={titleRef} className="text-center mb-20">
          <span className={`scroll-hidden ${titleVisible ? 'scroll-visible' : ''} text-brand text-sm font-bold tracking-widest uppercase`}>
            Ejemplos por sector
          </span>
          <h2 className={`scroll-hidden scroll-hidden-delay-1 ${titleVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mt-4 tracking-tight`}>
            Lo que podemos hacer por tu negocio
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {ejemplos.map((item, index) => (
            <EjemploCard key={index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
