"use client";

import { useEffect, useRef, useState } from "react";

import { ChatInput } from "./ChatInput";
import { EmptyState } from "./EmptyState";
import { MessageBubble, type Message } from "./MessageBubble";
import { ModelPicker } from "./ModelPicker";
import { Sidebar } from "./Sidebar";
import { ThemeToggle } from "./ThemeToggle";
import { getOrCreateThreadId, resetThreadId } from "@/lib/thread";
import { streamChat } from "@/lib/transport";
import { ChatModel, DEFAULT_MODEL, FileRef } from "@/lib/types";

export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [model, setModel] = useState<ChatModel>(DEFAULT_MODEL);
  const [attachments, setAttachments] = useState<FileRef[]>([]);
  const [streaming, setStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  async function handleSend() {
    const text = input.trim();
    if (!text && attachments.length === 0) return;
    const userMsg: Message = { role: "user", content: text };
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
        text,
        threadId,
        model,
        fileIds: attachments.map((a) => a.fileId),
      })) {
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (!last || last.role !== "assistant") return prev;
          const updated: Message = { ...last };
          switch (evt.type) {
            case "model":
              updated.active = { ...updated.active!, model: evt.model };
              break;
            case "tool_start":
              updated.active = {
                ...updated.active!,
                skill: evt.tool,
                skillModel: evt.model,
              };
              break;
            case "tool_end":
              updated.active = {
                ...updated.active!,
                skill: null,
                skillModel: null,
              };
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
    <div className="flex h-[100dvh] bg-background text-foreground">
      <Sidebar onNewChat={handleNewChat} />
      <main className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-14 items-center justify-between border-b px-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium lg:hidden">
              Finance Skills
            </span>
          </div>
          <div className="flex items-center gap-2">
            <ModelPicker onChange={setModel} />
            <ThemeToggle />
          </div>
        </header>

        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <EmptyState onPromptClick={(text) => setInput(text)} />
          ) : (
            <div className="mx-auto max-w-3xl space-y-6 px-4 py-6">
              {messages.map((m, i) => (
                <MessageBubble
                  key={i}
                  message={m}
                  isStreaming={streaming && i === messages.length - 1}
                />
              ))}
            </div>
          )}
        </div>

        <div className="border-t bg-background/80 px-4 py-3 backdrop-blur sm:px-6 sm:py-4">
          <div className="mx-auto max-w-3xl">
            <ChatInput
              attachments={attachments}
              onAttachmentsChange={setAttachments}
              value={input}
              onChange={setInput}
              onSend={handleSend}
              disabled={streaming}
            />
            <p className="mt-2 text-center text-[11px] text-muted-foreground">
              Files cleared after 1hr · Press Enter to send · Shift+Enter for
              newline
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
