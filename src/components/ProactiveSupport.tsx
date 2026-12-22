import { useScrollAnimation } from '../hooks/useScrollAnimation';

const features = [
  {
    icon: 'M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178zM15 12a3 3 0 11-6 0 3 3 0 016 0z',
    title: 'Vigilamos todo el día',
    desc: 'Cuidamos tus equipos, WiFi, correo y copias de seguridad a todas horas, también cuando cierras el negocio.',
  },
  {
    icon: 'M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0',
    title: 'Te avisamos antes',
    desc: 'Te avisamos antes de que falle algo: un disco lleno, una copia que no se hace, una licencia a punto de caducar.',
  },
  {
    icon: 'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z',
    title: 'Ayuda rápida con IA',
    desc: 'Un asistente resuelve los problemas sencillos al momento y pasa los importantes a una persona, sin hacerte esperar.',
  },
  {
    icon: 'M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25M9 16.5v.75m3-3v3M15 12v5.25m-4.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z',
    title: 'Te lo contamos claro',
    desc: 'Cada mes te explicamos cómo están tus equipos y qué hemos arreglado, en un lenguaje que se entiende.',
  },
];

export default function ProactiveSupport() {
  const { ref, isVisible } = useScrollAnimation(0.15);

  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`scroll-scale ${isVisible ? 'scroll-visible' : ''} relative overflow-hidden rounded-[2.5rem] border border-line p-8 sm:p-14`}
          style={{ background: 'linear-gradient(135deg, rgba(41,151,255,0.12) 0%, rgba(12,243,135,0.05) 55%, rgba(10,17,32,0) 100%)' }}
        >
          <div className="absolute -top-32 -right-20 w-[380px] h-[380px] bg-brand/20 rounded-full blur-[130px] pointer-events-none" />
          <div className="absolute -bottom-32 -left-20 w-[320px] h-[320px] bg-accent/10 rounded-full blur-[130px] pointer-events-none" />

          <div className="relative">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-accent text-sm font-bold tracking-widest uppercase">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  Soporte proactivo
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink mt-4 tracking-tight">
                  Te avisamos antes<br className="hidden sm:block" /> de que algo falle
                </h2>
              </div>
              <p className="text-body text-lg leading-relaxed max-w-md">
                Dejamos de apagar fuegos para evitarlos: vigilamos tus equipos, te avisamos antes de que algo falle y resolvemos lo sencillo con ayuda de la IA.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div key={feature.title} className="glass-card rounded-2xl p-6">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-brand/15 border border-brand/25 text-brand mb-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d={feature.icon} />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-ink mb-2">{feature.title}</h3>
                  <p className="text-body text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
