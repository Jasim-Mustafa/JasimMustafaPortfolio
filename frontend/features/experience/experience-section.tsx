import { SectionHeading } from "@/components/shared/section-heading";
import { TimelineItem } from "@/components/sections/timeline-item";
import { sectionAnchors } from "@/lib/constants/routes";

const experienceEntries = [
  {
    period: "Mar 2026 - Present",
    title: "Agentic AI Developer",
    company: "WiseCodeStudio",
    summary:
      "Building Agentic AI products with workflow-driven UX, tool-aware flows, and full-stack implementation support.",
    projects: ["ModxLive", "Agentic Support Assistant", "Workflow Copilot"],
    achievements: [
      "Built AI-assisted moderation flows with auto-reply and operator support",
      "Designed product flows where tools, steps, and context are part of the user experience",
      "Moved from full-stack delivery into Agentic AI-focused implementation work",
    ],
    stack: ["Agentic AI", "Next.js", "TypeScript", "Node.js", "Workflow UX"],
  },
  {
    period: "Feb 2025 - Mar 2026",
    title: "Full-Stack Developer",
    company: "CFE Solutions",
    summary:
      "Worked across frontend systems, backend services, integrations, and delivery-oriented web applications.",
    projects: ["POS", "LMS", "VFS", "TLS Automation", "HRMS", "CRM"],
    achievements: [
      "Delivered frontend and backend features across business systems and admin products",
      "Supported workflow-heavy automation products tied to client operations",
      "Handled APIs, database modules, and reusable interfaces across multiple projects",
    ],
    stack: ["React", "Next.js", "Node.js", "Express", "MongoDB"],
  },
  {
    period: "Mar 2024 - Jan 2025",
    title: "Junior Developer",
    company: "Nexodus BPO",
    summary:
      "Started professional development work through web application tasks, implementation support, and foundational team delivery.",
    projects: ["Business Website", "Admin Panel", "Internal Tools"],
    achievements: [
      "Built early hands-on experience with frontend tasks and backend support work",
      "Learned structured project execution and client requirement handling",
      "Built the foundation for later full-stack, automation, and Agentic AI work",
    ],
    stack: ["JavaScript", "Frontend", "Backend", "Team Delivery"],
  },
];

export function ExperienceSection() {
  return (
    <section id={sectionAnchors.experience} className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Experience"
        title="Work experience"
        description="From junior development to full-stack delivery and now Agentic AI development."
      />
      <div className="mt-10 space-y-6">
        {experienceEntries.map((item) => (
          <TimelineItem key={`${item.company}-${item.title}`} {...item} />
        ))}
      </div>
    </section>
  );
}