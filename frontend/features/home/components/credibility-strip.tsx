import { MetricCard } from "@/components/shared/metric-card";
import { SectionHeading } from "@/components/shared/section-heading";

type Metric = {
  label: string;
  value: string;
  hint: string;
};

type CredibilityStripProps = {
  metrics: Metric[];
};

export function CredibilityStrip({ metrics }: CredibilityStripProps) {
  return (
    <section className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Overview"
        title="Full-stack development, automation, and Agentic AI."
        description="A quick overview of the main areas Jasim works in."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard
            key={metric.label}
            label={metric.label}
            value={metric.value}
            hint={metric.hint}
          />
        ))}
      </div>
    </section>
  );
}
