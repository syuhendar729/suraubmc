// File: src/app/article/page.tsx

import Image from 'next/image';
import Link from 'next/link';
import { getArticles } from '../../../lib/articles/queries';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default async function ArticlePage() {
  const articles = await getArticles();

  return (
    <div className="min-h-screen bg-surau-cream">

      {/* --- HERO SECTION --- */}
      <section className="relative w-full h-[40vh] md:h-[55vh] flex items-center justify-center overflow-hidden">
        <Image
          src="/history.jpg"
          alt="Hero Artikel Surau BMC"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-blue-fade-overlay"></div>

        <div className="relative z-10 text-center px-4">
          <span className="text-surau-new-yellow font-bold tracking-widest text-sm uppercase mb-3 block">
            — Jendela Informasi
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            Berita & Artikel
          </h1>
        </div>
      </section>

      {/* --- CONTENT SECTION --- */}
      <section className="max-w-5xl mx-auto px-6 py-16 md:py-24">

        <div className="mb-12 border-l-4 border-surau-new-yellow pl-4">
          <h2 className="text-3xl md:text-4xl font-bold text-surau-blue">
            Berita Terbaru
          </h2>
        </div>

        {articles.length === 0 ? (
          <p className="text-gray-500 text-center py-10">Belum ada artikel yang dipublikasikan.</p>
        ) : (
          <div className="flex flex-col">
            {articles.map((article, index) => (
              <article
                key={article.id}
                className={`flex flex-col md:flex-row gap-8 items-center py-10 ${
                  index !== articles.length - 1 ? 'border-b border-surau-blue/20' : ''
                }`}
              >
                <div className="w-full md:w-5/12 shrink-0 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md group">
                  <Image
                    src={article.cover_image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>

                <div className="w-full md:w-7/12 flex flex-col">
                  <span className="text-sm text-surau-blue font-semibold mb-2 block">
                    {formatDate(article.created_at)} &middot; {article.author}
                  </span>

                  <h3 className="text-2xl font-bold text-gray-900 mb-4 leading-snug hover:text-surau-blue transition-colors">
                    <Link href={`/article/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-6 line-clamp-3">
                    {article.summary}
                  </p>

                  <div>
                    <Link
                      href={`/article/${article.slug}`}
                      className="inline-flex items-center gap-2 text-surau-blue font-bold hover:underline group"
                    >
                      Baca Selengkapnya
                      <svg className="w-4 h-4 transition-transform group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

      </section>
    </div>
  );
}
