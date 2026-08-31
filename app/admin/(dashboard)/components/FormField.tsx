"use client";

export function FormField({
  label,
  hint,
  value,
  onChange,
  textarea = false,
  rows = 3,
  placeholder,
  monospace = false,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  textarea?: boolean;
  rows?: number;
  placeholder?: string;
  monospace?: boolean;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-700 block mb-1">{label}</label>
      {hint && <p className="text-xs text-gray-400 mb-1.5">{hint}</p>}
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          placeholder={placeholder}
          className={`w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm ${monospace ? "font-mono text-xs" : ""}`}
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
        />
      )}
    </div>
  );
}

export function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6 flex flex-col gap-4">
      <div>
        <h2 className="font-bold text-slate-900">{title}</h2>
        {description && <p className="text-xs text-gray-400 mt-0.5">{description}</p>}
      </div>
      {children}
    </div>
  );
}

export function SaveBar({
  isPending,
  message,
}: {
  isPending: boolean;
  message: { success: boolean; text: string } | null;
}) {
  return (
    <div className="flex items-center gap-4">
      <button
        type="submit"
        disabled={isPending}
        className="bg-surau-blue hover:bg-blue-800 disabled:opacity-60 text-white font-bold px-6 py-2.5 rounded-xl transition-colors"
      >
        {isPending ? "Menyimpan..." : "Simpan Perubahan"}
      </button>
      {message && (
        <span className={`text-sm font-semibold ${message.success ? "text-green-600" : "text-red-600"}`}>
          {message.text}
        </span>
      )}
    </div>
  );
}
