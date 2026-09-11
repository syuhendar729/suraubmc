"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { commands, type ICommand, type TextAreaTextApi, type TextState } from "@uiw/react-md-editor";
import "@uiw/react-md-editor/markdown-editor.css";
import { createClient } from "../../../../lib/supabase/client";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

export default function MarkdownEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const apiRef = useRef<TextAreaTextApi | null>(null);
  const [uploading, setUploading] = useState(false);

  const uploadImageCommand: ICommand = {
    name: "upload-image",
    keyCommand: "upload-image",
    buttonProps: { "aria-label": "Unggah gambar", title: "Unggah gambar ke konten" },
    icon: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3 16.5V6a1.5 1.5 0 011.5-1.5h15A1.5 1.5 0 0121 6v12a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 18v-1.5z" />
      </svg>
    ),
    execute: (_state: TextState, api: TextAreaTextApi) => {
      apiRef.current = api;
      fileInputRef.current?.click();
    },
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploading(true);
    const supabase = createClient();
    const ext = file.name.split(".").pop() || "jpg";
    const path = `article-content/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    const { error } = await supabase.storage.from("uploads").upload(path, file);
    setUploading(false);

    if (error) {
      alert(`Gagal mengunggah gambar: ${error.message}`);
      return;
    }

    const { data } = supabase.storage.from("uploads").getPublicUrl(path);
    apiRef.current?.replaceSelection(`![gambar](${data.publicUrl})`);
  };

  return (
    <div data-color-mode="light">
      <MDEditor
        value={value}
        onChange={(v) => onChange(v || "")}
        height={420}
        preview="live"
        commands={[...commands.getCommands(), commands.divider, uploadImageCommand]}
      />
      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
      {uploading && <p className="text-xs text-gray-400 mt-1">Mengunggah gambar...</p>}
    </div>
  );
}
