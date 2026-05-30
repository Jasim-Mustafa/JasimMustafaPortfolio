import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

type AvatarProps = HTMLAttributes<HTMLDivElement> & {
  initials: string;
};

export function Avatar({ initials, className, ...props }: AvatarProps) {
  return (
    <div
      className={cn(
        "flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface-contrast text-sm font-semibold uppercase text-foreground",
        className,
      )}
      {...props}
    >
      {initials}
    </div>
  );
}