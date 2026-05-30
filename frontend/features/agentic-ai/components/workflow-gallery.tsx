import { Compass, Mail, SearchCheck, Wrench } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type WorkflowGalleryProps = {
  onRunPrompt: (prompt: string) => void;
};

const workflows = [
  {
    title: "Roadmap planner",
    description: "Create structured learning or implementation plans for frontend, backend, or product workflows.",
    prompt: "Create a frontend learning roadmap for 3 months",
    icon: Compass,
  },
  {
    title: "Email drafting",
    description: "Generate professional client, hiring, or follow-up emails with a cleaner structure and tone.",
    prompt: "Write a professional follow-up email after a product discovery call",
    icon: Mail,
  },
  {
    title: "Project analysis",
    description: "Analyze a product idea and get stack, risk, and execution guidance.",
    prompt: "Analyze a SaaS idea for a creator commerce dashboard",
    icon: SearchCheck,
  },
  {
    title: "Debug help",
    description: "Get code and debugging guidance with a clear step-by-step problem-solving flow.",
    prompt: "Help me debug a React state update issue",
    icon: Wrench,
  },
];

export function WorkflowGallery({ onRunPrompt }: WorkflowGalleryProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {workflows.map((workflow) => {
        const Icon = workflow.icon;

        return (
          <button key={workflow.title} type="button" className="text-left" onClick={() => onRunPrompt(workflow.prompt)}>
            <Card className="h-full">
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-accent-strong">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="mt-3 text-base">{workflow.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-7 text-muted">{workflow.description}</p>
              </CardContent>
            </Card>
          </button>
        );
      })}
    </div>
  );
}