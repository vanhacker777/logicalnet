import type { ReactNode } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

type Props = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
};

// Title block shared by the pages other than the home page (light theme).
export default function PageHero({ eyebrow, title, description, children }: Props) {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section className="relative overflow-hidden pt-40 pb-20 sm:pb-24">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 right-[-10%] w-[480px] h-[480px] bg-accent/20 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 left-[-15%] w-[460px] h-[460px] bg-brand/12 rounded-full blur-[140px]" />
      </div>

      <div ref={ref} className="relative max-w-5xl mx-auto px-6 text-center">
        <span className={`scroll-hidden ${isVisible ? 'scroll-visible' : ''} inline-flex items-center gap-2 bg-white/[0.06] border border-white/10 rounded-full px-4 py-1.5 mb-6`}>
          <span className="w-2 h-2 bg-accent rounded-full" />
          <span className="text-brand text-xs font-bold tracking-widest uppercase">{eyebrow}</span>
        </span>
        <h1 className={`scroll-hidden scroll-hidden-delay-1 ${isVisible ? 'scroll-visible' : ''} text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink tracking-tight mb-6`}>
          {title}
        </h1>
        <p className={`scroll-hidden scroll-hidden-delay-2 ${isVisible ? 'scroll-visible' : ''} text-lg sm:text-xl text-body max-w-2xl mx-auto leading-relaxed`}>
          {description}
        </p>
        {children}
      </div>
    </section>
  );
}

// Row of figures shown under the title.
export function HeroStats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 mt-10 pt-8 border-t border-line">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-3">
          <span className="text-xl font-extrabold text-ink">{item.value}</span>
          <span className="text-xs text-body leading-tight">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
