"use client";

import ProgramIcon, { ICON_NAMES } from "../../../(public)/program/ProgramIcon";

export default function IconPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-9 h-9 shrink-0 rounded-lg bg-surau-blue flex items-center justify-center text-white">
        <ProgramIcon name={value} className="w-5 h-5" />
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm bg-white"
      >
        {ICON_NAMES.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );
}
