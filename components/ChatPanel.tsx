"use client";

import { useState } from "react";
import { ModelPicker } from "./ModelPicker";
import { FileAttachButton } from "./FileAttachButton";
import { ActiveTask, ActiveTaskState } from "./ActiveTask";
import { streamChat } from "@/lib/transport";
import { getOrCreateThreadId, resetThreadId } from "@/lib/thread";
import { ChatModel, DEFAULT_MODEL, FileRef } from "@/lib/types";

interface Message {
  role: "user" | "assistant";
  content: string;
  active?: ActiveTaskState; // only on streaming assistant messages
}

export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [model, setModel] = useState<ChatModel>(DEFAULT_MODEL);
  const [attachments, setAttachments] = useState<FileRef[]>([]);
  const [streaming, setStreaming] = useState(false);

  async function handleSend() {
    if (!input.trim() && attachments.length === 0) return;
    const userMsg: Message = { role: "user", content: input };
    const assistantMsg: Message = {
      role: "assistant",
      content: "",
      active: { model, skill: null, skillModel: null },
    };
    setMessages((m) => [...m, userMsg, assistantMsg]);
    setInput("");
    setStreaming(true);

    const threadId = getOrCreateThreadId();
    try {
      for await (const evt of streamChat({
        text: input,
        threadId,
        model,
        fileIds: attachments.map((a) => a.fileId),
      })) {
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (!last || last.role !== "assistant") return prev;
          const updated = { ...last };
          switch (evt.type) {
            case "model":
              updated.active = { ...(updated.active!), model: evt.model };
              break;
            case "tool_start":
              updated.active = { ...(updated.active!), skill: evt.tool, skillModel: evt.model };
              break;
            case "tool_end":
              updated.active = { ...(updated.active!), skill: null, skillModel: null };
              break;
            case "text_delta":
              updated.content += evt.delta;
              break;
            case "error":
              updated.content += `\n\n_Error: ${evt.message}_`;
              break;
            case "done":
              updated.active = undefined;
              break;
          }
          return [...prev.slice(0, -1), updated];
        });
      }
    } finally {
      setStreaming(false);
    }
  }

  function handleNewChat() {
    resetThreadId();
    setMessages([]);
    setAttachments([]);
  }

  return (
    <div className="mx-auto flex h-screen max-w-3xl flex-col p-4">
      <header className="mb-4 flex items-center justify-between">
        <h1 className="text-lg font-semibold">Finance Skills Chatbot</h1>
        <div className="flex items-center gap-2">
          <ModelPicker onChange={setModel} />
          <button
            onClick={handleNewChat}
            className="rounded border border-zinc-300 px-2 py-1 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            New chat
          </button>
        </div>
      </header>

      <div className="flex-1 space-y-4 overflow-y-auto">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "text-right" : ""}>
            {m.active && <ActiveTask state={m.active} />}
            <div
              className={`inline-block max-w-[85%] whitespace-pre-wrap rounded-lg px-3 py-2 text-sm ${
                m.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
              }`}
            >
              {m.content || (streaming && i === messages.length - 1 ? "…" : "")}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 space-y-2">
        <FileAttachButton attachments={attachments} onChange={setAttachments} />
        <div className="flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask about a financial statement, valuation, earnings…"
            rows={2}
            disabled={streaming}
            className="flex-1 resize-none rounded border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
          <button
            onClick={handleSend}
            disabled={streaming || (!input.trim() && attachments.length === 0)}
            className="rounded bg-blue-600 px-4 py-2 text-sm text-white disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
