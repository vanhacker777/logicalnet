import { Link } from 'react-router-dom';
import RemoteSupport from '../components/RemoteSupport';
import ProactiveSupport from '../components/ProactiveSupport';
import CtaBanner from '../components/CtaBanner';
import PageHero from '../components/PageHero';
import { Contratacion, Zona } from './ServicioSoporte';
import { serviciosSoporte } from '../data/soporte';
import { zonas } from '../data/zonas';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const steps = [
  { title: 'Revisamos', text: 'Analizamos tus ordenadores, WiFi, archivos y copias de seguridad para saber qué tienes y qué necesita atención.' },
  { title: 'Proponemos', text: 'Te explicamos en lenguaje claro qué conviene hacer y qué cuesta, sin gastos ocultos.' },
  { title: 'Lo resolvemos', text: 'Trabajamos de forma remota siempre que es posible, para no parar tu negocio.' },
];

const advantages = ['Atención cercana.', 'Te lo explicamos claro.', 'Sin gastos ocultos.', 'Respuesta rápida.'];

const faqs = [
  { q: '¿Cuidáis los ordenadores y equipos de mi negocio?', a: 'Sí. Nos ocupamos de ordenadores, impresoras, WiFi, correo, archivos compartidos y copias de seguridad, para que todo funcione sin sustos.' },
  { q: '¿Trabajáis de forma remota?', a: 'Siempre que es posible. Resolvemos la mayoría de incidencias sin desplazamientos, de forma que tu negocio no tiene que parar.' },
  { q: '¿Atendéis a negocios y también a autónomos?', a: 'Sí, atendemos tanto a negocios (hostelería, farmacias, tiendas, oficinas...) como a autónomos que necesitan ayuda con sus equipos.' },
  { q: '¿Cuánto cuesta?', a: 'Depende de lo que necesites. Revisamos tu caso y te damos un presupuesto claro antes de empezar, sin gastos ocultos.' },
  { q: '¿Atendéis en inglés?', a: 'Sí, contamos con atención bilingüe.' },
];

function Section({ id, eyebrow, title, children }: { id?: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-brand text-sm font-bold tracking-widest uppercase">{eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mt-3 tracking-tight">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

export default function Soporte() {
  const { ref, isVisible } = useScrollAnimation<HTMLUListElement>(0.1);

  return (
    <>
      <PageHero
        eyebrow="Soporte informático"
        title={<>Soporte informático <span className="text-primary">para tu negocio</span></>}
        description="Cuidamos tus ordenadores, WiFi, correo, archivos y copias de seguridad, y resolvemos las averías sin parar tu actividad. Atendemos a negocios de toda la Comunidad de Madrid."
      >
        <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <a href="tel:+34601475239" className="btn-accent px-8 py-3.5 rounded-full text-base font-bold transition-all duration-300 hover:shadow-lg hover:shadow-accent/40 inline-flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
            Llamar al 601 475 239
          </a>
          <Link to="/contacto" className="btn-secondary px-8 py-3.5 rounded-full text-base font-semibold transition-all duration-300">
            Pedir presupuesto
          </Link>
        </div>
      </PageHero>

      <div className="section-band">
        <Section id="servicios-soporte" eyebrow="Qué cuidamos" title="Todo lo que tu negocio necesita para funcionar sin sustos">
          <ul ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviciosSoporte.map((item, i) => (
              <li
                key={item.slug}
                className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} glass-card ${i % 2 === 0 ? 'tint-sky' : 'tint-mint'} rounded-3xl p-7`}
                style={{ transitionDelay: `${0.1 * i}s` }}
              >
                <h3 className="text-lg font-extrabold text-ink mb-2">
                  <Link to={`/soporte/${item.slug}`} className="hover:text-brand transition-colors">{item.title}</Link>
                </h3>
                <p className="text-body text-sm leading-relaxed">{item.description}</p>
              </li>
            ))}
          </ul>
          <p className="text-center text-sm text-body mt-8">Pulsa sobre un servicio para ver en detalle qué incluye.</p>
        </Section>
      </div>

      <ProactiveSupport />

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-brand text-sm font-bold tracking-widest uppercase">Zona de servicio</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mt-3 mb-6 tracking-tight">Soporte informático en la Comunidad de Madrid</h2>
          <Zona />
          <ul className="flex flex-wrap justify-center gap-3 mt-8">
            {zonas.map((z) => (
              <li key={z.slug}>
                <Link to={`/zonas/${z.slug}`} className="glass-card glass-card-hover inline-block rounded-full px-5 py-2.5 text-ink text-sm font-bold transition-all duration-300">
                  {z.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contratacion />

      <Section eyebrow="Cómo trabajamos" title="Tres pasos, sin complicarte">
        <ol className="grid sm:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <li key={step.title} className="glass-card tint-sky rounded-3xl p-7">
              <span className="text-brand text-sm font-extrabold tracking-widest">0{i + 1}</span>
              <h3 className="text-xl font-extrabold text-ink mt-2 mb-2">{step.title}</h3>
              <p className="text-body text-sm leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <div className="section-band">
        <RemoteSupport />
      </div>

      <Section eyebrow="Por qué Logical Net" title="Una forma de trabajar clara">
        <ul className="flex flex-wrap justify-center gap-4">
          {advantages.map((item) => (
            <li key={item} className="glass-card rounded-full px-6 py-3 flex items-center gap-2 text-ink font-bold text-sm">
              <svg className="w-5 h-5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <div className="section-band">
        <section className="py-16">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-10">
              <span className="text-brand text-sm font-bold tracking-widest uppercase">Preguntas frecuentes</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mt-3 tracking-tight">Resolvemos tus dudas</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((item) => (
                <details key={item.q} className="glass-card rounded-2xl p-6 group">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-ink font-bold">
                    {item.q}
                    <span className="text-brand text-2xl leading-none transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="text-body leading-relaxed mt-4">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>

      <CtaBanner />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
      }) }} />
    </>
  );
}
