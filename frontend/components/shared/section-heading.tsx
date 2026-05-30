import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  // description: string;
  actions?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  // description,
  actions,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display-copy mt-3 text-4xl leading-none sm:text-5xl">
          {title}
        </h2>
        {/* <p className="mt-4 text-base leading-7 text-muted">{description}</p> */}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap gap-3">{actions}</div> : null}
    </div>
  );
}