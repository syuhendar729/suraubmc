"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { BmcClass } from "../../../../../lib/bmc/types";
import { deleteClass } from "./actions";

export default function ClassesTable({ classes }: { classes: BmcClass[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleDelete = (id: string, title: string) => {
    if (!confirm(`Hapus kelas "${title}"? Data peserta yang sudah daftar tidak ikut terhapus.`)) return;
    startTransition(async () => {
      await deleteClass(id);
      router.refresh();
    });
  };

  return (
    <div className="flex flex-col gap-3">
      {classes.map((kelas) => (
        <div key={kelas.id} className="flex items-center gap-4 bg-white border border-gray-100 rounded-xl p-3 shadow-sm">
          <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-100 shrink-0">
            {kelas.images[0] && <Image src={kelas.images[0]} alt={kelas.title} fill className="object-cover" sizes="64px" />}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-slate-900 text-sm truncate">{kelas.title}</p>
            <p className="text-xs text-gray-400 capitalize">{kelas.category}</p>
          </div>
          <Link href={`/admin/bmc-university/classes/${kelas.id}`} className="text-xs font-semibold text-surau-blue hover:underline shrink-0">
            Edit
          </Link>
          <button
            type="button"
            disabled={isPending}
            onClick={() => handleDelete(kelas.id, kelas.title)}
            className="text-xs font-semibold text-red-500 hover:text-red-700 shrink-0 disabled:opacity-50"
          >
            Hapus
          </button>
        </div>
      ))}
      {classes.length === 0 && <p className="text-sm text-gray-400 text-center py-6">Belum ada kelas.</p>}
    </div>
  );
}
