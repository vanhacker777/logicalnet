import { useScrollAnimation } from '../hooks/useScrollAnimation';

const hitos = [
  { year: '2005', title: 'Fundación', desc: 'Vicente Balseiro funda Logical Net en Madrid para ayudar a pequeñas empresas con su tecnología.' },
  { year: '2012', title: 'Soporte para negocios', desc: 'Nos especializamos en mantener a punto los equipos, la WiFi y los archivos de PYMEs, tiendas y oficinas.' },
  { year: '2018', title: 'Webs que atraen clientes', desc: 'Empezamos a crear webs y campañas para que nuestros clientes aparezcan en Google y consigan más ventas.' },
  { year: '2026', title: 'Atención sin descanso', desc: 'Incorporamos la atención automática de llamadas y WhatsApp para que ningún negocio pierda un cliente.' },
];

export default function Timeline() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section className="py-24 relative section-band">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} text-brand text-sm font-bold tracking-widest uppercase`}>
            Trayectoria
          </span>
          <h2 className={`scroll-hidden scroll-hidden-delay-1 ${isVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl font-bold text-ink mt-4 tracking-tight`}>
            Más de 20 años de camino
          </h2>
        </div>

        <div ref={ref} className="relative pl-8 sm:pl-0">
          <div className="absolute left-3 sm:left-1/2 top-0 bottom-0 w-px bg-line" />
          <div className="space-y-10">
            {hitos.map((h, i) => (
              <div
                key={h.year}
                className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} relative sm:grid sm:grid-cols-2 sm:gap-12 items-start`}
                style={{ transitionDelay: `${0.1 * i}s` }}
              >
                <div className="absolute left-3 sm:left-1/2 -translate-x-1/2 top-1 w-3 h-3 rounded-full bg-brand" />
                <div className={`sm:text-right ${i % 2 === 0 ? '' : 'sm:col-start-2'}`}>
                  <span className="inline-block text-brand font-extrabold text-2xl mb-1">{h.year}</span>
                </div>
                <div className={`${i % 2 === 0 ? 'sm:col-start-2' : 'sm:col-start-1 sm:row-start-1'}`}>
                  <h3 className="text-lg font-bold text-ink mb-1">{h.title}</h3>
                  <p className="text-body text-sm leading-relaxed">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
