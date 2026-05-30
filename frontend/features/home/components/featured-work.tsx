import Link from "next/link";
import { ProjectCard } from "@/components/sections/project-card";
import { Button } from "@/components/ui/button";
import { appRoutes } from "@/lib/constants/routes";

type FeaturedWorkProps = {
  project: {
    title: string;
    summary: string;
    category: string;
    stack: string[];
    metrics: Array<{ label: string; value: string }>;
    imageSrc?: string;
    imageAlt?: string;
  };
};

export function FeaturedWork({ project }: FeaturedWorkProps) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mb-6 flex items-center justify-between">
        <p className="eyebrow">Featured project</p>
        <Button asChild variant="outline" className="rounded-full">
          <Link href={appRoutes.projects}>View all projects</Link>
        </Button>
      </div>
      <ProjectCard {...project} />
    </section>
  );
}
