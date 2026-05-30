import { workflowIds } from "@/lib/constants/workflows";

export const heroContent = {
  eyebrow: ["Agentic AI Developer", "Full-stack systems", "Automation workflows"],
  title: "Jasim Mustafa is an Agentic AI developer building full-stack products, automation systems, and workflow-driven AI experiences.",
  description:
    "This portfolio is structured like a real product, not a static resume. It shows how Jasim works across full-stack engineering, browser automation, integrations, and Agentic AI systems with practical workflows instead of surface-level claims.",
  primaryCtaLabel: "Open the AI module",
  secondaryCtaLabel: "Review the system",
  highlights: [
    {
      label: "Current focus",
      value: "Agentic AI",
      hint: "Workflow-aware AI products, tool visibility, orchestration thinking, and usable AI experiences.",
    },
    {
      label: "Automation",
      value: "Playwright + Selenium",
      hint: "Workflow automation, browser control, and operational tooling remain part of the real delivery surface.",
    },
    {
      label: "Full-stack delivery",
      value: "Frontend + Backend",
      hint: "Scalable UI systems, backend architecture, integrations, and implementation discipline support the AI layer.",
    },
  ],
};

export const credibilityMetrics = [
  { label: "Current role", value: "Agentic AI Developer", hint: "Focused on building workflow-driven AI systems and usable AI product experiences." },
  { label: "Full-stack base", value: "Next.js + Express", hint: "Frontend and backend delivery remain part of the core engineering capability." },
  { label: "AI workflow layer", value: workflowIds.agenticDemo, hint: "Tool visibility, context-aware flows, and MCP-ready orchestration shape the AI direction." },
  { label: "Delivery scope", value: "Automation + Integrations", hint: "Browser automation, auth, payments, and connected systems support practical product delivery." },
];

export const featuredProject = {
  title: "ModxLive AI Moderator",
  summary:
    "A moderation-focused product that combines full-stack delivery with an AI bot that auto-replies, helps moderate activity, and supports community-side workflow handling.",
  category: "Featured project",
  stack: ["Next.js", "Node.js", "MongoDB", "AI Bot", "Moderation Tools"],
  imageSrc: "/project-portfolio-platform.svg",
  imageAlt: "Jasim Mustafa digital platform preview",
  metrics: [
    { label: "Role", value: "Agentic AI" },
    { label: "Focus", value: "Moderation" },
  ],
};

export const aiPreview = {
  eyebrow: "Agentic AI preview",
  title: "The AI module works like a focused workspace instead of a decorative demo block.",
  description:
    "Visitors can use a separate AI page to ask questions, generate structured outputs, and see a cleaner workflow-driven interface.",
  toolBadges: ["Roadmaps", "Email drafts", "Project analysis", "Debug help"],
  steps: [
    {
      step: "Step 01",
      title: "Session setup",
      description: "Start a new chat session and restore prior history when available.",
      status: "completed" as const,
    },
    {
      step: "Step 02",
      title: "Prompt handling",
      description: "Choose the right action for the prompt and prepare a structured response.",
      status: "running" as const,
    },
    {
      step: "Step 03",
      title: "Response output",
      description: "Render markdown, code, and action states inside the workspace UI.",
      status: "queued" as const,
    },
  ],
};

export const narrativeCards = [
  {
    title: "Agentic AI positioning with real engineering support",
    description:
      "The site is intentionally structured around systems, workflows, and practical delivery so the Agentic AI positioning is backed by real engineering depth.",
  },
  {
    title: "Full-stack depth behind the AI layer",
    description:
      "Architecture, APIs, integrations, and automation capability make the AI narrative credible instead of cosmetic.",
  },
  {
    title: "AI capability shown through actual workflow thinking",
    description:
      "The strongest differentiator is not just a title. It is the ability to present Agentic AI through usable workflows, visible steps, and a focused workspace.",
  },
];
