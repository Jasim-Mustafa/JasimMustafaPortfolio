import { PageShell } from "@/components/layout/page-shell";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { AboutSection } from "@/features/about/about-section";
import { ContactSection } from "@/features/contact/contact-section";
import { CredibilityStrip } from "@/features/home/components/credibility-strip";
import { ExperienceSection } from "@/features/experience/experience-section";
import { FeaturedWork } from "@/features/home/components/featured-work";
import { HomeHero } from "@/features/home/components/home-hero";
import { ProjectsSection } from "@/features/projects/projects-section";
import { ServicesSection } from "@/features/services/services-section";
import { SkillsSection } from "@/features/skills/skills-section";
import {
  credibilityMetrics,
  featuredProject,
  heroContent,
} from "@/features/home/data/home-content";

export function HomePage() {
  return (
    <PageShell>
      <Container className="py-14 sm:py-20">
        <Reveal>
          <HomeHero {...heroContent} />
        </Reveal>

        <Reveal delay={0.04}>
          <CredibilityStrip metrics={credibilityMetrics} />
        </Reveal>

        <Reveal delay={0.08}>
          <FeaturedWork project={featuredProject} />
        </Reveal>

        <Reveal delay={0.12}>
          <AboutSection />
        </Reveal>

        <Reveal delay={0.16}>
          <ExperienceSection />
        </Reveal>

        <Reveal delay={0.2}>
          <SkillsSection />
        </Reveal>

        <Reveal delay={0.24}>
          <ProjectsSection />
        </Reveal>

        <Reveal delay={0.28}>
          <ServicesSection />
        </Reveal>

        <Reveal delay={0.32}>
          <ContactSection />
        </Reveal>
      </Container>
    </PageShell>
  );
}
