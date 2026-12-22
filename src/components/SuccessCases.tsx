import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { projects, type Project } from './Projects';

type Destacado = Project & {
  resultados: NonNullable<Project['resultados']>;
  image: string;
};

function CaseItem({ project }: { project: Destacado }) {
  const { ref, isVisible } = useScrollAnimation<HTMLAnchorElement>(0.2);
  const metric = project.resultados[0];

  return (
    <Link
      ref={ref}
      to={`/portfolio/${project.title.toLowerCase().replace(/[^a-z]/g, '')}`}
      className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} glass-card rounded-3xl overflow-hidden glass-card-hover transition-all duration-500 group block`}
    >
      <div className="flex flex-col lg:flex-row">
        <div className="lg:w-2/5 relative overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-56 lg:h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
        </div>
        <div className="flex-1 p-8 sm:p-12 flex flex-col justify-center">
          <div className="mb-4">
            <span className="text-4xl sm:text-5xl font-bold text-ink">{metric.metric}</span>
            <span className="text-lg text-body ml-2">{metric.label}</span>
          </div>
          <h3 className="text-2xl font-bold text-ink mb-3">{project.title}</h3>
          <p className="text-body leading-relaxed text-lg">{project.description}</p>
        </div>
      </div>
    </Link>
  );
}

export default function SuccessCases() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const destacados = projects.filter((p): p is Destacado => Boolean(p.resultados?.length) && Boolean(p.image));

  return (
    <section className="py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={titleRef} className="text-center mb-20">
          <span className={`scroll-hidden ${titleVisible ? 'scroll-visible' : ''} text-brand text-sm font-bold tracking-widest uppercase`}>
            Proyectos realizados
          </span>
          <h2 className={`scroll-hidden scroll-hidden-delay-1 ${titleVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mt-4 tracking-tight`}>
            Negocios como el tuyo
          </h2>
        </div>

        <div className="space-y-6">
          {destacados.map((project) => (
            <CaseItem key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
