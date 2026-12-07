import Contact from '../components/Contact';
import PageHero, { HeroStats } from '../components/PageHero';

export default function ContactoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title={<>Hablemos de <span className="text-primary">tu proyecto</span></>}
        description="Cuéntanos qué necesitas y te ayudamos a encontrar la mejor solución. Sin compromiso."
      >
        <HeroStats items={[
          { value: '601 475 239', label: 'Llámanos' },
          { value: 'info@logicalnet.es', label: 'Escríbenos' },
          { value: '< 2h', label: 'Respuesta' },
        ]} />
      </PageHero>
      <Contact />
    </>
  );
}
