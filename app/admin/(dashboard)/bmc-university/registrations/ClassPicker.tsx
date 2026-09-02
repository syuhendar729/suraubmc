"use client";

import { useRouter } from "next/navigation";
import type { BmcClass } from "../../../../../lib/bmc/types";

export default function ClassPicker({
  classes,
  selectedId,
}: {
  classes: BmcClass[];
  selectedId: string;
}) {
  const router = useRouter();

  return (
    <select
      value={selectedId}
      onChange={(e) => router.push(`/admin/bmc-university/registrations?classId=${e.target.value}`)}
      className="px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm bg-white font-semibold text-slate-700"
    >
      {classes.map((c) => (
        <option key={c.id} value={c.id}>{c.title}</option>
      ))}
    </select>
  );
}
