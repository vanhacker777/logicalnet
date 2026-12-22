import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const advantages = [
  'Atención cercana.',
  'Te lo explicamos claro.',
  'Sin gastos ocultos.',
  'Respuesta rápida.',
];

const specialities = [
  { label: 'Archivos compartidos', icon: 'FILES' },
  { label: 'Equipos del local', icon: 'PC' },
  { label: 'Todo en la nube', icon: 'WEB' },
  { label: 'WiFi y conexiones', icon: 'WIFI' },
];

export default function RemoteSupport() {
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation(0.2);
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation(0.2);

  return (
    <section id="soporte" className="py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="glass-card rounded-3xl overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            <div ref={imageRef} className={`scroll-left ${imageVisible ? 'scroll-visible' : ''} relative`}>
              <img
                src="/img-team-collab.jpg"
                alt="Soporte técnico para tu negocio"
                className="w-full h-64 lg:h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/40" />
            </div>

            <div ref={contentRef} className={`scroll-right ${contentVisible ? 'scroll-visible' : ''} p-8 sm:p-12`}>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-brand text-sm font-bold tracking-widest uppercase">
                  Soporte informático
                </span>
                <span className="text-[10px] bg-surface border border-line text-body px-2 py-0.5 rounded-full uppercase tracking-wider">
                  EN / ES
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-ink mt-2 mb-4 tracking-tight">
                Nos ocupamos de tus equipos para que tú te ocupes de tu negocio
              </h2>
              <p className="text-body leading-relaxed mb-6 text-lg">
                Desde el ordenador del mostrador y la WiFi hasta tus archivos y copias de seguridad. Todo en buenas manos y explicado de forma sencilla.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {specialities.map((spec, index) => (
                  <div key={index} className="bg-surface border border-line rounded-xl px-4 py-3 flex items-center gap-3">
                    <span className="text-brand text-[10px] font-bold bg-brand/10 px-2 py-0.5 rounded">{spec.icon}</span>
                    <span className="text-body text-sm">{spec.label}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {advantages.map((advantage, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <svg className="w-3.5 h-3.5 text-brand flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-body text-xs">{advantage}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 btn-accent px-6 py-3 rounded-full font-medium transition-all duration-300"
              >
                Hablar con nosotros
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
