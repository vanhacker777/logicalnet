import { useScrollAnimation } from '../hooks/useScrollAnimation';

const clients = [
  { name: 'ACP-SOLAR', url: '#' },
  { name: 'Dynamic Partners', url: '#' },
  { name: 'Effekt Security', url: '#' },
  { name: 'Logical Net Group', url: '#' },
  { name: 'Synology', url: '#' },
];

export default function ClientLogos() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section className="py-20 relative">
      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} text-brand text-sm font-bold tracking-widest uppercase`}>
            Confían en nosotros
          </span>
        </div>

        <div className={`scroll-hidden scroll-hidden-delay-1 ${isVisible ? 'scroll-visible' : ''} flex flex-wrap items-center justify-center gap-8 sm:gap-12`}>
          {clients.map((client, i) => (
            <a
              key={i}
              href={client.url}
              className="group px-6 py-4 rounded-xl border border-line hover:border-brand/20 bg-surface hover:bg-white/[0.05] transition-all duration-300"
            >
              <span className="text-body group-hover:text-body text-lg font-semibold tracking-wide transition-colors duration-300">
                {client.name}
              </span>
            </a>
          ))}
        </div>

        <p className={`scroll-hidden scroll-hidden-delay-2 ${isVisible ? 'scroll-visible' : ''} text-center text-body text-sm mt-10`}>
          +50 empresas ya confían en nosotros
        </p>
      </div>
    </section>
  );
}
