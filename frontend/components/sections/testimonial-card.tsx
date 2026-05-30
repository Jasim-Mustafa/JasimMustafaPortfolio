import { Avatar } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

type TestimonialCardProps = {
  quote: string;
  author: string;
  role: string;
  company: string;
};

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

export function TestimonialCard({ quote, author, role, company }: TestimonialCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="pt-7">
        <p className="display-copy text-3xl leading-tight text-foreground">“{quote}”</p>
        <div className="mt-8 flex items-center gap-4">
          <Avatar initials={getInitials(author)} />
          <div>
            <p className="font-semibold text-foreground">{author}</p>
            <p className="text-sm text-muted">
              {role} · {company}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}