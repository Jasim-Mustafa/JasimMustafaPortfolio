import { Badge } from "@/components/ui/badge";

type BadgeClusterProps = {
  items: string[];
  accent?: boolean;
};

export function BadgeCluster({ items, accent = false }: BadgeClusterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Badge
          key={item}
          className={accent ? "border-accent/20 bg-accent/5 text-accent-strong font-medium" : ""}
        >
          {item}
        </Badge>
      ))}
    </div>
  );
}