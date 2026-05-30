export type AiToolCall = {
  toolName: string;
  status: "queued" | "running" | "completed" | "failed";
  inputSummary?: string;
  outputSummary?: string;
};

export type AiMessage = {
  id: string;
  role: "user" | "assistant" | "system" | "tool";
  content: string;
  sequence?: number;
  latencyMs?: number;
  toolCalls: AiToolCall[];
};

export type AiSessionState = {
  sessionId: string;
  mode: string;
  contextSummary?: string;
  memoryWindow?: {
    summary?: string;
    lastMessageAt?: string;
  };
  metadata?: {
    currentWorkflow?: string;
  };
};

export type AiAvailableTool = {
  name: string;
  label: string;
  description: string;
};

export type AiTranscriptResponse = {
  session: AiSessionState;
  messages: AiMessage[];
};

export type AiChatResponse = {
  session: AiSessionState;
  message: AiMessage;
  messages: AiMessage[];
  workflow: {
    server: string;
    primaryTool: string;
    availableTools: AiAvailableTool[];
  };
  toolCalls: AiToolCall[];
};