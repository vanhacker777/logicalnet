import { Link, useParams } from 'react-router-dom';
import NotFound from './NotFound';
import CtaBanner from '../components/CtaBanner';
import PageHero from '../components/PageHero';
import { zonas } from '../data/zonas';
import { serviciosSoporte } from '../data/soporte';
import { serviciosGenerales } from '../data/servicios';

const razones = [
  { title: 'Cercanía real', desc: 'Somos de la zona: te atendemos como un informático de confianza, no como un número.' },
  { title: 'Respuesta rápida', desc: 'La mayoría de incidencias se resuelven por remoto, sin que tengas que parar tu negocio.' },
  { title: 'Sin tecnicismos', desc: 'Te lo explicamos claro y te decimos qué merece la pena y qué no, sin gastos ocultos.' },
  { title: 'Todo en uno', desc: 'Equipos, web, Google, WhatsApp y llamadas. Un solo proveedor para todo lo digital de tu negocio.' },
];

export default function ZonaLocal() {
  const { slug } = useParams();
  const zona = zonas.find((z) => z.slug === slug);

  if (!zona) return <NotFound />;

  return (
    <div className="theme-dark min-h-screen">
      <PageHero
        eyebrow="Zona de servicio"
        title={<>Soporte informático y soluciones digitales en <span className="text-primary">{zona.nombre}</span></>}
        description={zona.descripcion}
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

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-brand text-sm font-bold tracking-widest uppercase">Soporte informático</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mt-3 tracking-tight">
              Cuidamos los equipos de tu negocio en {zona.nombre}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviciosSoporte.map((s, i) => (
              <Link
                key={s.slug}
                to={`/soporte/${s.slug}`}
                className={`glass-card ${i % 2 === 0 ? 'tint-sky' : 'tint-mint'} glass-card-hover rounded-3xl p-7 transition-all duration-300`}
              >
                <h3 className="text-lg font-extrabold text-ink mb-2">{s.title}</h3>
                <p className="text-body text-sm leading-relaxed">{s.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 section-band">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-brand text-sm font-bold tracking-widest uppercase">Soluciones para crecer</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mt-3 tracking-tight">
              Qué hacemos por los negocios de {zona.nombre}
            </h2>
          </div>
          <ul className="flex flex-wrap justify-center gap-3">
            {serviciosGenerales.map((s) => (
              <li key={s.slug}>
                <Link to={`/servicios/${s.slug}`} className="glass-card glass-card-hover inline-block rounded-full px-5 py-2.5 text-ink text-sm font-bold transition-all duration-300">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-brand text-sm font-bold tracking-widest uppercase">Por qué nos eligen</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mt-3 tracking-tight">
              Un informático de confianza en {zona.nombre}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {razones.map((r) => (
              <div key={r.title} className="glass-card rounded-3xl p-7">
                <h3 className="text-lg font-bold text-ink mb-2">{r.title}</h3>
                <p className="text-body text-sm leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title={`¿Hablamos de tu negocio en ${zona.nombre}?`} subtitle="Diagnóstico gratuito y presupuesto cerrado, sin compromiso." />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://logicalnet.es' },
          { '@type': 'ListItem', position: 2, name: 'Zona de servicio', item: 'https://logicalnet.es/soporte' },
          { '@type': 'ListItem', position: 3, name: zona.nombre, item: `https://logicalnet.es/zonas/${zona.slug}` },
        ],
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: `Soporte informático y soluciones digitales en ${zona.nombre}`,
        description: zona.descripcion,
        areaServed: { '@type': 'City', name: zona.nombre },
        provider: { '@type': 'Organization', name: 'Logical Net', telephone: '+34601475239', url: 'https://logicalnet.es' },
      }) }} />
    </div>
  );
}
