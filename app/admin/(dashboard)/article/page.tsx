import Link from "next/link";
import { getArticles } from "../../../../lib/articles/queries";
import ArticlesTable from "./ArticlesTable";

export default async function ArticlesAdminPage() {
  const articles = await getArticles();

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-extrabold text-slate-900">Artikel</h1>
        <Link
          href="/admin/article/new"
          className="text-sm font-semibold text-white bg-surau-blue hover:bg-blue-800 px-4 py-2 rounded-xl transition-colors"
        >
          + Tulis Artikel
        </Link>
      </div>
      <p className="text-gray-500 text-sm mb-6">
        Kelola berita dan artikel yang tayang di halaman /article ({articles.length} artikel).
      </p>
      <div className="max-w-5xl">
        <ArticlesTable articles={articles} />
      </div>
    </div>
  );
}
