"use client";

import { useRef, useState } from "react";
import { uploadFile, deleteFile } from "@/lib/transport";
import type { FileRef } from "@/lib/types";

interface Props {
  attachments: FileRef[];
  onChange: (next: FileRef[]) => void;
}

export function FileAttachButton({ attachments, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handlePick(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setUploading(true);
    setError(null);
    try {
      const next = [...attachments];
      for (const f of files) {
        const ref = await uploadFile(f);
        next.push(ref);
      }
      onChange(next);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  async function remove(fileId: string) {
    await deleteFile(fileId);
    onChange(attachments.filter((a) => a.fileId !== fileId));
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="rounded border border-zinc-300 px-2 py-1 text-sm hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
      >
        {uploading ? "Uploading…" : "📎 Attach"}
      </button>

      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".pdf,.csv,.xlsx,.png,.jpg,.jpeg"
        onChange={handlePick}
        className="hidden"
      />

      {attachments.map((a) => (
        <span
          key={a.fileId}
          className="inline-flex items-center gap-1 rounded bg-zinc-200 px-2 py-1 text-xs dark:bg-zinc-700"
        >
          {a.filename}
          <button
            type="button"
            onClick={() => remove(a.fileId)}
            className="ml-1 text-zinc-500 hover:text-red-600"
            aria-label={`Remove ${a.filename}`}
          >
            ×
          </button>
        </span>
      ))}

      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}
