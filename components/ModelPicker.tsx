"use client";

import { useEffect, useState } from "react";
import { ChatModel, DEFAULT_MODEL, MODELS } from "@/lib/types";

const KEY = "finance-chatbot.model";

export function ModelPicker({ onChange }: { onChange?: (m: ChatModel) => void }) {
  const [model, setModel] = useState<ChatModel>(DEFAULT_MODEL);

  useEffect(() => {
    const stored = (localStorage.getItem(KEY) as ChatModel | null) ?? DEFAULT_MODEL;
    setModel(stored);
    onChange?.(stored);
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value as ChatModel;
    setModel(next);
    localStorage.setItem(KEY, next);
    onChange?.(next);
  }

  return (
    <select
      value={model}
      onChange={handleChange}
      className="rounded border border-zinc-300 bg-white px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-900"
    >
      {MODELS.map((m) => (
        <option key={m.value} value={m.value}>
          {m.label}
        </option>
      ))}
    </select>
  );
}
