const PORTFOLIO_CONTEXT = {
  name: "Jasim Mustafa",
  title: "Software Engineer",
  strengths: [
    "Full-stack product engineering",
    "Browser automation with Playwright and Selenium",
    "Agentic AI and MCP-oriented workflow design",
    "Stripe, Stripe Connect, Clerk, and TikTok Shop integrations",
    "Next.js, Express, MongoDB, and production-minded architecture",
  ],
};

const TOOL_DEFINITIONS = {
  portfolio_context: {
    label: "Portfolio Context",
    description: "Answer questions using Jasim's portfolio profile and capability data.",
  },
  task_planner: {
    label: "Task Planner",
    description: "Create structured learning plans, implementation steps, and roadmaps.",
  },
  email_generator: {
    label: "Email Generator",
    description: "Draft professional outreach, follow-up, and client-ready messages.",
  },
  project_analyzer: {
    label: "Project Analyzer",
    description: "Evaluate project ideas and suggest technical direction, scope, and risks.",
  },
  debug_assistant: {
    label: "Debug Assistant",
    description: "Provide debugging guidance, code fixes, and likely root-cause analysis.",
  },
  summarizer: {
    label: "Summarizer",
    description: "Summarize long text into clearer, decision-ready notes.",
  },
};

function normalizePrompt(prompt) {
  return prompt.trim().toLowerCase();
}

function detectRoadmapTrack(prompt) {
  const normalizedPrompt = normalizePrompt(prompt);

  if (/(backend|api|express|node|mongodb|database|schema|server)/.test(normalizedPrompt)) {
    return "backend";
  }

  if (/(frontend|ui|react|next|css|tailwind|component)/.test(normalizedPrompt)) {
    return "frontend";
  }

  if (/(full.?stack|full stack)/.test(normalizedPrompt)) {
    return "full-stack";
  }

  if (/(devops|deployment|docker|ci|cd|infra)/.test(normalizedPrompt)) {
    return "devops";
  }

  if (/(automation|playwright|selenium)/.test(normalizedPrompt)) {
    return "automation";
  }

  if (/(ai|agentic|llm|mcp)/.test(normalizedPrompt)) {
    return "ai";
  }

  return "general";
}

function isPortfolioSpecificPrompt(prompt) {
  return /(portfolio|jasim|your projects|your skills|your experience|resume|cv|about you|about jasim|services)/.test(
    normalizePrompt(prompt),
  );
}

function buildPortfolioContextReply() {
  return [
    `### About ${PORTFOLIO_CONTEXT.name}`,
    `${PORTFOLIO_CONTEXT.name} is a ${PORTFOLIO_CONTEXT.title} focused on practical product delivery across frontend, backend, automation, integrations, and Agentic AI experience design.`,
    "",
    "**Core strengths**",
    ...PORTFOLIO_CONTEXT.strengths.map((item) => `- ${item}`),
    "",
    "If you want, I can also turn this into a short introduction, project-fit summary, or client-facing pitch.",
  ].join("\n");
}

