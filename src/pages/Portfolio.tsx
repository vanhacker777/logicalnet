import { Link } from 'react-router-dom';
import { projects } from '../components/Projects';

export default function Portfolio() {
  return (
    <section className="pt-32 pb-20">
      <div className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/8 rounded-full blur-[120px]" />
        </div>
        <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px'}} />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-brand/10 border border-brand/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 bg-brand rounded-full animate-pulse" />
            <span className="text-brand text-xs tracking-widest uppercase font-medium">Portfolio</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink tracking-tight mb-6">
            Nuestros{' '}
            <span className="text-primary">Proyectos</span>
          </h1>
          <p className="text-body text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Soluciones reales que transforman negocios. Cada proyecto es una historia de éxito.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Link
              key={index}
              to={`/portfolio/${project.title.toLowerCase().replace(/[^a-z]/g, '')}`}
              className="glass-card rounded-2xl overflow-hidden glass-card-hover transition-all duration-300 group block hover:scale-[1.01] border border-line hover:border-brand/20"
            >
              <div className="relative h-44 overflow-hidden">
                {project.image ? (
                  <>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
                  </>
                ) : (
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-10 h-10 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.6 9h16.8M3.6 15h16.8M12 3c2.5 2.5 2.5 15.5 0 18-2.5-2.5-2.5-15.5 0-18z" />
                      </svg>
                    </div>
                  </div>
                )}
                {project.highlight && (
                  <span className="absolute top-4 left-4 bg-amber-500/90 text-white text-xs px-2.5 py-0.5 rounded-full font-medium">
                    Destacado
                  </span>
                )}
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 text-xs text-body mb-3">
                  <span>{project.sector}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.date.slice(0, 4)}</span>
                </div>
                {project.url && <span className="text-body text-sm">{project.url}</span>}
                <h3 className="text-xl font-bold text-ink mt-1 mb-2">{project.title}</h3>
                <p className="text-body text-sm leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-surface border border-line text-body px-2.5 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-16">
          <a
            href="/"
            className="inline-flex items-center gap-2 btn-accent px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver al inicio
          </a>
        </div>
      </div>
    </section>
  );
}
