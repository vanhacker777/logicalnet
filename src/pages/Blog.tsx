import { useState } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blog';

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function Blog() {
  const [categoria, setCategoria] = useState('Todas');
  const featured = blogPosts[0];
  const resto = blogPosts.slice(1);
  const categorias = ['Todas', ...Array.from(new Set(resto.map((p) => p.category)))];
  const filtrados = categoria === 'Todas' ? resto : resto.filter((p) => p.category === categoria);

  return (
    <section className="min-h-screen bg-[#f5f1ea] text-[#111] mag-grain">
      {/* Cabecera de revista */}
      <div className="pt-36 pb-10 border-b border-black/15">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.4em] font-semibold text-black/50 mb-3">Logical Net · Revista</p>
              <h1 className="font-editorial text-7xl sm:text-8xl lg:text-[10rem] leading-[0.8] tracking-tight">
                Ideas
              </h1>
            </div>
            <div className="sm:text-right text-[11px] uppercase tracking-[0.28em] text-black/50 leading-relaxed">
              <p>Nº 01 · {new Date().getFullYear()}</p>
              <p>Historias para hacer crecer tu negocio</p>
            </div>
          </div>
          <p className="mt-8 max-w-xl text-base sm:text-lg text-black/65 leading-relaxed">
            Consejos sencillos para conseguir más clientes, atender mejor y ahorrar tiempo. Sin tecnicismos, contados como mereces.
          </p>
        </div>
      </div>

      {/* Historia de portada */}
      <article className="max-w-7xl mx-auto px-6 py-10 sm:py-14">
        <Link to={`/blog/${featured.slug}`} className="group grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8 relative overflow-hidden bg-black">
            <img
              src={featured.image}
              alt={featured.title}
              className="w-full h-[360px] sm:h-[500px] lg:h-[620px] object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
            <span className="absolute top-5 left-5 bg-[#f5f1ea] text-black text-[10px] font-bold uppercase tracking-[0.3em] px-3 py-1.5">
              Historia de portada
            </span>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.35em] font-semibold text-black/50 mb-4">{featured.category}</p>
            <h2 className="font-editorial text-4xl sm:text-5xl leading-[0.95] tracking-tight group-hover:italic transition-all">
              {featured.title}
            </h2>
            <p className="mt-5 text-black/65 leading-relaxed">{featured.excerpt}</p>
            <div className="mt-6 pt-4 border-t border-black/15 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-black/45">
              <span>{formatDate(featured.date)}</span>
              <span aria-hidden="true">·</span>
              <span>{featured.readTime} de lectura</span>
            </div>
            <span className="inline-flex items-center gap-2 mt-6 text-sm font-bold uppercase tracking-[0.2em] border-b-2 border-black pb-1 group-hover:gap-3 transition-all">
              Leer historia
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </div>
        </Link>
      </article>

      {/* Últimas historias */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex items-center justify-between gap-6 border-b border-black/15 pb-6 mb-10">
          <h2 className="font-editorial text-3xl sm:text-4xl tracking-tight">Últimas noticias</h2>
          <div className="hidden sm:flex flex-wrap items-center gap-2">
            {categorias.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoria(cat)}
                className={`text-[11px] uppercase tracking-[0.2em] font-semibold px-3.5 py-1.5 rounded-full border transition-colors ${
                  categoria === cat
                    ? 'bg-black text-[#f5f1ea] border-black'
                    : 'border-black/20 text-black/60 hover:border-black hover:text-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex sm:hidden flex-wrap items-center gap-2 mb-10 -mt-4">
          {categorias.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoria(cat)}
              className={`text-[11px] uppercase tracking-[0.2em] font-semibold px-3.5 py-1.5 rounded-full border transition-colors ${
                categoria === cat
                  ? 'bg-black text-[#f5f1ea] border-black'
                  : 'border-black/20 text-black/60 hover:border-black hover:text-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {filtrados.map((post, index) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="group block">
              <div className="relative overflow-hidden bg-black mb-5">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 font-editorial text-2xl text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-black/50 mb-3">{post.category}</p>
              <h3 className="font-editorial text-2xl leading-[1.05] tracking-tight mb-3 group-hover:italic transition-all">
                {post.title}
              </h3>
              <p className="text-sm text-black/60 leading-relaxed mb-5">{post.excerpt}</p>
              <div className="pt-3 border-t border-black/15 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-black/45">
                <span>{formatDate(post.date)}</span>
                <span>{post.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Contratapa */}
      <div className="bg-[#111] text-[#f5f1ea]">
        <div className="max-w-7xl mx-auto px-6 py-16 sm:py-20 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.35em] text-[#f5f1ea]/50 mb-4">Tu historia</p>
            <h2 className="font-editorial text-4xl sm:text-6xl leading-[0.95] tracking-tight max-w-2xl">
              ¿Quieres que tu negocio sea la próxima historia?
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/contacto"
              className="bg-[#f5f1ea] text-black text-[11px] font-bold uppercase tracking-[0.25em] px-7 py-4 hover:bg-white transition-colors"
            >
              Pedir diagnóstico gratis
            </Link>
            <Link
              to="/"
              className="border border-[#f5f1ea]/30 text-[#f5f1ea] text-[11px] font-bold uppercase tracking-[0.25em] px-7 py-4 hover:border-[#f5f1ea] transition-colors"
            >
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