function buildRoadmap(prompt) {
  const track = detectRoadmapTrack(prompt);

  const roadmapByTrack = {
    backend: [
      "### Backend roadmap",
      "",
      "**Month 1: Backend fundamentals**",
      "- Learn Node.js runtime basics, async flow, modules, and request lifecycle.",
      "- Build simple Express routes and validation patterns.",
      "",
      "**Month 2: Data and architecture**",
      "- Add MongoDB, schema modeling, indexes, and CRUD APIs.",
      "- Practice middleware, error handling, auth basics, and route modularization.",
      "",
      "**Month 3: Production-style backend work**",
      "- Add logging, rate limiting, env validation, and deployment-ready structure.",
      "- Build one complete backend service with clean modules and real API contracts.",
    ],
    frontend: [
      "### Frontend roadmap",
      "",
      "**Month 1: UI and browser fundamentals**",
      "- Strengthen HTML, CSS, JavaScript, and component thinking.",
      "- Build responsive layouts and reusable UI blocks.",
      "",
      "**Month 2: React and application structure**",
      "- Learn state, props, routing, forms, and data fetching patterns.",
      "- Build real interfaces instead of isolated toy components.",
      "",
      "**Month 3: Product-grade frontend execution**",
      "- Use Next.js, API integration, performance cleanup, and polished UI systems.",
      "- Turn one project into a portfolio-ready case study.",
    ],
    "full-stack": [
      "### Full-stack roadmap",
      "",
      "**Month 1: Foundations**",
      "- Split time between frontend UI fundamentals and backend API basics.",
      "- Build a small app that sends data from UI to backend.",
      "",
      "**Month 2: Real application layers**",
      "- Add auth, database models, validation, and dashboard-style pages.",
      "- Practice debugging between frontend and backend layers.",
      "",
      "**Month 3: Production-style product build**",
      "- Build one complete product with deployment, integration, and polished UX.",
      "- Document architecture and tradeoffs clearly.",
    ],
    devops: [
      "### DevOps roadmap",
      "",
      "**Month 1: Environment and deployment basics**",
      "- Learn Linux basics, env files, process management, and deployment flow.",
      "- Practice running backend and frontend services safely.",
      "",
      "**Month 2: Containers and automation**",
      "- Learn Docker, build pipelines, and deployment configuration.",
      "- Add logging and monitoring basics.",
      "",
      "**Month 3: Operational reliability**",
      "- Practice CI/CD, rollback planning, and infrastructure hygiene.",
      "- Deploy one full project with production-oriented discipline.",
    ],
    automation: [
      "### Automation roadmap",
      "",
      "**Month 1: Browser automation basics**",
      "- Learn Playwright or Selenium setup, selectors, and flow control.",
      "- Automate small repeatable browser actions.",
      "",
      "**Month 2: Workflow design**",
      "- Add retries, structured task steps, and data handling.",
      "- Practice automation against business-style operational tasks.",
      "",
      "**Month 3: Reliable automation systems**",
      "- Build maintainable automation modules with logs and error recovery.",
      "- Package one useful automation workflow end to end.",
    ],
    ai: [
      "### AI roadmap",
      "",
      "**Month 1: Core concepts**",
      "- Learn prompting, embeddings, context handling, and model limitations.",
      "- Build small assistants before attempting agents.",
      "",
      "**Month 2: Tool calling and workflows**",
      "- Add tool execution, prompt routing, and session memory patterns.",
      "- Build one small agentic workflow with visible steps.",
      "",
      "**Month 3: Production-ready AI experience**",
      "- Focus on safe UX, evaluation, and real product integration.",
      "- Build one portfolio-grade AI module with explainable behavior.",
    ],
    general: [
      "### Suggested roadmap",
      "",
      "**Month 1: Foundation and consistency**",
      "- Build daily practice around core concepts and one realistic mini-project.",
      "- Focus on fundamentals before adding extra libraries.",
      "",
      "**Month 2: Applied project work**",
      "- Build one production-style feature with routing, API integration, and state handling.",
      "- Add debugging, refactoring, and deployment practice.",
      "",
      "**Month 3: Portfolio-grade execution**",
      "- Turn the strongest project into a polished case study.",
      "- Add testing, performance cleanup, and interview-ready explanations.",
    ],
  };

  return [
    ...roadmapByTrack[track],
    "",
    `**Prompt focus**: ${prompt.trim()}`,
    "",
    "If needed, I can rewrite this roadmap into a weekly breakdown.",
  ].join("\n");
}

function buildEmail(prompt) {
  return [
    "### Draft email",
    "",
    "```txt",
    "Subject: Following up on your product and automation requirements",
    "",
    "Hi,",
    "",
    "I reviewed your request and I can help with a structured solution covering frontend experience, backend logic, and integration-heavy workflow requirements.",
    "",
    `Context: ${prompt.trim()}`,
    "",
    "I would suggest starting with the core workflow scope, required integrations, and the user-facing experience so the implementation stays clean and scalable.",
    "",
    "Best regards,",
    "Jasim Mustafa",
    "```",
  ].join("\n");
}

function buildProjectAnalysis(prompt) {
  return [
    "### Project idea analysis",
    "",
    "**Strengths**",
    "- Clear opportunity for a product-facing workflow or operational system.",
    "- Good fit for a modular frontend plus versioned backend approach.",
    "",
    "**Recommended stack**",
    "- Next.js for the user-facing application",
    "- Express and MongoDB for API and persistence",
    "- Tool-based automation or MCP integration only where it creates visible user value",
    "",
    "**Risks to watch**",
    "- Trying to add too many features before core workflow clarity",
    "- Weak ownership boundaries between UI, API, and automation tools",
    "",
    `**Idea being analyzed**: ${prompt.trim()}`,
  ].join("\n");
}

