import { Link, useParams } from 'react-router-dom';
import NotFound from './NotFound';
import CtaBanner from '../components/CtaBanner';
import PageHero from '../components/PageHero';
import { formasDeContratacion, serviciosSoporte } from '../data/soporte';

const ctaPorServicio: Record<string, string> = {
  'servidores-nube': '¿Y si dejaras de depender de un ordenador del local?',
  'servidores-fisicos': '¿Tus equipos están en buenas manos?',
  'nas-synology': '¿Dónde guardas los archivos de tu negocio?',
  'correo-nube': '¿Tu correo da buena imagen?',
  'redes-wifi-empresa': '¿Tu WiFi aguanta el ritmo de tu negocio?',
  'mantenimiento-informatico': '¿Quién cuida de tus equipos?',
};

export function Zona() {
  return (
    <p className="text-body leading-relaxed max-w-3xl mx-auto text-center">
      Trabajamos en toda la <strong className="text-ink font-bold">Comunidad de Madrid</strong>, tanto en el centro como en el extrarradio.
      Cuando el trabajo no exige estar delante del equipo, lo resolvemos de forma remota.
    </p>
  );
}

export function Contratacion({ id }: { id?: string }) {
  return (
    <section id={id} className="py-16 section-band">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-brand text-sm font-bold tracking-widest uppercase">Formas de contratación</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mt-3 tracking-tight">Elige cómo quieres trabajar con nosotros</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {formasDeContratacion.map((forma) => (
            <div
              key={forma.title}
              className={`glass-card rounded-3xl p-7 relative ${forma.destacada ? 'tint-mint' : 'tint-sky'}`}
            >
              {forma.destacada && (
                <span className="absolute -top-3 left-7 bg-[#0cf387] text-ink text-xs font-extrabold tracking-wide uppercase rounded-full px-3 py-1">
                  Recomendado para empezar
                </span>
              )}
              <h3 className="text-xl font-extrabold text-ink mb-2">{forma.title}</h3>
              <p className="text-body text-sm leading-relaxed">{forma.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Page of one IT support service. The service is chosen by the last part of the address.
export default function ServicioSoporte() {
  const { slug } = useParams();
  const servicio = serviciosSoporte.find((s) => s.slug === slug);

  if (!servicio) return <NotFound />;

  const otros = serviciosSoporte.filter((s) => s.slug !== servicio.slug);

  return (
    <div className="theme-dark min-h-screen">
      <PageHero eyebrow="Soporte informático" title={servicio.title} description={servicio.description}>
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
                  <svg className="w-6 h-6 text-brand shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card rounded-3xl p-8">
            <h2 className="text-2xl font-extrabold text-ink mb-4">Para quién es</h2>
            <p className="text-body leading-relaxed mb-6">{servicio.who}</p>
            <h2 className="text-2xl font-extrabold text-ink mb-4">Zona de servicio</h2>
            <p className="text-body leading-relaxed">
              Atendemos a negocios de toda la Comunidad de Madrid, en el centro y en el extrarradio. Cuando el trabajo no exige estar delante del equipo, lo resolvemos de forma remota.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 section-band">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-brand text-sm font-bold tracking-widest uppercase">Problemas que resolvemos</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mt-3 tracking-tight">Señales de que lo necesitas</h2>
          </div>
          <ul className="grid sm:grid-cols-3 gap-6">
            {servicio.problemas.map((p) => (
              <li key={p} className="glass-card tint-mint rounded-2xl p-6 flex gap-3 text-ink font-semibold">
                <svg className="w-6 h-6 text-brand shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contratacion />

      <section className="py-16">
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

      <div className="section-band">
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-2xl font-extrabold text-ink mb-8 text-center">Otros servicios de soporte</h2>
            <ul className="flex flex-wrap justify-center gap-3">
              {otros.map((otro) => (
                <li key={otro.slug}>
                  <Link to={`/soporte/${otro.slug}`} className="glass-card glass-card-hover inline-block rounded-full px-5 py-2.5 text-ink text-sm font-bold transition-all duration-300">
                    {otro.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <CtaBanner title={ctaPorServicio[servicio.slug]} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://logicalnet.es' },
          { '@type': 'ListItem', position: 2, name: 'Soporte informático', item: 'https://logicalnet.es/soporte' },
          { '@type': 'ListItem', position: 3, name: servicio.title, item: `https://logicalnet.es/soporte/${servicio.slug}` },
        ],
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: servicio.faqs.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
      }) }} />
    </div>
  );
}
