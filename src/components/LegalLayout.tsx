import type { ReactNode } from 'react';

export default function LegalLayout({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className="theme-dark min-h-screen pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink mb-2">{title}</h1>
        <p className="text-body/60 text-sm mb-10">Última actualización: {updated}</p>
        <div className="space-y-8 text-body leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
