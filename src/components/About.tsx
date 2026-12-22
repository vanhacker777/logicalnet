import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function About() {
  const { ref: textRef, isVisible: textVisible } = useScrollAnimation(0.2);
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation(0.2);

  return (
    <section className="py-32 relative" style={{background: 'linear-gradient(180deg, #05070d 0%, #0a1120 100%)'}}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div ref={textRef}>
            <span className={`scroll-hidden ${textVisible ? 'scroll-visible' : ''} text-brand text-sm font-bold tracking-widest uppercase`}>
              Sobre Nosotros
            </span>
            <h2 className={`scroll-hidden scroll-hidden-delay-1 ${textVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl font-bold text-ink mt-4 mb-8 tracking-tight`}>
              Logical Net, al lado de los pequeños negocios
            </h2>
            <p className={`scroll-hidden scroll-hidden-delay-2 ${textVisible ? 'scroll-visible' : ''} text-xl text-body leading-relaxed mb-6`}>
              Somos una empresa de <strong className="text-ink font-semibold">Majadahonda (Madrid)</strong> que ayuda a hostelería, farmacias, tiendas y pequeñas empresas a crecer con soluciones sencillas.
            </p>
            <p className={`scroll-hidden scroll-hidden-delay-3 ${textVisible ? 'scroll-visible' : ''} text-lg text-body leading-relaxed mb-6`}>
              Llevamos más de 20 años trabajando codo con codo con negocios como el tuyo. Nos encargamos de la parte técnica y te lo explicamos claro, sin tecnicismos, para que tú te centres en lo que de verdad importa: tus clientes.
            </p>
            <p className={`scroll-hidden scroll-hidden-delay-3 ${textVisible ? 'scroll-visible' : ''} text-lg text-body leading-relaxed`}>
              Fundada por <strong className="text-brand">Vicente Balseiro</strong>, con más de 20 años de experiencia.
            </p>
          </div>

          <div ref={imageRef} className={`scroll-scale ${imageVisible ? 'scroll-visible' : ''} relative`}>
            <div className="relative rounded-3xl overflow-hidden">
              <img
                src="/img-office.jpg"
                alt="Equipo de Logical Net ayudando a pequeños negocios"
                className="w-full h-96 lg:h-[420px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <div className="absolute -bottom-8 left-8 right-8 grid grid-cols-2 gap-4">
              <div className="glass-card-light rounded-2xl p-5 text-center">
                <div className="text-3xl font-bold text-ink mb-1">20+</div>
                <div className="text-body text-sm">Años de experiencia</div>
              </div>
              <div className="glass-card-light rounded-2xl p-5 text-center">
                <div className="text-3xl font-bold text-ink mb-1">100+</div>
                <div className="text-body text-sm">Proyectos realizados</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
