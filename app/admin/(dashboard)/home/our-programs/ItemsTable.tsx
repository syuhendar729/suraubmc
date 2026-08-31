"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { OurProgramItem, OurProgramFilter } from "../../../../../lib/home/types";
import { deleteOurProgramItem } from "./actions";

export default function ItemsTable({
  items,
  filters,
}: {
  items: OurProgramItem[];
  filters: OurProgramFilter[];
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const filterTitle = (id: string) => filters.find((f) => f.id === id)?.title ?? id;

  const handleDelete = (id: number, title: string) => {
    if (!confirm(`Hapus program "${title}"?`)) return;
    startTransition(async () => {
      await deleteOurProgramItem(id);
      router.refresh();
    });
  };

  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center gap-4 bg-white border border-gray-100 rounded-xl p-3 shadow-sm"
        >
          <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-100 shrink-0">
            {item.image && <Image src={item.image} alt={item.title} fill className="object-cover" sizes="64px" />}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-slate-900 text-sm truncate">{item.title}</p>
            <p className="text-xs text-gray-400">{filterTitle(item.category)}</p>
          </div>
          <Link
            href={`/admin/home/our-programs/items/${item.id}`}
            className="text-xs font-semibold text-surau-blue hover:underline shrink-0"
          >
            Edit
          </Link>
          <button
            type="button"
            disabled={isPending}
            onClick={() => handleDelete(item.id, item.title)}
            className="text-xs font-semibold text-red-500 hover:text-red-700 shrink-0 disabled:opacity-50"
          >
            Hapus
          </button>
        </div>
      ))}
      {items.length === 0 && (
        <p className="text-sm text-gray-400 text-center py-6">Belum ada program.</p>
      )}
    </div>
  );
}
