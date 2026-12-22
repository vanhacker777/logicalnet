import { Link } from 'react-router-dom';
import Process from '../components/Process';
import AICases from '../components/AICases';
import BeforeAfter from '../components/BeforeAfter';
import SpecializedServices from '../components/SpecializedServices';
import CtaBanner from '../components/CtaBanner';
import PageHero, { HeroStats } from '../components/PageHero';

export default function Servicios() {
  return (
    <>
      <PageHero
        eyebrow="Soluciones"
        title={<>Más clientes y menos tareas para <span className="text-primary">tu negocio</span></>}
        description="Todo lo que necesitas para que te encuentren, te atiendan mejor y te quiten de encima lo repetitivo. Sin tecnicismos y a tu ritmo."
      >
        <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <Link to="/contacto" className="btn-accent px-8 py-3.5 rounded-full text-base font-bold transition-all duration-300 hover:shadow-lg hover:shadow-accent/40 inline-flex items-center gap-2">
            Pedir diagnóstico gratis
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
          <Link to="/contacto" className="btn-secondary px-8 py-3.5 rounded-full text-base font-semibold transition-all duration-300">
            Hablar con nosotros
          </Link>
        </div>
        <HeroStats items={[
          { value: '100+', label: 'Negocios atendidos' },
          { value: '98%', label: 'Clientes satisfechos' },
          { value: '< 24h', label: 'Tiempo de respuesta' },
        ]} />
      </PageHero>
      <Process />
      <AICases />
      <BeforeAfter />
      <SpecializedServices />
      <CtaBanner />
    </>
  );
}
