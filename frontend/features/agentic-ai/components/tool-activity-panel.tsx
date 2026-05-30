import { CheckCircle2, LoaderCircle, Wrench } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ToolBadge } from "@/components/ai/tool-badge";
import type { AiAvailableTool, AiToolCall } from "@/features/agentic-ai/types";

type ToolActivityPanelProps = {
  toolCalls: AiToolCall[];
  availableTools: AiAvailableTool[];
};

export function ToolActivityPanel({ toolCalls, availableTools }: ToolActivityPanelProps) {
  return (
    <Card>
      <CardHeader>
        <p className="eyebrow">Tool activity</p>
        <CardTitle>Active actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {toolCalls.length === 0 ? (
            <div className="rounded-xl border border-border bg-surface p-4 text-sm text-muted">
              No actions yet. Send a prompt to trigger a response.
            </div>
          ) : (
            toolCalls.map((toolCall, index) => (
              <div key={`${toolCall.toolName}-${toolCall.inputSummary}`} className="rounded-xl border border-border bg-surface p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Wrench className="h-4 w-4 text-accent-strong" />
                    <p className="eyebrow">Step {index + 1} · {toolCall.toolName.replace(/_/g, " ")}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-accent-strong">
                    {toolCall.status === "running" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                    {toolCall.status}
                  </div>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">{toolCall.outputSummary}</p>
              </div>
            ))
          )}
        </div>

        <div>
          <p className="eyebrow mb-3">Available actions</p>
          <div className="flex flex-wrap gap-2">
            {availableTools.map((tool) => (
              <ToolBadge key={tool.name} label={tool.label} active={toolCalls.some((toolCall) => toolCall.toolName === tool.name)} />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}