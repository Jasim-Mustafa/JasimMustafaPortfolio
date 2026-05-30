"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BadgeCluster } from "@/components/shared/badge-cluster";
import { MetricCard } from "@/components/shared/metric-card";
import { Button } from "@/components/ui/button";
import { appRoutes } from "@/lib/constants/routes";
import { motionTokens } from "@/lib/animations/motion";

type HeroHighlight = {
  label: string;
  value: string;
  hint: string;
};

type HomeHeroProps = {
  eyebrow: string[];
  title: string;
  description: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  highlights: HeroHighlight[];
};

export function HomeHero({
  eyebrow,
  title,
  description,
  primaryCtaLabel,
  secondaryCtaLabel,
  highlights,
}: HomeHeroProps) {
  return (
    <section className="rounded-2xl border border-border bg-surface px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
      <div className="mb-6">
        <BadgeCluster items={eyebrow} />
      </div>
      <div className="grid gap-12 xl:grid-cols-[1.1fr_0.9fr] xl:items-start">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: motionTokens.duration.slow, ease: motionTokens.easing.entrance }}
        >
          <h1 className="display-copy text-balance max-w-4xl text-5xl leading-none sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild size="lg" className="rounded-full">
              <Link href={appRoutes.ai}>
                {primaryCtaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <a href={appRoutes.architecture}>{secondaryCtaLabel}</a>
            </Button>
          </div>
        </motion.div>
        <motion.div
          className="grid gap-4 lg:grid-cols-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: motionTokens.duration.slower,
            ease: motionTokens.easing.entrance,
            delay: 0.08,
          }}
        >
          {highlights.map((highlight) => (
            <MetricCard
              key={highlight.label}
              label={highlight.label}
              value={highlight.value}
              hint={highlight.hint}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
