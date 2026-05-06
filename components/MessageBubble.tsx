"use client";

import { Sparkles, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { ActiveTask, type ActiveTaskState } from "./ActiveTask";

export interface Message {
  role: "user" | "assistant";
  content: string;
  active?: ActiveTaskState;
}

export function MessageBubble({
  message,
  isStreaming,
}: {
  message: Message;
  isStreaming: boolean;
}) {
  const isUser = message.role === "user";
  return (
    <div
      className={`group flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
          isUser
            ? "bg-indigo-600 text-white"
            : "bg-gradient-to-br from-indigo-500 to-violet-600 text-white"
        }`}
      >
        {isUser ? (
          <User className="h-4 w-4" />
        ) : (
          <Sparkles className="h-4 w-4" />
        )}
      </div>
      <div
        className={`flex max-w-[85%] flex-col ${isUser ? "items-end" : "items-start"} sm:max-w-[75%]`}
      >
        {message.active && <ActiveTask state={message.active} />}
        <div
          className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
            isUser
              ? "bg-indigo-600 text-white"
              : "border bg-card text-card-foreground"
          }`}
        >
          {isUser ? (
            <div className="whitespace-pre-wrap">{message.content}</div>
          ) : message.content ? (
            <div className="prose prose-sm dark:prose-invert max-w-none prose-pre:bg-zinc-900 prose-pre:text-zinc-100 prose-pre:rounded prose-pre:px-3 prose-pre:py-2 prose-pre:overflow-x-auto prose-code:before:content-none prose-code:after:content-none prose-code:rounded prose-code:bg-zinc-200 prose-code:px-1 prose-code:py-0.5 prose-code:text-xs dark:prose-code:bg-zinc-700">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content}
              </ReactMarkdown>
            </div>
          ) : isStreaming ? (
            <div className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground"></span>
              <span
                className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground"
                style={{ animationDelay: "150ms" }}
              ></span>
              <span
                className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground"
                style={{ animationDelay: "300ms" }}
              ></span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
