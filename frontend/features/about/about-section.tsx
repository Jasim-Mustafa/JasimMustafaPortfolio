import { BadgeCluster } from "@/components/shared/badge-cluster";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { sectionAnchors } from "@/lib/constants/routes";

const positioningPillars = [
  "Agentic AI product development",
  "Full-stack system delivery",
  "Automation, MCP workflows, and integrations",
];

const perspectiveCards = [
  {
    title: "Agentic AI built on real full-stack foundations",
    description:
      "I do not treat AI as a layer disconnected from engineering. I build interfaces, APIs, orchestration logic, and service boundaries together so AI features stay practical and maintainable.",
  },
  {
    title: "Automation that supports real workflow execution",
    description:
      "Playwright, Selenium, workflow runners, and operational logic are used to automate business tasks and support real workflow-heavy product behavior.",
  },
  {
    title: "Current positioning is Agentic AI developer",
    description:
      "The portfolio now clearly presents Jasim as an Agentic AI developer with full-stack capability, not as someone where AI is only an upcoming direction.",
  },
];

export function AboutSection() {
  return (
    <section id={sectionAnchors.about} className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="About"
        title="Jasim Mustafa is an Agentic AI developer with strong full-stack, automation, and integration-oriented engineering experience."
        description="He works across full-stack products, automation systems, integrations, and workflow-driven AI experiences."
      />
      <div className="mt-6">
        <BadgeCluster items={positioningPillars} accent />
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {perspectiveCards.map((card) => (
          <Card key={card.title} className="h-full">
            <CardContent className="pt-6">
              <h3 className="text-base font-semibold text-foreground">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{card.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}