"use client";

import { Loader2, Paperclip, Send, X } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { deleteFile, uploadFile } from "@/lib/transport";
import type { FileRef } from "@/lib/types";

interface Props {
  attachments: FileRef[];
  onAttachmentsChange: (next: FileRef[]) => void;
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  disabled: boolean;
}

export function ChatInput({
  attachments,
  onAttachmentsChange,
  value,
  onChange,
  onSend,
  disabled,
}: Props) {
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
      onAttachmentsChange(next);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  async function remove(fileId: string) {
    await deleteFile(fileId);
    onAttachmentsChange(attachments.filter((a) => a.fileId !== fileId));
  }

  const canSend =
    !disabled && (value.trim().length > 0 || attachments.length > 0);

  return (
    <div className="rounded-2xl border bg-card p-2 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500/30">
      {attachments.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-1.5 px-1 pt-1">
          {attachments.map((a) => (
            <span
              key={a.fileId}
              className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs"
            >
              <Paperclip className="h-3 w-3 text-muted-foreground" />
              <span className="max-w-[180px] truncate">{a.filename}</span>
              <button
                type="button"
                onClick={() => remove(a.fileId)}
                aria-label={`Remove ${a.filename}`}
                className="rounded text-muted-foreground hover:bg-zinc-200 hover:text-foreground dark:hover:bg-zinc-700"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}
      <div className="flex items-end gap-2">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          aria-label="Attach file"
          className="shrink-0"
        >
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Paperclip className="h-4 w-4" />
          )}
        </Button>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.csv,.xlsx,.png,.jpg,.jpeg"
          onChange={handlePick}
          className="hidden"
        />
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (canSend) onSend();
            }
          }}
          placeholder="Ask about a financial statement, valuation, earnings…"
          rows={1}
          disabled={disabled}
          className="min-h-[2.25rem] flex-1 resize-none border-0 bg-transparent px-2 py-1.5 text-sm shadow-none focus-visible:ring-0"
        />
        <Button
          type="button"
          size="icon"
          onClick={onSend}
          disabled={!canSend}
          aria-label="Send"
          className="shrink-0"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
      {error && <p className="mt-1 px-2 text-xs text-red-600">{error}</p>}
    </div>
  );
}
