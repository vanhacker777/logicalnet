import { useScrollAnimation } from '../hooks/useScrollAnimation';

const REVIEW_LINK = 'https://g.page/r/CQyYdJCdbTowEAE/review';

const resenas = [
  { nombre: 'Pedro Exposito Fraire', texto: 'Vicente es un gran profesional. No dudes en llevar tu equipo o cualquier necesidad o escenario informático: te lo resuelve, con una gran relación calidad-precio.' },
  { nombre: 'Rodrigo Urtulla', texto: 'Mejoraron toda mi infraestructura informática adaptándola a la nube, con la mejor calidad/precio, rapidez y una excelente atención personalizada.' },
  { nombre: 'Adile Chouitat', texto: 'Ayudaron a resolver mis problemas con la red informática y mejoraron mis costes fijos en informática.' },
  { nombre: 'Luis García', texto: 'Servicios de informática global.' },
];

function Estrellas({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-[#fbbf24]" aria-label="5 de 5 estrellas">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={className} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 00-.364 1.118l1.286 3.958c.3.921-.755 1.688-1.539 1.118l-3.367-2.446a1 1 0 00-1.175 0l-3.367 2.446c-.784.57-1.838-.197-1.539-1.118l1.286-3.958a1 1 0 00-.364-1.118L2.06 9.385c-.783-.57-.381-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.958z" />
        </svg>
      ))}
    </span>
  );
}

export default function Reviews() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);

  return (
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={titleRef} className="text-center mb-14">
          <span className={`scroll-hidden ${titleVisible ? 'scroll-visible' : ''} text-brand text-sm font-bold tracking-widest uppercase`}>
            Reseñas de Google
          </span>
          <h2 className={`scroll-hidden scroll-hidden-delay-1 ${titleVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl font-bold text-ink mt-4 tracking-tight`}>
            Lo que opinan nuestros clientes
          </h2>
        </div>

        <div className={`scroll-hidden scroll-hidden-delay-1 ${titleVisible ? 'scroll-visible' : ''} flex flex-col sm:flex-row items-center justify-center gap-4 mb-12`}>
          <div className="flex items-center gap-3">
            <span className="text-5xl font-extrabold text-ink">5,0</span>
            <Estrellas className="w-6 h-6" />
          </div>
          <span className="text-body text-sm">4 reseñas en Google</span>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          {resenas.map((r, i) => (
            <figure
              key={r.nombre}
              className={`scroll-hidden ${titleVisible ? 'scroll-visible' : ''} glass-card rounded-3xl p-7 flex flex-col gap-4 border border-line`}
              style={{ transitionDelay: `${0.1 * (i + 1)}s` }}
            >
              <Estrellas />
              <blockquote className="text-body leading-relaxed">“{r.texto}”</blockquote>
              <figcaption className="flex items-center gap-3 pt-1">
                <span className="w-9 h-9 rounded-full bg-brand/15 border border-brand/25 text-brand flex items-center justify-center font-bold text-sm">
                  {r.nombre.split(' ').map((p) => p[0]).slice(0, 2).join('')}
                </span>
                <span className="text-ink text-sm font-semibold">{r.nombre}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="text-center">
          <a
            href={REVIEW_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 btn-secondary px-8 py-3.5 rounded-full text-base font-bold transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
            </svg>
            Déjanos una reseña en Google
          </a>
        </div>
      </div>
    </section>
  );
}
