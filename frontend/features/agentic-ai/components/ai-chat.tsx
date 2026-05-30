"use client";

import { LoaderCircle, SendHorizonal, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MarkdownMessage } from "@/features/agentic-ai/components/markdown-message";
import type { AiMessage } from "@/features/agentic-ai/types";

type AiChatProps = {
  messages: AiMessage[];
  input: string;
  isBusy: boolean;
  onInputChange: (value: string) => void;
  onSubmit: () => void;
  onSuggestionSelect: (prompt: string) => void;
};

const suggestedPrompts = [
  "Create a frontend learning roadmap for 3 months",
  "Write a professional client follow-up email",
  "Analyze my SaaS idea for a creator dashboard",
  "Help me debug a React state issue",
];

export function AiChat({
  messages,
  input,
  isBusy,
  onInputChange,
  onSubmit,
  onSuggestionSelect,
}: AiChatProps) {
  return (
    <Card className="h-full overflow-hidden">
      <CardHeader className="border-b border-border">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow">AI Workspace</p>
            <CardTitle className="mt-2 text-xl">Ask, plan, draft, and debug</CardTitle>
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid gap-6 p-0">
        <div className="max-h-[620px] space-y-3 overflow-y-auto px-6 pt-6">
          {messages.length === 0 ? (
            <div className="rounded-xl border border-border bg-surface p-5">
              <div className="flex items-center gap-3">
                <Sparkles className="h-4 w-4 text-accent-strong" />
                <p className="eyebrow">What you can ask</p>
              </div>
              <p className="mt-3 text-sm leading-7 text-muted">
                Ask for roadmaps, project analysis, summaries, debugging help, or professional email drafts.
              </p>
            </div>
          ) : null}

          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "rounded-xl border p-4",
                message.role === "user"
                  ? "ml-auto max-w-[85%] border-accent/20 bg-accent/5"
                  : "max-w-[92%] border-border bg-surface",
              )}
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <p className="eyebrow">
                  {message.role === "user" ? "Prompt" : "Response"}
                </p>
                {message.latencyMs ? (
                  <p className="text-[11px] text-muted">{message.latencyMs} ms</p>
                ) : null}
              </div>
              {message.role === "assistant" ? (
                <MarkdownMessage content={message.content || "Thinking..."} />
              ) : (
                <p className="text-sm leading-7 text-foreground">{message.content}</p>
              )}
            </div>
          ))}

          {isBusy ? (
            <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-muted">
              <LoaderCircle className="h-4 w-4 animate-spin text-accent-strong" />
              Preparing reply...
            </div>
          ) : null}
        </div>

        <div className="border-t border-border px-6 py-5">
          <div className="mb-4 flex flex-wrap gap-2">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent/30 hover:text-accent-strong"
                onClick={() => onSuggestionSelect(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>
          <div className="grid gap-3 lg:grid-cols-[1fr_auto]">
            <textarea
              value={input}
              onChange={(event) => onInputChange(event.target.value)}
              onKeyDown={(event) => {
                if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
                  event.preventDefault();
                  onSubmit();
                }
              }}
              className="min-h-24 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-accent"
              placeholder="Ask for a roadmap, summary, email draft, project analysis, or debugging help..."
            />
            <Button
              type="button"
              className="rounded-xl px-6"
              onClick={onSubmit}
              disabled={isBusy || input.trim().length < 2}
            >
              Send
              <SendHorizonal className="h-4 w-4" />
            </Button>
          </div>
          <p className="mt-2 text-xs text-muted">Press Ctrl/Cmd + Enter to send.</p>
        </div>
      </CardContent>
    </Card>
  );
}