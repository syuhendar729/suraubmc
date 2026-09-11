"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { Article } from "../../../../lib/articles/types";
import { deleteArticle } from "./actions";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export default function ArticlesTable({ articles }: { articles: Article[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleDelete = (slug: string, title: string) => {
    if (!confirm(`Hapus artikel "${title}"?`)) return;
    startTransition(async () => {
      await deleteArticle(slug);
      router.refresh();
    });
  };

  return (
    <div className="flex flex-col gap-3">
      {articles.map((article) => (
        <div key={article.id} className="flex items-center gap-4 bg-white border border-gray-100 rounded-xl p-3 shadow-sm">
          <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-100 shrink-0">
            {article.cover_image && (
              <Image src={article.cover_image} alt={article.title} fill className="object-cover" sizes="64px" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-slate-900 text-sm truncate">{article.title}</p>
            <p className="text-xs text-gray-400">{article.author} &middot; {formatDate(article.created_at)}</p>
          </div>
          <Link href={`/admin/article/${article.slug}`} className="text-xs font-semibold text-surau-blue hover:underline shrink-0">
            Edit
          </Link>
          <button
            type="button"
            disabled={isPending}
            onClick={() => handleDelete(article.slug, article.title)}
            className="text-xs font-semibold text-red-500 hover:text-red-700 shrink-0 disabled:opacity-50"
          >
            Hapus
          </button>
        </div>
      ))}
      {articles.length === 0 && <p className="text-sm text-gray-400 text-center py-6">Belum ada artikel.</p>}
    </div>
  );
}
