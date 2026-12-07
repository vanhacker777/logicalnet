import { Link } from 'react-router-dom';
import RemoteSupport from '../components/RemoteSupport';
import CtaBanner from '../components/CtaBanner';
import PageHero, { HeroStats } from '../components/PageHero';

export default function Soporte() {
  return (
    <>
      <PageHero
        eyebrow="Soporte IT"
        title={<>Soporte técnico <span className="text-primary">24/7</span> para tu empresa</>}
        description="Mantenimiento, reparación y gestión de servidores, NAS, redes, correo en nube y más. Siempre disponibles cuando nos necesitas."
      >
        <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <a href="tel:+34601475239" className="btn-accent px-8 py-3.5 rounded-full text-base font-bold transition-all duration-300 hover:shadow-lg hover:shadow-accent/40 inline-flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
            Llamar ahora
          </a>
          <Link to="/contacto" className="btn-secondary px-8 py-3.5 rounded-full text-base font-semibold transition-all duration-300">
            Solicitar asesoría
          </Link>
        </div>
        <HeroStats items={[
          { value: '20+', label: 'Años de experiencia' },
          { value: '24/7', label: 'Disponibilidad' },
          { value: '<2h', label: 'Tiempo de respuesta' },
        ]} />
      </PageHero>
      <RemoteSupport />
      <CtaBanner />
    </>
  );
}
