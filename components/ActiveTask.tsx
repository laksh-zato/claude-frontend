"use client";

import { Globe, Loader2 } from "lucide-react";

const SKILL_LABELS: Record<string, string> = {
  gl_reconciler: "GL Reconciler",
  statement_auditor: "Statement Auditor",
  month_end_closer: "Month-End Closer",
  earnings_reviewer: "Earnings Reviewer",
  model_builder: "Model Builder",
  valuation_reviewer: "Valuation Reviewer",
};

const SKILL_FAMILY: Record<string, "accounting" | "ib"> = {
  gl_reconciler: "accounting",
  statement_auditor: "accounting",
  month_end_closer: "accounting",
  earnings_reviewer: "ib",
  model_builder: "ib",
  valuation_reviewer: "ib",
};

const FAMILY_PILL = {
  accounting:
    "border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-200",
  ib: "border-violet-300 bg-violet-50 text-violet-800 dark:border-violet-800 dark:bg-violet-950 dark:text-violet-200",
  neutral:
    "border-zinc-300 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300",
};

export interface ActiveTaskState {
  model: string | null;
  skill: string | null;
  skillModel: string | null;
}

export function ActiveTask({ state }: { state: ActiveTaskState }) {
  if (!state.model) return null;
  const skillLabel = state.skill
    ? (SKILL_LABELS[state.skill] ?? state.skill)
    : "Synthesising";
  const family = state.skill
    ? (SKILL_FAMILY[state.skill] ?? "neutral")
    : "neutral";
  const isWeb = state.skillModel?.endsWith(":online") ?? false;

  return (
    <div
      className={`mb-2 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs ${FAMILY_PILL[family]}`}
    >
      <Loader2 className="h-3 w-3 animate-spin" />
      <span>{skillLabel}</span>
      {isWeb && <Globe className="h-3 w-3" />}
      <span className="text-[10px] opacity-70">
        · {state.model.replace("anthropic/", "")}
      </span>
    </div>
  );
}
