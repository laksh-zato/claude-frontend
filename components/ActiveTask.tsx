"use client";

const SKILL_LABELS: Record<string, string> = {
  gl_reconciler: "GL Reconciler",
  statement_auditor: "Statement Auditor",
  month_end_closer: "Month-End Closer",
  earnings_reviewer: "Earnings Reviewer",
  model_builder: "Model Builder",
  valuation_reviewer: "Valuation Reviewer",
};

export interface ActiveTaskState {
  model: string | null;
  skill: string | null;
  skillModel: string | null;
}

export function ActiveTask({ state }: { state: ActiveTaskState }) {
  if (!state.model) return null;
  const skillLabel = state.skill ? SKILL_LABELS[state.skill] ?? state.skill : "Synthesising…";
  const isWeb = state.skillModel?.endsWith(":online") ?? false;
  return (
    <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-zinc-50 px-3 py-1 text-xs text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
      <span className="font-medium">{state.model}</span>
      <span className="text-zinc-400">·</span>
      <span>{skillLabel}{isWeb ? " 🌐" : ""}</span>
    </div>
  );
}
