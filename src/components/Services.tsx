import { useScrollAnimation } from '../hooks/useScrollAnimation';

const services = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    image: '/img-coding.jpg',
    title: 'Que te encuentren y te elijan',
    description: 'Una web clara, que se vea bien en el móvil y que aparezca en Google cuando alguien busca lo que ofreces en tu zona. Tu negocio, bien presentado y fácil de encontrar.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
      </svg>
    ),
    image: '/img-automation.jpg',
    title: 'Atención que vende',
    description: 'Contestamos tus llamadas y WhatsApp al momento, también cuando estás cerrado. Tomamos reservas, apuntamos citas y te avisamos de lo importante para que no se te escape ningún cliente.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    image: '/img-dashboard.jpg',
    title: 'Menos tareas repetitivas, más tiempo para lo importante',
    description: 'Automatizamos lo que te roba horas: responder siempre lo mismo, apuntar reservas, pasar datos de un sitio a otro o preparar informes. Tú te centras en tus clientes y en hacer crecer el negocio.',
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation(0.15);

  return (
    <article
      ref={ref}
      className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} glass-card rounded-2xl overflow-hidden glass-card-hover transition-all duration-500 group flex flex-col`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="relative overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-48 sm:h-52 object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <span className="absolute top-4 left-4 font-editorial text-2xl text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="p-7 flex flex-col flex-1">
        <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-brand/10 border border-brand/20 text-brand mb-5">
          {service.icon}
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-ink mb-3 tracking-tight">
          {service.title}
        </h3>
        <p className="text-body leading-relaxed text-sm sm:text-base">
          {service.description}
        </p>
      </div>
    </article>
  );
}

export default function Services() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);

  return (
    <section id="servicios" className="py-24 sm:py-28 relative" style={{background: 'linear-gradient(180deg, #0a1120 0%, #05070d 100%)'}}>
      <div className="max-w-6xl mx-auto px-6">
        <div ref={titleRef} className="text-center mb-14">
          <span className={`scroll-hidden ${titleVisible ? 'scroll-visible' : ''} text-brand text-sm font-bold tracking-widest uppercase`}>
            Cómo te ayudamos
          </span>
          <h2 className={`scroll-hidden scroll-hidden-delay-1 ${titleVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl font-extrabold text-ink mt-4 mb-5 tracking-tight`}>
            Tres formas de mejorar tu negocio
          </h2>
          <p className={`scroll-hidden scroll-hidden-delay-2 ${titleVisible ? 'scroll-visible' : ''} text-lg text-body max-w-2xl mx-auto leading-relaxed`}>
            Elige por dónde empezar. Lo sencillo primero, y ampliamos cuando tú quieras.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
