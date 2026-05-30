import Link from "next/link";
import { ConsolePanel } from "@/components/ai/console-panel";
import { ToolBadge } from "@/components/ai/tool-badge";
import { WorkflowStepCard } from "@/components/ai/workflow-step-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { appRoutes } from "@/lib/constants/routes";

type AiPreviewProps = {
  eyebrow: string;
  title: string;
  description: string;
  toolBadges: string[];
  steps: Array<{
    step: string;
    title: string;
    description: string;
    status: "queued" | "running" | "completed" | "failed";
  }>;
};

export function AiPreview({
  eyebrow,
  title,
  description,
  toolBadges,
  steps,
}: AiPreviewProps) {
  return (
    <section className="py-16 sm:py-20">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
        actions={
          <Button asChild className="rounded-full">
            <Link href={appRoutes.ai}>Explore the AI surface</Link>
          </Button>
        }
      />
      <div className="mt-10 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <ConsolePanel
          eyebrow="Workflow teaser"
          title="Chat, actions, and workflow states"
          description="A quick preview of the dedicated AI page without over-explaining the internals."
        >
          <div className="flex flex-wrap gap-2">
            {toolBadges.map((tool) => (
              <ToolBadge key={tool} label={tool} active={tool === toolBadges[0]} />
            ))}
          </div>
          <Separator className="my-6" />
          <div className="rounded-3xl border border-accent/15 bg-surface-strong/84 p-5">
            <p className="text-sm leading-7 text-muted">
              Visitors can ask for roadmaps, analysis, summaries, email drafts, and debugging help from one focused interface.
            </p>
          </div>
        </ConsolePanel>
        <div className="grid gap-4">
          {steps.map((step) => (
            <WorkflowStepCard key={step.step} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
}
