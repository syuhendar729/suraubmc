import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { getArticleBySlug } from "../../../../lib/articles/queries";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const contentHtml = marked.parse(article.content, { async: false }) as string;

  return (
    <div className="bg-surau-cream min-h-screen">
      <section className="relative w-full h-[35vh] md:h-[45vh] flex items-end overflow-hidden">
        <Image src={article.cover_image} alt={article.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-surau-blue/90 via-surau-blue/40 to-transparent" />
        <div className="relative z-10 max-w-3xl mx-auto w-full px-4 md:px-0 pb-10 text-white">
          <Link href="/article" className="text-surau-new-yellow font-semibold text-sm inline-flex items-center gap-1 mb-4 hover:underline">
            ← Kembali ke Berita & Artikel
          </Link>
          <h1 className="text-2xl md:text-4xl font-extrabold leading-tight mb-3">{article.title}</h1>
          <p className="text-sm text-white/80">
            {formatDate(article.created_at)} &middot; Ditulis oleh {article.author}
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 md:px-0 py-12 md:py-16">
        <p className="text-lg text-gray-600 leading-relaxed italic border-l-4 border-surau-new-yellow pl-4 mb-10">
          {article.summary}
        </p>

        <div
          className="text-gray-700 leading-relaxed [&_p]:mb-4 [&_h1]:text-2xl [&_h1]:md:text-3xl [&_h1]:font-bold [&_h1]:text-slate-900 [&_h1]:mt-8 [&_h1]:mb-4 [&_h2]:text-xl [&_h2]:md:text-2xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:mt-8 [&_h2]:mb-3 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:mt-6 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-4 [&_li]:mb-1 [&_strong]:text-slate-900 [&_strong]:font-semibold [&_em]:italic [&_a]:text-surau-blue [&_a]:underline [&_img]:w-full [&_img]:aspect-video [&_img]:object-cover [&_img]:rounded-2xl [&_img]:shadow-md [&_img]:my-6 [&_blockquote]:border-l-4 [&_blockquote]:border-surau-blue/30 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-gray-500"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </section>
    </div>
  );
}
