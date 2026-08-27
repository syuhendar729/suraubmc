"use client";

import type { Pillar, PillarStat } from "../../../../../lib/about/types";
import IconPicker from "../../components/IconPicker";

export default function PillarEditor({
  pillar,
  onChange,
  onRemove,
}: {
  pillar: Pillar;
  onChange: (patch: Partial<Pillar>) => void;
  onRemove: () => void;
}) {
  const updateStat = (index: number, patch: Partial<PillarStat>) => {
    onChange({
      stats: pillar.stats.map((s, i) => (i === index ? { ...s, ...patch } : s)),
    });
  };

  const addStat = () => {
    onChange({ stats: [...pillar.stats, { value: "", label: "" }] });
  };

  const removeStat = (index: number) => {
    onChange({ stats: pillar.stats.filter((_, i) => i !== index) });
  };

  const updateChecklistItem = (index: number, value: string) => {
    onChange({
      checklist: pillar.checklist.map((c, i) => (i === index ? value : c)),
    });
  };

  const addChecklistItem = () => {
    onChange({ checklist: [...pillar.checklist, ""] });
  };

  const removeChecklistItem = (index: number) => {
    onChange({ checklist: pillar.checklist.filter((_, i) => i !== index) });
  };

  return (
    <details className="border border-gray-200 rounded-xl bg-gray-50 group" open>
      <summary className="flex items-center justify-between p-4 cursor-pointer list-none">
        <span className="font-semibold text-slate-800 text-sm">
          {pillar.shortName || "Pilar baru"}
        </span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onRemove();
            }}
            className="text-red-500 hover:text-red-700 text-xs font-semibold"
          >
            Hapus Pilar
          </button>
          <span className="transition group-open:rotate-180">
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
            </svg>
          </span>
        </div>
      </summary>

      <div className="p-4 pt-0 flex flex-col gap-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            value={pillar.shortName}
            onChange={(e) => onChange({ shortName: e.target.value })}
            placeholder="Nama singkat (mis. Baitul Tarbiyah)"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm bg-white"
          />
          <IconPicker value={pillar.iconName} onChange={(v) => onChange({ iconName: v })} />
        </div>
        <input
          value={pillar.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Judul"
          className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm bg-white"
        />
        <textarea
          value={pillar.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="Deskripsi"
          rows={2}
          className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm bg-white"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            value={pillar.instagramLink}
            onChange={(e) => onChange({ instagramLink: e.target.value })}
            placeholder="Link Instagram"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm bg-white"
          />
          <input
            value={pillar.address}
            onChange={(e) => onChange({ address: e.target.value })}
            placeholder="Alamat"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm bg-white"
          />
        </div>

        <div>
          <p className="text-xs font-bold uppercase text-gray-400 mb-2">Statistik</p>
          <div className="flex flex-col gap-2">
            {pillar.stats.map((stat, i) => (
              <div key={i} className="flex gap-2">
                <input
                  value={stat.value}
                  onChange={(e) => updateStat(i, { value: e.target.value })}
                  placeholder="Nilai (mis. 10+)"
                  className="w-32 px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm bg-white"
                />
                <input
                  value={stat.label}
                  onChange={(e) => updateStat(i, { label: e.target.value })}
                  placeholder="Label"
                  className="flex-1 px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm bg-white"
                />
                <button
                  type="button"
                  onClick={() => removeStat(i)}
                  className="text-red-500 hover:text-red-700 text-xs font-semibold px-2"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
          <button type="button" onClick={addStat} className="mt-2 text-xs font-semibold text-surau-blue hover:underline">
            + Tambah statistik
          </button>
        </div>

        <div>
          <p className="text-xs font-bold uppercase text-gray-400 mb-2">Checklist</p>
          <div className="flex flex-col gap-2">
            {pillar.checklist.map((item, i) => (
              <div key={i} className="flex gap-2">
                <input
                  value={item}
                  onChange={(e) => updateChecklistItem(i, e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm bg-white"
                />
                <button
                  type="button"
                  onClick={() => removeChecklistItem(i)}
                  className="text-red-500 hover:text-red-700 text-xs font-semibold px-2"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
          <button type="button" onClick={addChecklistItem} className="mt-2 text-xs font-semibold text-surau-blue hover:underline">
            + Tambah item checklist
          </button>
        </div>
      </div>
    </details>
  );
}
