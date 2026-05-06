"use client";

import { useEffect, useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChatModel, DEFAULT_MODEL, MODELS } from "@/lib/types";

const KEY = "finance-chatbot.model";

export function ModelPicker({
  onChange,
}: {
  onChange?: (m: ChatModel) => void;
}) {
  const [model, setModel] = useState<ChatModel>(DEFAULT_MODEL);

  useEffect(() => {
    const stored =
      (localStorage.getItem(KEY) as ChatModel | null) ?? DEFAULT_MODEL;
    setModel(stored);
    onChange?.(stored);
  }, []);

  function handleChange(next: string) {
    setModel(next as ChatModel);
    localStorage.setItem(KEY, next);
    onChange?.(next as ChatModel);
  }

  return (
    <Select value={model} onValueChange={handleChange}>
      <SelectTrigger className="w-[200px] text-xs">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {MODELS.map((m) => (
          <SelectItem key={m.value} value={m.value} className="text-xs">
            {m.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
