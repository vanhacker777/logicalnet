import { Link, useParams } from 'react-router-dom';
import NotFound from './NotFound';
import CtaBanner from '../components/CtaBanner';
import PageHero from '../components/PageHero';
import { serviciosGenerales } from '../data/servicios';

const ctaPorServicio: Record<string, string> = {
  'ia-automatizacion': '¿Listo para automatizar tu empresa?',
  'llamadas-ia': '¿Quieres no perder ni una llamada?',
  'whatsapp-ia': '¿Y si tu WhatsApp respondiera solo?',
  'agentes-autonomos': '¿Qué tareas quieres delegar en la IA?',
  'desarrollo-web': '¿Preparado para una web que venda?',
  'diseno-web': '¿Le damos a tu marca la web que merece?',
  'marketing-digital': '¿Listo para atraer más clientes?',
  'seo-google-ads': '¿Quieres aparecer en Google?',
  'software-a-medida': '¿Y si tu software trabajara a tu medida?',
  'ciberseguridad': '¿Tu empresa está protegida?',
};

// Page of one general service (IA, web, marketing, software, ciberseguridad).
// The service is chosen by the last part of the address (/servicios/<slug>).
export default function ServicioGeneral() {
  const { slug } = useParams();
  const servicio = serviciosGenerales.find((s) => s.slug === slug);

  if (!servicio) return <NotFound />;

  const otros = serviciosGenerales.filter((s) => s.slug !== servicio.slug);

  return (
    <div className="theme-dark min-h-screen">
      <PageHero eyebrow="Servicios" title={servicio.title} description={servicio.description}>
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

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-8 items-start">
          <div className="glass-card tint-sky rounded-3xl p-8">
            <h2 className="text-2xl font-extrabold text-ink mb-6">Qué incluye</h2>
            <ul className="space-y-4">
              {servicio.includes.map((item) => (
                <li key={item} className="flex gap-3 text-ink font-semibold">
                  <svg className="w-6 h-6 text-[#0cf387] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card rounded-3xl p-8">
            <h2 className="text-2xl font-extrabold text-ink mb-4">Para quién es</h2>
            <p className="text-body leading-relaxed">{servicio.who}</p>
          </div>
        </div>
      </section>

      <section className="py-16 section-band">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-brand text-sm font-bold tracking-widest uppercase">Preguntas frecuentes</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mt-3 tracking-tight">Resolvemos tus dudas</h2>
          </div>
          <div className="space-y-4">
            {servicio.faqs.map((item) => (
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

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-extrabold text-ink mb-8 text-center">Otros servicios</h2>
          <ul className="flex flex-wrap justify-center gap-3">
            {otros.map((otro) => (
              <li key={otro.slug}>
                <Link to={`/servicios/${otro.slug}`} className="glass-card glass-card-hover inline-block rounded-full px-5 py-2.5 text-ink text-sm font-bold transition-all duration-300">
                  {otro.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner title={ctaPorServicio[servicio.slug]} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        serviceType: servicio.title,
        description: servicio.description,
        provider: { '@type': 'Organization', name: 'Logical Net', telephone: '+34601475239', url: 'https://logicalnet.es' },
        areaServed: 'ES',
      }) }} />
    </div>
  );
}
