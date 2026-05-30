import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { sectionAnchors } from "@/lib/constants/routes";

const services = [
  {
    title: "Full-stack product development",
    summary: "Design and build product-grade applications across frontend, backend, APIs, data models, and scalable application structure.",
    deliverables: ["Next.js and MERN builds", "API and database architecture", "Reusable UI and modular codebases"],
  },
  {
    title: "Automation and workflow systems",
    summary: "Build browser-driven and operational workflows with maintainable automation layers, task execution logic, and workflow reliability in mind.",
    deliverables: ["Playwright and Selenium automation", "Operational workflow design", "Task runner integration"],
  },
  {
    title: "Agentic AI and integration implementation",
    summary: "Connect products with external platforms and shape Agentic AI capabilities into practical, trustworthy workflow-driven experiences.",
    deliverables: ["Stripe, Stripe Connect, Clerk, TikTok Shop", "MCP-ready AI workflow planning", "Agentic AI UX with visible tools and context"],
  },
];

export function ServicesSection() {
  return (
    <section id={sectionAnchors.services} className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Services"
        title="Services"
        description="Full-stack development, automation systems, integrations, and Agentic AI implementation."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.title} className="h-full">
            <CardHeader>
              <CardTitle>{service.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-7 text-muted">{service.summary}</p>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-foreground/90">
                {service.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex gap-3">
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-accent" />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}