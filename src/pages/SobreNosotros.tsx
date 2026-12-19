import About from '../components/About';
import StatsCounter from '../components/StatsCounter';
import Values from '../components/Values';
import Timeline from '../components/Timeline';
import SuccessCases from '../components/SuccessCases';
import CtaBanner from '../components/CtaBanner';
import PageHero, { HeroStats } from '../components/PageHero';

export default function SobreNosotros() {
  return (
    <>
      <PageHero
        eyebrow="Sobre Nosotros"
        title={<>Más de <span className="text-primary">20 años</span> impulsando empresas</>}
        description="Conoce a Logical Net, nuestra historia y los resultados que hemos conseguido junto a nuestros clientes."
      >
        <HeroStats items={[
          { value: '20+', label: 'Años de trayectoria' },
          { value: '100+', label: 'Empresas confían en nosotros' },
          { value: '98%', label: 'Clientes satisfechos' },
        ]} />
      </PageHero>
      <About />
      <StatsCounter />
      <Values />
      <Timeline />
      <SuccessCases />
      <CtaBanner />
    </>
  );
}
