import type { SSEEvent } from "./types";

export async function* streamChat(opts: {
  text: string;
  threadId: string;
  model: string;
  fileIds: string[];
  signal?: AbortSignal;
}): AsyncGenerator<SSEEvent> {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: opts.text,
      thread_id: opts.threadId,
      model: opts.model,
      file_ids: opts.fileIds,
    }),
    signal: opts.signal,
  });
  if (!res.body) throw new Error("No response body");

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const parts = buffer.split("\n\n");
    buffer = parts.pop() ?? "";
    for (const part of parts) {
      const dataLine = part.split("\n").find((l) => l.startsWith("data: "));
      if (!dataLine) continue;
      try {
        yield JSON.parse(dataLine.slice("data: ".length)) as SSEEvent;
      } catch {
        // ignore malformed
      }
    }
  }
}

export async function uploadFile(file: File): Promise<{ fileId: string; filename: string; mime: string }> {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch("/api/files", { method: "POST", body: form });
  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(body.error || "Upload failed");
  }
  const json = await res.json();
  return { fileId: json.file_id, filename: json.filename, mime: json.mime };
}

export async function deleteFile(fileId: string): Promise<void> {
  await fetch(`/api/files/${fileId}`, { method: "DELETE" });
}
