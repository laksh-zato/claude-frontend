"use client";

import {
  BarChart3,
  Calculator,
  ClipboardCheck,
  FileSearch,
  ScrollText,
  TrendingUp,
} from "lucide-react";

import { Card } from "@/components/ui/card";

const PROMPTS = [
  {
    icon: Calculator,
    title: "Reconcile a trial balance",
    body: "I have a TB with Cash $1000, AR $500, Revenue $1500. What's off?",
    family: "accounting" as const,
  },
  {
    icon: FileSearch,
    title: "Audit a P&L",
    body: "Audit this P&L for red flags: Revenue $10M, COGS $4M, Opex $3M, Net Income $5M.",
    family: "accounting" as const,
  },
  {
    icon: ClipboardCheck,
    title: "Month-end close checklist",
    body: "Walk me through a month-end close checklist for a small SaaS company.",
    family: "accounting" as const,
  },
  {
    icon: TrendingUp,
    title: "Recent earnings highlights",
    body: "What were Apple's most recent quarterly earnings highlights?",
    family: "ib" as const,
  },
  {
    icon: BarChart3,
    title: "3-statement model outline",
    body: "Build a simple 3-statement model outline for a SaaS company at $50M ARR growing 40% YoY.",
    family: "ib" as const,
  },
  {
    icon: ScrollText,
    title: "Valuation sanity check",
    body: "What's a reasonable EV/EBITDA multiple for a mid-cap data-center REIT today?",
    family: "ib" as const,
  },
];

const FAMILY_STYLES = {
  accounting:
    "border-blue-200 hover:border-blue-300 dark:border-blue-900 dark:hover:border-blue-800",
  ib: "border-violet-200 hover:border-violet-300 dark:border-violet-900 dark:hover:border-violet-800",
};

const FAMILY_ICON_BG = {
  accounting:
    "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  ib: "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
};

export function EmptyState({
  onPromptClick,
}: {
  onPromptClick: (text: string) => void;
}) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-12 text-center">
      <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg">
        <BarChart3 className="h-6 w-6" />
      </div>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
        Finance Skills Chatbot
      </h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Six specialised finance sub-agents — reconciliation, audit, month-end,
        earnings, modeling, valuation. Attach files or pick a prompt below.
      </p>
      <div className="mt-8 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
        {PROMPTS.map((p, i) => {
          const Icon = p.icon;
          return (
            <Card
              key={i}
              role="button"
              tabIndex={0}
              onClick={() => onPromptClick(p.body)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") onPromptClick(p.body);
              }}
              className={`cursor-pointer p-4 text-left transition-all hover:shadow-md ${FAMILY_STYLES[p.family]}`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${FAMILY_ICON_BG[p.family]}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium">{p.title}</div>
                  <div className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                    {p.body}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
