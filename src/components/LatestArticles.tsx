import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blog';

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function LatestArticles() {
  const posts = blogPosts.slice(0, 4);

  return (
    <section className="relative bg-[#f5f1ea] text-[#111] mag-grain py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-black/15 pb-8 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.4em] font-semibold text-black/50 mb-3">Logical Net · Revista</p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[0.92] tracking-tight">
              Últimas noticias
            </h2>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 self-start sm:self-auto bg-[#111] text-[#f5f1ea] text-[11px] font-bold uppercase tracking-[0.25em] px-6 py-3.5 hover:bg-black/80 transition-colors"
          >
            Ver toda la revista
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <p className="max-w-xl text-black/65 leading-relaxed mb-12 -mt-2">
          Ideas sencillas para conseguir más clientes, atender mejor y ahorrar tiempo. Explicado sin tecnicismos.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {posts.map((post, index) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="group flex flex-col">
              <div className="relative overflow-hidden bg-black mb-5">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-44 sm:h-48 object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 font-editorial text-2xl text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-black/50 mb-3">{post.category}</p>
              <h3 className="font-editorial text-xl lg:text-[1.4rem] leading-[1.08] tracking-tight mb-3 group-hover:italic transition-all">
                {post.title}
              </h3>
              <p className="text-sm text-black/60 leading-relaxed mb-5 line-clamp-3">{post.excerpt}</p>
              <div className="mt-auto pt-3 border-t border-black/15 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em] text-black/45">
                <span>{formatDate(post.date)}</span>
                <span className="shrink-0">{post.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
