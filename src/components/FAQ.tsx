import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const faqs = [
  {
    q: '¿Qué hace Logical Net?',
    a: 'Ayudamos a hostelería, farmacias, tiendas y pequeñas empresas a conseguir más clientes y ahorrar tiempo. Nos ocupamos de tu web y tu presencia en Google, de atender tus llamadas y WhatsApp, de automatizar tareas repetitivas y del soporte informático de tu negocio.',
  },
  {
    q: '¿Cómo puede mi negocio conseguir más clientes?',
    a: 'Con una web clara que se vea bien en el móvil, apareciendo en Google y Google Maps cuando te buscan en tu zona y atendiendo al momento cada llamada o WhatsApp. Así no se te escapa ningún cliente.',
  },
  {
    q: '¿Esto es solo para empresas grandes?',
    a: 'No. Está pensado para negocios como restaurantes, bares, farmacias, tiendas de barrio, clínicas, talleres, peluquerías y autónomos. Empezamos por lo que más te urge y con un presupuesto ajustado.',
  },
  {
    q: '¿Necesito saber de tecnología?',
    a: 'En absoluto. Nosotros nos encargamos de todo y te lo explicamos en lenguaje claro. Tú nos cuentas cómo trabajas y qué quieres conseguir; nosotros nos ocupamos de lo técnico.',
  },
  {
    q: '¿Es gratis el diagnóstico?',
    a: 'Sí, el diagnóstico inicial es gratuito y sin compromiso. Vemos tu caso, te decimos qué se puede mejorar y cuánto costaría. Puedes llamarnos o escribirnos al 601 475 239.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Depende de lo que necesites. En la página de precios tienes tarifas orientativas y, antes de empezar, te damos un presupuesto cerrado sin sorpresas.',
  },
  {
    q: '¿Cuánto tarda en estar listo?',
    a: 'Una web sencilla suele estar en 2 o 4 semanas. Atender llamadas o WhatsApp puede estar funcionando en pocos días. Las automatizaciones y mejoras se hacen por fases, para que veas resultados pronto.',
  },
  {
    q: '¿Trabajáis solo en Madrid?',
    a: 'Estamos en Majadahonda (Madrid) y trabajamos en toda la Comunidad de Madrid. Muchos servicios los damos también de forma remota a negocios de toda España.',
  },
  {
    q: '¿Podéis atender mis llamadas y mi WhatsApp?',
    a: 'Sí. Configuramos una atención que contesta al momento, también fuera de horario, resuelve dudas frecuentes, toma reservas o citas y te avisa de lo que necesita tu atención.',
  },
  {
    q: '¿Hacéis soporte de ordenadores, WiFi y copias de seguridad?',
    a: 'Sí. Nos ocupamos de los equipos, la WiFi, el correo, los archivos compartidos y las copias de seguridad para que todo funcione y no pierdas datos.',
  },
  {
    q: '¿Puedo empezar con algo pequeño y ampliar después?',
    a: 'Claro. Empezamos por lo que más te conviene ahora y, si ves resultados, añadimos más servicios poco a poco. Sin permanencia para empezar.',
  },
  {
    q: '¿Atendéis también a autónomos?',
    a: 'Sí. Trabajamos con autónomos y pequeños negocios que necesitan una web, atención al cliente o ayuda con sus equipos sin complicaciones.',
  },
];

function FAQItem({ faq, isOpen, toggle }: { faq: typeof faqs[0]; isOpen: boolean; toggle: () => void }) {
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between py-5 px-6 text-left hover:bg-gray-100 transition-colors duration-200 rounded-xl"
      >
        <span className="text-ink font-medium text-base pr-4">{faq.q}</span>
        <svg
          className={`w-5 h-5 text-brand flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <p className="px-6 pb-5 text-body leading-relaxed text-sm">{faq.a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: listRef, isVisible: listVisible } = useScrollAnimation(0.1);

  return (
    <>
    <section id="faq" className="py-32 relative" style={{background: 'linear-gradient(180deg, #05070d 0%, #0a1120 100%)'}}>
      <div className="max-w-3xl mx-auto px-6">
        <div ref={titleRef} className="text-center mb-16">
          <span className={`scroll-hidden ${titleVisible ? 'scroll-visible' : ''} text-brand text-sm font-bold tracking-widest uppercase`}>
            Dudas frecuentes
          </span>
          <h2 className={`scroll-hidden scroll-hidden-delay-1 ${titleVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl font-bold text-ink mt-4 tracking-tight`}>
            Preguntas frecuentes
          </h2>
          <p className={`scroll-hidden scroll-hidden-delay-2 ${titleVisible ? 'scroll-visible' : ''} text-body text-lg mt-4 max-w-xl mx-auto`}>
            Resolvemos tus dudas antes de que las tengas.
          </p>
        </div>

        <div ref={listRef} className={`scroll-hidden ${listVisible ? 'scroll-visible' : ''} glass-card-light rounded-2xl overflow-hidden border border-gray-200`}>
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              toggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        <p className={`scroll-hidden scroll-hidden-delay-3 ${listVisible ? 'scroll-visible' : ''} text-center text-body/80 text-sm mt-8`}>
          ¿No encuentras tu pregunta? <a href="https://wa.me/34601475239" target="_blank" rel="noopener noreferrer" className="text-brand hover:text-brand-dark transition-colors">Pregúntanos por WhatsApp</a>
        </p>
      </div>
    </section>

    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
    }) }} />
    </>
  );
}
