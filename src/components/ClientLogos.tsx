import { useScrollAnimation } from '../hooks/useScrollAnimation';

const sectores = ['Hostelería', 'Farmacias', 'Tiendas y comercio local', 'Clínicas', 'Oficinas y despachos', 'Autónomos y PYMEs'];

const clients = ['Restaurante Oneca', 'Sin Mochila', 'Villas Playa Blanca', 'ACP-Solar', 'Effekt Security', 'Dynamic Partners'];

export default function ClientLogos() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section className="py-20 relative">
      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} text-brand text-sm font-bold tracking-widest uppercase`}>
            Negocios como el tuyo confían en nosotros
          </span>
          <p className={`scroll-hidden scroll-hidden-delay-1 ${isVisible ? 'scroll-visible' : ''} text-body text-lg mt-4 max-w-2xl mx-auto`}>
            Llevamos más de 20 años ayudando a pequeños negocios a crecer. Estos son algunos de los sectores con los que trabajamos:
          </p>
        </div>

        <ul className={`scroll-hidden scroll-hidden-delay-1 ${isVisible ? 'scroll-visible' : ''} flex flex-wrap items-center justify-center gap-2.5 mb-12`}>
          {sectores.map((sector) => (
            <li key={sector} className="rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink">
              {sector}
            </li>
          ))}
        </ul>

        <div className={`scroll-hidden scroll-hidden-delay-2 ${isVisible ? 'scroll-visible' : ''} flex flex-wrap items-center justify-center gap-6 sm:gap-10`}>
          {clients.map((client) => (
            <div
              key={client}
              className="px-6 py-4 rounded-xl border border-line bg-surface"
            >
              <span className="text-body text-base font-semibold tracking-wide">
                {client}
              </span>
            </div>
          ))}
        </div>

        <p className={`scroll-hidden scroll-hidden-delay-3 ${isVisible ? 'scroll-visible' : ''} text-center text-body text-sm mt-10`}>
          +100 proyectos entregados
        </p>
      </div>
    </section>
  );
}
