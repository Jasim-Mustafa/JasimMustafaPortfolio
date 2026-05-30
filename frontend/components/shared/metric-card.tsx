import { Card, CardContent } from "@/components/ui/card";

type MetricCardProps = {
  label: string;
  value: string;
  hint?: string;
};

export function MetricCard({ label, value, hint }: MetricCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="pt-6">
        <p className="eyebrow mb-3">{label}</p>
        <p className="display-copy text-3xl leading-none text-foreground sm:text-4xl">
          {value}
        </p>
        {hint ? <p className="mt-3 text-sm leading-6 text-muted">{hint}</p> : null}
      </CardContent>
    </Card>
  );
}