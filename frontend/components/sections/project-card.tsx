import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { BadgeCluster } from "@/components/shared/badge-cluster";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ProjectCardProps = {
  title: string;
  summary: string;
  category: string;
  stack: string[];
  metrics: Array<{ label: string; value: string }>;
  href?: string;
  className?: string;
  featured?: boolean;
  imageSrc?: string;
  imageAlt?: string;
};

export function ProjectCard({
  title,
  summary,
  category,
  stack,
  metrics,
  href,
  className,
}: ProjectCardProps) {
  return (
    <Card className={cn("group flex flex-col", className)}>
      <CardHeader>
        <p className="eyebrow mb-2">{category}</p>
        <CardTitle className="flex items-center justify-between gap-3">
          <span>{title}</span>
          {href ? <ArrowUpRight className="h-4 w-4 shrink-0 text-muted" /> : null}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between gap-6">
        <p className="text-sm leading-7 text-muted">{summary}</p>
        <div>
          {metrics.length > 0 ? (
            <div className="mb-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-4">
              {metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{metric.label}</p>
                  <p className="mt-1 text-sm font-semibold text-foreground">{metric.value}</p>
                </div>
              ))}
            </div>
          ) : null}
          <BadgeCluster items={stack} />
        </div>
      </CardContent>
    </Card>
  );
}