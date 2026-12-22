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
    </>
  );
}
