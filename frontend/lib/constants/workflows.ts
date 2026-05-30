export const workflowIds = {
  portfolioGuide: "portfolio-guide",
  projectFitAnalyzer: "project-fit-analyzer",
  architectureExplainer: "architecture-explainer",
  agenticDemo: "agentic-demo",
} as const;

export type WorkflowId = (typeof workflowIds)[keyof typeof workflowIds];