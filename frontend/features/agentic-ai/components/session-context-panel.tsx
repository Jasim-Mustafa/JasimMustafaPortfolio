import { Database, History, Layers3, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AiSessionState } from "@/features/agentic-ai/types";

type SessionContextPanelProps = {
  session: AiSessionState | null;
  messageCount: number;
};

const contextItems = [
  {
    icon: Layers3,
    label: "Workspace mode",
    getValue: (session: AiSessionState | null) => session?.mode || "chat",
  },
  {
    icon: ShieldCheck,
    label: "Current workflow",
    getValue: (session: AiSessionState | null) => session?.metadata?.currentWorkflow || "portfolio_context",
  },
  {
    icon: History,
    label: "History entries",
    getValue: (_session: AiSessionState | null, messageCount: number) => String(messageCount),
  },
  {
    icon: Database,
    label: "Memory summary",
    getValue: (session: AiSessionState | null) => session?.memoryWindow?.summary || "Session initialized",
  },
];

export function SessionContextPanel({ session, messageCount }: SessionContextPanelProps) {
  return (
    <Card>
      <CardHeader>
        <p className="eyebrow">Session context</p>
        <CardTitle>Workspace state</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="eyebrow mb-2">Session id</p>
          <p className="break-all text-sm text-muted">{session?.sessionId || "Creating session..."}</p>
        </div>
        {contextItems.map((item) => {
          const Icon = item.icon;
          const value = item.getValue(session, messageCount);

          return (
            <div key={item.label} className="rounded-xl border border-border bg-surface p-4">
              <div className="mb-2 flex items-center gap-3">
                <Icon className="h-4 w-4 text-accent-strong" />
                <p className="eyebrow">{item.label}</p>
              </div>
              <p className="text-sm text-foreground">{value}</p>
            </div>
          );
        })}
        <p className="text-xs leading-6 text-muted">Session context updates automatically as the conversation moves.</p>
      </CardContent>
    </Card>
  );
}