import Contact from '../components/Contact';
import PageHero, { HeroStats } from '../components/PageHero';

export default function ContactoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title={<>Hablemos de <span className="text-primary">tu negocio</span></>}
        description="Cuéntanos qué necesitas y te decimos cómo podemos ayudarte. Sin tecnicismos y sin compromiso."
      >
        <HeroStats items={[
          { value: '601 475 239', label: 'Llámanos' },
          { value: 'info@logicalnet.es', label: 'Escríbenos' },
          { value: '< 24h', label: 'Respuesta' },
        ]} />
      </PageHero>
      <Contact />

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-brand text-sm font-bold tracking-widest uppercase">Dónde estamos</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mt-3 tracking-tight">
              Av. de España, 52 local 17 · Majadahonda (Madrid)
            </h2>
          </div>
          <div className="glass-card rounded-3xl overflow-hidden border border-line">
            <iframe
              title="Mapa de Logical Net en Majadahonda"
              src="https://www.google.com/maps?q=Avenida+de+Espa%C3%B1a+52,+Majadahonda,+Madrid&output=embed"
              className="w-full h-[420px]"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="text-center text-body text-sm mt-6">
            <a
              href="https://www.google.com/maps/place/?q=place_id:ChIJ87C_mh6FQQ0RDJh0kJ1tOjA"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand hover:underline font-semibold"
            >
              Abrir en Google Maps →
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
