import { BadgeCluster } from "@/components/shared/badge-cluster";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type TimelineItemProps = {
  period: string;
  title: string;
  company: string;
  summary: string;
  projects?: string[];
  achievements: string[];
  stack?: string[];
};

export function TimelineItem({
  period,
  title,
  company,
  summary,
  projects = [],
  achievements,
  stack = [],
}: TimelineItemProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-[190px_1fr] lg:items-start">
      <div className="pt-1">
        <div className="inline-flex w-full justify-center rounded-2xl border border-border/80 bg-surface px-4 py-3 text-center text-sm font-semibold uppercase tracking-[0.16em] text-muted lg:min-h-14 lg:items-center">
          {period}
        </div>
      </div>
      <Card>
        <CardHeader>
          <p className="text-sm font-medium text-muted">{company}</p>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <p className="text-sm leading-7 text-muted">{summary}</p>
          {projects.length > 0 ? (
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Projects</p>
              <div className="flex flex-wrap gap-2.5">
                {projects.map((project) => (
                  <span
                    key={project}
                    className="inline-flex min-h-10 items-center rounded-full border border-border/80 bg-surface px-4 py-2 text-sm font-medium text-foreground"
                  >
                    {project}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
          <ul className="space-y-3 text-sm leading-7 text-foreground/90">
            {achievements.map((achievement) => (
              <li key={achievement} className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-accent" />
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
          {stack.length > 0 ? <div><BadgeCluster items={stack} /></div> : null}
        </CardContent>
      </Card>
    </div>
  );
}