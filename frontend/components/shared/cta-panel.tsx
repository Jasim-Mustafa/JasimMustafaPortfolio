import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type CtaPanelProps = {
  eyebrow: string;
  title: string;
  description: string;
  action: ReactNode;
  secondaryAction?: ReactNode;
};

export function CtaPanel({
  eyebrow,
  title,
  description,
  action,
  secondaryAction,
}: CtaPanelProps) {
  return (
    <Card className="overflow-hidden border border-accent/15 bg-linear-to-r from-white via-surface to-[#edf6ff] text-foreground shadow-[0_28px_80px_rgba(119,146,178,0.18)]">
      <div className="absolute inset-y-0 right-0 w-1/3 bg-[radial-gradient(circle_at_center,rgba(67,133,245,0.16),transparent_60%)]" />
      <CardHeader className="relative">
        <p className="eyebrow text-accent-strong">{eyebrow}</p>
        <CardTitle className="display-copy text-4xl leading-none text-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent className="relative">
        <p className="max-w-2xl text-base leading-7 text-foreground/76">{description}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild className="rounded-full bg-accent text-accent-foreground hover:bg-accent-strong">
            <span>
              {action}
              <ArrowRight className="h-4 w-4" />
            </span>
          </Button>
          {secondaryAction ? secondaryAction : null}
        </div>
      </CardContent>
    </Card>
  );
}