function buildDebugReply(prompt) {
  return [
    "### Debug guidance",
    "",
    "1. Reproduce the issue with the smallest failing input.",
    "2. Check which layer actually controls the failing behavior before editing broadly.",
    "3. Validate immediately after the first local fix.",
    "",
    "**Likely debugging flow**",
    "```ts",
    "type DebugChecklist = {",
    "  reproduce: boolean;",
    "  isolateOwner: boolean;",
    "  addFocusedFix: boolean;",
    "  validateImmediately: boolean;",
    "};",
    "```",
    "",
    `**Issue context**: ${prompt.trim()}`,
    "",
    "If you paste the actual error or code snippet, I can turn this into a more direct fix plan.",
  ].join("\n");
}

function buildSummary(prompt) {
  const sourceText = prompt.trim();
  const condensed = sourceText.length > 280 ? `${sourceText.slice(0, 280)}...` : sourceText;

  return [
    "### Summary",
    "",
    condensed,
    "",
    "**Compressed takeaway**",
    "- Main objective identified",
    "- Key constraints highlighted",
    "- Next decision can now be taken faster",
  ].join("\n");
}

function buildCodeReply(prompt) {
  return [
    "### Starter implementation",
    "",
    "```ts",
    "export function solveTask(input: string) {",
    "  if (!input.trim()) {",
    "    throw new Error(\"Input is required\");",
    "  }",
    "",
    "  return {",
    "    status: \"ready\",",
    "    detail: input.trim(),",
    "  };",
    "}",
    "```",
    "",
    `**Requested code context**: ${prompt.trim()}`,
    "",
    "If you want, I can adapt this to React, Express, or MongoDB-specific code.",
  ].join("\n");
}

function detectPrimaryTool(prompt) {
  const normalizedPrompt = normalizePrompt(prompt);

  if (/(roadmap|plan|planner|learning|3 month|3-month|schedule)/.test(normalizedPrompt)) {
    return "task_planner";
  }

  if (/(email|message|proposal|reply|follow up|follow-up)/.test(normalizedPrompt)) {
    return "email_generator";
  }

  if (/(debug|bug|error|fix|issue|stack trace|exception)/.test(normalizedPrompt)) {
    return "debug_assistant";
  }

  if (/(summarize|summary|summarise|notes|condense)/.test(normalizedPrompt)) {
    return "summarizer";
  }

  if (/(idea|analyze|analyse|startup|saas|project)/.test(normalizedPrompt)) {
    return "project_analyzer";
  }

  if (/(code|component|function|api|schema|typescript|react|express)/.test(normalizedPrompt)) {
    return "debug_assistant";
  }

  return "portfolio_context";
}

function createToolCall(toolName, prompt) {
  return {
    toolName,
    status: "completed",
    inputSummary: prompt.trim().slice(0, 140),
    outputSummary: TOOL_DEFINITIONS[toolName].description,
  };
}

function executeTool(toolName, prompt) {
  switch (toolName) {
    case "task_planner":
      return buildRoadmap(prompt);
    case "email_generator":
      return buildEmail(prompt);
    case "project_analyzer":
      return buildProjectAnalysis(prompt);
    case "debug_assistant":
      if (/(code|component|function|api|schema|typescript|react|express)/.test(normalizePrompt(prompt))) {
        return buildCodeReply(prompt);
      }

      return buildDebugReply(prompt);
    case "summarizer":
      return buildSummary(prompt);
    default:
      return buildPortfolioContextReply();
  }
}

async function runMcpWorkflow(prompt) {
  const primaryTool = detectPrimaryTool(prompt);
  const toolsToRun = primaryTool === "portfolio_context" || !isPortfolioSpecificPrompt(prompt)
    ? [primaryTool]
    : [primaryTool, "portfolio_context"];

  const toolCalls = toolsToRun.map((toolName) => createToolCall(toolName, prompt));
  const toolOutputs = toolsToRun.map((toolName) => executeTool(toolName, prompt));

  const reply = [
    toolOutputs[0],
    toolsToRun.includes("portfolio_context") && primaryTool !== "portfolio_context"
      ? [
          "",
          "### Portfolio relevance",
          "This answer is being framed around the kind of work Jasim positions in this portfolio: full-stack systems, integrations, automation, and Agentic AI workflows.",
        ].join("\n")
      : "",
  ].filter(Boolean).join("\n");

  return {
    server: "portfolio-mcp-server",
    primaryTool,
    availableTools: Object.entries(TOOL_DEFINITIONS).map(([key, value]) => ({
      name: key,
      ...value,
    })),
    toolCalls,
    reply,
  };
}

module.exports = {
  runMcpWorkflow,
  TOOL_DEFINITIONS,
};