import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ConsolePanelProps = {
  title: string;
  eyebrow: string;
  description?: string;
  children: ReactNode;
};

export function ConsolePanel({
  title,
  eyebrow,
  description,
  children,
}: ConsolePanelProps) {
  return (
    <Card className="h-full overflow-hidden">
      <CardHeader>
        <p className="eyebrow">{eyebrow}</p>
        <CardTitle>{title}</CardTitle>
        {description ? <p className="text-sm leading-7 text-muted">{description}</p> : null}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}