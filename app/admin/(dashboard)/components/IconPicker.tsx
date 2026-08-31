"use client";

import { useEffect, useRef, useState } from "react";
import ProgramIcon, { ICON_NAMES } from "../../../(public)/program/ProgramIcon";

export default function IconPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const filtered = ICON_NAMES.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue bg-white text-left"
      >
        <span className="w-8 h-8 shrink-0 rounded-lg bg-surau-blue flex items-center justify-center text-white">
          <ProgramIcon name={value} className="w-4 h-4" />
        </span>
        <span className="flex-1 text-sm text-slate-700">{value}</span>
        <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari ikon, mis. mos..."
            className="w-full px-3 py-2 text-sm border-b border-gray-100 focus:outline-none"
          />
          <div className="max-h-48 overflow-y-auto">
            {filtered.length === 0 && (
              <p className="px-3 py-3 text-xs text-gray-400">Ikon tidak ditemukan.</p>
            )}
            {filtered.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => {
                  onChange(name);
                  setOpen(false);
                  setQuery("");
                }}
                className={`w-full flex items-center gap-2 px-3 py-2 text-sm text-left hover:bg-surau-blue/5 ${
                  name === value ? "bg-surau-blue/10 font-semibold text-surau-blue" : "text-slate-700"
                }`}
              >
                <span className="w-7 h-7 shrink-0 rounded-md bg-surau-blue flex items-center justify-center text-white">
                  <ProgramIcon name={name} className="w-4 h-4" />
                </span>
                {name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
