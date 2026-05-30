import { ProjectCard } from "@/components/sections/project-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { sectionAnchors } from "@/lib/constants/routes";

const projects = [
  {
    title: "ModxLive AI Moderator",
    summary:
      "A moderation-focused platform with an AI bot that auto-replies, helps manage conversations, and supports community-side moderation workflows.",
    category: "Agentic AI project",
    stack: ["Next.js", "Node.js", "MongoDB", "AI Bot", "Moderation Tools"],
    metrics: [
      { label: "Role", value: "Agentic AI" },
      { label: "Mode", value: "Auto Reply" },
    ],
  },
  {
    title: "POS Management System",
    summary:
      "A full-stack point-of-sale system for handling products, sales flows, billing, and day-to-day business operations from one dashboard.",
    category: "Full-stack product",
    stack: ["React", "Node.js", "MongoDB", "Express", "POS"],
    metrics: [
      { label: "Model", value: "Full-stack" },
      { label: "Focus", value: "Sales" },
    ],
  },
  {
    title: "Learning Management System",
    summary:
      "A full-stack LMS platform for course delivery, user progress, admin control, and structured content workflows.",
    category: "Full-stack product",
    stack: ["Next.js", "Node.js", "MongoDB", "LMS", "Admin Panel"],
    metrics: [
      { label: "Type", value: "Education" },
      { label: "Role", value: "Full-stack" },
    ],
  },
  {
    title: "TLS Automation System",
    summary:
      "An automation-oriented system for handling TLS-related browser workflows, repeatable task execution, and operational actions with less manual effort.",
    category: "Automation system",
    stack: ["Playwright", "Selenium", "Node.js", "Automation Flows"],
    metrics: [
      { label: "Mode", value: "Automation" },
      { label: "Surface", value: "TLS" },
    ],
  },
  {
    title: "VFS Workflow Automation",
    summary:
      "A browser automation workflow for VFS-style repetitive tasks, status handling, and process-driven operational execution.",
    category: "Automation project",
    stack: ["Playwright", "Selenium", "Node.js", "Workflow Logic"],
    metrics: [
      { label: "Mode", value: "Automation" },
      { label: "Focus", value: "VFS" },
    ],
  },
  {
    title: "HR Management System",
    summary:
      "A full-stack HR system for employee records, role management, internal workflows, and admin-side tracking.",
    category: "Business system",
    stack: ["React", "Express", "MongoDB", "HR Tools"],
    metrics: [
      { label: "Type", value: "HR" },
      { label: "Role", value: "Full-stack" },
    ],
  },
  {
    title: "CRM Platform",
    summary:
      "A CRM system for customer records, follow-ups, pipeline tracking, and day-to-day relationship management workflows.",
    category: "Business system",
    stack: ["Next.js", "Node.js", "MongoDB", "CRM"],
    metrics: [
      { label: "Type", value: "CRM" },
      { label: "Role", value: "Full-stack" },
    ],
  },
  {
    title: "Agentic Support Workflow Assistant",
    summary:
      "An Agentic AI assistant concept for handling support workflows through task routing, context awareness, reply drafting, and guided action flow.",
    category: "Agentic AI project",
    stack: ["Agentic AI", "Node.js", "Workflow Orchestration", "Context Memory"],
    metrics: [
      { label: "Role", value: "AI Agent" },
      { label: "Focus", value: "Support" },
    ],
  },
  {
    title: "Business Website",
    summary:
      "A simple business website built with clean frontend structure, service pages, contact flow, and lightweight content management needs.",
    category: "Simple project",
    stack: ["Next.js", "Frontend", "Responsive UI"],
    metrics: [
      { label: "Type", value: "Website" },
      { label: "Style", value: "Simple" },
    ],
  },
];

export function ProjectsSection() {
  return (
    <section id={sectionAnchors.projects} className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Projects"
        title="Projects"
        // description="Selected work in Agentic AI, full-stack development, automation, and integrations."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}