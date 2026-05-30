import { CheckCircle2, Layers3, Rocket } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { sectionAnchors } from "@/lib/constants/routes";

const collaborationSignals = [
  {
    title: "Builds are structured for production",
    description:
      "The work emphasizes reusable UI, clear backend boundaries, and integration-ready architecture instead of one-off demo pages.",
    icon: Layers3,
  },
  {
    title: "Delivery is integration-aware",
    description:
      "Payments, auth, commerce systems, automation flows, and external platforms are treated as first-class engineering surfaces.",
    icon: CheckCircle2,
  },
  {
    title: "Good fit for fast-moving teams",
    description:
      "This portfolio is aimed at founders, SaaS teams, and product operators who need one engineer covering frontend quality, backend logic, and technical workflow depth.",
    icon: Rocket,
  },
];

export function TestimonialsSection() {
  return (
    <section id={sectionAnchors.testimonials} className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Collaboration"
        title="How Jasim works"
        description="A simple overview of working style, delivery approach, and team fit." 
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {collaborationSignals.map((signal) => {
          const Icon = signal.icon;

          return (
            <Card key={signal.title} className="h-full border-accent/15 bg-linear-to-br from-surface-contrast/92 via-surface to-background">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/15 bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="mt-5">{signal.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-7 text-muted">{signal.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}