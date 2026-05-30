import { CheckCircle2, CircleDashed, LoaderCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Card, CardContent } from "@/components/ui/card";

type WorkflowStepStatus = "queued" | "running" | "completed" | "failed";

type WorkflowStepCardProps = {
  step: string;
  title: string;
  description: string;
  status: WorkflowStepStatus;
};

const statusConfig = {
  queued: {
    icon: CircleDashed,
    className: "text-muted",
    label: "Queued",
  },
  running: {
    icon: LoaderCircle,
    className: "text-accent",
    label: "Running",
  },
  completed: {
    icon: CheckCircle2,
    className: "text-accent",
    label: "Completed",
  },
  failed: {
    icon: XCircle,
    className: "text-red-500",
    label: "Failed",
  },
};

export function WorkflowStepCard({
  step,
  title,
  description,
  status,
}: WorkflowStepCardProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Card className="h-full">
      <CardContent className="pt-7">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{step}</p>
          <div className={cn("flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]", config.className)}>
            <Icon className={cn("h-4 w-4", status === "running" ? "animate-spin" : undefined)} />
            {config.label}
          </div>
        </div>
        <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
      </CardContent>
    </Card>
  );
}