import { BadgeCluster } from "@/components/shared/badge-cluster";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { sectionAnchors } from "@/lib/constants/routes";

const skillGroups = [
  {
    title: "Frontend engineering",
    description: "Product-facing interfaces built with scalable component systems, large-screen dashboard thinking, and performance-aware implementation.",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Design Systems"],
  },
  {
    title: "Backend and integrations",
    description: "API and service layers designed for clean ownership, validation, operational reliability, and third-party platform connectivity.",
    items: ["Node.js", "Express", "MongoDB", "Mongoose", "Stripe", "Stripe Connect", "Clerk", "TikTok Shop"],
  },
  {
    title: "Automation and Agentic AI workflows",
    description: "Operational tooling shaped around browser automation, task reliability, MCP-aware systems, workflow orchestration, and practical Agentic AI development.",
    items: ["Playwright", "Selenium", "Agentic AI", "MCP servers", "Workflow orchestration", "Basic DevOps"],
  },
];

export function SkillsSection() {
  return (
    <section id={sectionAnchors.skills} className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Skills"
        title="Skills"
        description="Technologies used across full-stack development, automation, integrations, and Agentic AI workflows."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <Card key={group.title} className="h-full">
            <CardHeader>
              <CardTitle>{group.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-7 text-muted">{group.description}</p>
              <div className="mt-6">
                <BadgeCluster items={group.items} accent />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}