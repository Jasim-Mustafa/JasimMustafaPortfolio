import { Wrench } from "lucide-react";
import { cn } from "@/lib/utils/cn";

type ToolBadgeProps = {
  label: string;
  active?: boolean;
};

export function ToolBadge({ label, active = false }: ToolBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em]",
        active
          ? "border-accent/30 bg-accent/10 text-accent"
          : "border-border bg-surface text-muted",
      )}
    >
      <Wrench className="h-3.5 w-3.5" />
      {label}
    </div>
  );
}