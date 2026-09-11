import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticleBySlug } from "../../../../../lib/articles/queries";
import ArticleForm from "./ArticleForm";

export default async function ArticleDetailAdminPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const isNew = slug === "new";

  const now = new Date().toISOString();
  const article = isNew
    ? {
        id: 0,
        slug: "",
        title: "",
        summary: "",
        author: "",
        cover_image: "/history.jpg",
        content: "",
        created_at: now,
        updated_at: now,
      }
    : await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/admin/article"
        className="text-surau-blue font-semibold text-sm inline-flex items-center gap-1 mb-6 hover:underline"
      >
        ← Kembali ke Artikel
      </Link>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">
        {isNew ? "Tulis Artikel Baru" : "Edit Artikel"}
      </h1>
      <p className="text-gray-500 text-sm mb-6">
        {isNew ? "Buat artikel baru untuk halaman Berita & Artikel." : "Ubah isi artikel ini."}
      </p>
      <ArticleForm initial={article} isNew={isNew} />
    </div>
  );
}
