"use client";

import { MessageSquarePlus, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

export function Sidebar({ onNewChat }: { onNewChat: () => void }) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r bg-muted/40 lg:flex">
      <div className="flex h-14 items-center gap-2 border-b px-4">
        <Sparkles className="h-5 w-5 text-indigo-500" />
        <span className="font-semibold">Finance Skills</span>
      </div>
      <div className="p-3">
        <Button onClick={onNewChat} variant="default" className="w-full justify-start gap-2">
          <MessageSquarePlus className="h-4 w-4" /> New chat
        </Button>
      </div>
      <Separator />
      <ScrollArea className="flex-1">
        <div className="p-3 text-xs text-muted-foreground">
          Conversation history will appear here in a future update.
        </div>
      </ScrollArea>
      <div className="border-t p-3 text-xs text-muted-foreground">
        Powered by Claude via OpenRouter
      </div>
    </aside>
  );
}
