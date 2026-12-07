import FAQ from '../components/FAQ';
import CtaBanner from '../components/CtaBanner';
import PageHero from '../components/PageHero';

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title={<>Preguntas <span className="text-primary">frecuentes</span></>}
        description="Resolvemos las dudas más comunes sobre nuestros servicios y cómo trabajamos."
      />
      <FAQ />
      <CtaBanner />
    </>
  );
}
