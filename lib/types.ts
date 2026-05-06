export type ChatModel =
  | "anthropic/claude-opus-4.7"
  | "anthropic/claude-sonnet-4.6"
  | "anthropic/claude-opus-4.6"
  | "anthropic/claude-sonnet-4.5";

export const MODELS: { value: ChatModel; label: string }[] = [
  { value: "anthropic/claude-opus-4.7", label: "Claude Opus 4.7" },
  { value: "anthropic/claude-sonnet-4.6", label: "Claude Sonnet 4.6 (default)" },
  { value: "anthropic/claude-opus-4.6", label: "Claude Opus 4.6" },
  { value: "anthropic/claude-sonnet-4.5", label: "Claude Sonnet 4.5" },
];

export const DEFAULT_MODEL: ChatModel = "anthropic/claude-sonnet-4.6";

export interface FileRef {
  fileId: string;
  filename: string;
  mime: string;
}

export type SSEEvent =
  | { type: "model"; model: string }
  | { type: "tool_start"; tool: string; model: string }
  | { type: "tool_end"; tool: string }
  | { type: "text_delta"; delta: string }
  | { type: "done" }
  | { type: "error"; message: string };
