import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/blog';

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}

function renderMarkdown(paragraph: string) {
  return paragraph
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-black underline decoration-black/40 underline-offset-4 hover:decoration-black font-semibold">$1</a>')
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-black font-semibold">$1</strong>');
}

export default function BlogArticle() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="min-h-screen bg-[#f5f1ea] text-[#111] flex items-center justify-center pt-32 pb-20">
        <div className="text-center px-6">
          <p className="text-[11px] uppercase tracking-[0.35em] font-semibold text-black/50 mb-4">Logical Net · Revista</p>
          <h1 className="font-editorial text-4xl sm:text-5xl mb-6">Artículo no encontrado</h1>
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] border-b-2 border-black pb-1">
            Volver a la revista
          </Link>
        </div>
      </section>
    );
  }

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="min-h-screen bg-[#f5f1ea] text-[#111] mag-grain">
      {/* Cabecera editorial */}
      <div className="max-w-7xl mx-auto px-6 pt-36 pb-8">
        <Link to="/blog" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] font-semibold text-black/50 hover:text-black transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Volver a la revista
        </Link>

        <div className="mt-10 grid lg:grid-cols-12 gap-6 items-end border-b border-black/15 pb-10">
          <div className="lg:col-span-9">
            <p className="text-[11px] uppercase tracking-[0.4em] font-semibold text-black/50 mb-4">{post.category}</p>
            <h1 className="font-editorial text-5xl sm:text-7xl lg:text-[5.4rem] leading-[0.9] tracking-tight">
              {post.title}
            </h1>
          </div>
          <div className="lg:col-span-3 lg:text-right text-sm text-black/55 leading-relaxed">
            <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-black/45 mb-1">Por Logical Net</p>
            <p>{formatDate(post.date)}</p>
            <p>{post.readTime} de lectura</p>
          </div>
        </div>

        <p className="mt-8 max-w-3xl font-editorial text-2xl sm:text-3xl italic leading-snug text-black/75">
          {post.excerpt}
        </p>
      </div>

      {/* Fotografía principal */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative overflow-hidden bg-black">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-[340px] sm:h-[500px] lg:h-[660px] object-cover"
          />
        </div>
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-black/40 mt-3 mb-12">
          <span>Logical Net · Revista</span>
          <span>{post.category}</span>
        </div>
      </div>

      {/* Cuerpo del artículo */}
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-10 pb-16">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-28 border-t-2 border-black pt-5">
            <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-black/45 mb-3">En este artículo</p>
            <p className="font-editorial text-xl leading-tight">{post.title}</p>
            <div className="mt-6 space-y-1.5 text-sm text-black/50">
              <p>{post.category}</p>
              <p>{formatDate(post.date)}</p>
              <p>{post.readTime} de lectura</p>
            </div>
            <Link
              to="/contacto"
              className="inline-block mt-8 bg-black text-[#f5f1ea] text-[10px] font-bold uppercase tracking-[0.25em] px-5 py-3.5 hover:bg-black/80 transition-colors"
            >
              Pedir diagnóstico
            </Link>
          </div>
        </aside>

        <div className="lg:col-span-7 lg:col-start-5">
          <div className="space-y-7 text-[1.12rem] sm:text-[1.22rem] leading-[1.8] text-black/80">
            {post.content.map((paragraph, i) => (
              <div key={i}>
                <p
                  className={i === 0 ? 'mag-dropcap' : ''}
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(paragraph) }}
                />
                {post.pullQuote && i === 1 && (
                  <blockquote className="my-12 py-2 border-y border-black/20">
                    <p className="font-editorial text-3xl sm:text-[2.6rem] leading-[1.08] tracking-tight text-black">
                      «{post.pullQuote}»
                    </p>
                  </blockquote>
                )}
              </div>
            ))}
          </div>

          {/* CTA editorial */}
          <div className="mt-14 bg-[#111] text-[#f5f1ea] p-8 sm:p-10">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#f5f1ea]/50 mb-3">Siguiente paso</p>
            <h3 className="font-editorial text-3xl sm:text-4xl leading-tight mb-4">¿Hablamos de tu negocio?</h3>
            <p className="text-[#f5f1ea]/70 leading-relaxed mb-7">
              Te escuchamos, vemos tu caso y te decimos cómo podemos ayudarte. Sin tecnicismos y sin compromiso.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/contacto"
                className="bg-[#f5f1ea] text-black text-[11px] font-bold uppercase tracking-[0.25em] px-6 py-3.5 hover:bg-white transition-colors"
              >
                Pedir diagnóstico gratis
              </Link>
              <a
                href="https://wa.me/34601475239?text=Hola,%20me%20interesa%20saber%20c%C3%B3mo%20pod%C3%A9is%20ayudar%20a%20mi%20negocio"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#f5f1ea]/30 text-[#f5f1ea] text-[11px] font-bold uppercase tracking-[0.25em] px-6 py-3.5 hover:border-[#f5f1ea] transition-colors"
              >
                WhatsApp 601 475 239
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Sigue leyendo */}
      <div className="border-t border-black/15">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <p className="text-[11px] uppercase tracking-[0.35em] font-semibold text-black/50 mb-8">Sigue leyendo</p>
          <div className="grid sm:grid-cols-3 gap-8">
            {related.map((item) => (
              <Link key={item.slug} to={`/blog/${item.slug}`} className="group block">
                <div className="relative overflow-hidden bg-black mb-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
                <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-black/50 mb-2">{item.category}</p>
                <h3 className="font-editorial text-xl leading-tight group-hover:italic transition-all">{item.title}</h3>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 bg-black text-[#f5f1ea] text-[11px] font-bold uppercase tracking-[0.25em] px-7 py-4 hover:bg-black/80 transition-colors"
            >
              Ver toda la revista
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
