const { randomUUID } = require("crypto");

const { getDatabaseStatus } = require("../../config/db");
const { NotFoundError } = require("../../shared/errors/not-found-error");
const { AiMessage } = require("./ai-message.model");
const { AiSession } = require("./ai-session.model");
const { runMcpWorkflow } = require("./mcp-client.service");

const memoryStore = {
  sessions: new Map(),
  messages: new Map(),
};

function canUseDatabase() {
  return getDatabaseStatus() === "connected";
}

function buildSessionDocument(payload, requestMeta = {}) {
  return {
    sessionId: randomUUID(),
    mode: payload.mode || "chat",
    status: "active",
    contextSummary: "AI workspace ready for MCP-backed chat.",
    memoryWindow: {
      summary: "New visitor session.",
      maxMessages: 12,
      lastMessageAt: null,
    },
    metadata: {
      entryPoint: payload.entryPoint || "ai-workspace",
      userAgent: requestMeta.userAgent,
      locale: requestMeta.locale,
      currentWorkflow: "portfolio_context",
    },
    startedAt: new Date(),
  };
}

async function persistSession(session) {
  if (canUseDatabase()) {
    return AiSession.create(session);
  }

  memoryStore.sessions.set(session.sessionId, {
    ...session,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  return memoryStore.sessions.get(session.sessionId);
}

async function getSession(sessionId) {
  if (canUseDatabase()) {
    return AiSession.findOne({ sessionId }).lean();
  }

  return memoryStore.sessions.get(sessionId) || null;
}

async function updateSession(sessionId, updates) {
  if (canUseDatabase()) {
    return AiSession.findOneAndUpdate({ sessionId }, updates, { new: true }).lean();
  }

  const currentSession = memoryStore.sessions.get(sessionId);

  if (!currentSession) {
    return null;
  }

  const nextSession = {
    ...currentSession,
    ...updates,
    memoryWindow: {
      ...currentSession.memoryWindow,
      ...(updates.memoryWindow || {}),
    },
    metadata: {
      ...currentSession.metadata,
      ...(updates.metadata || {}),
    },
    updatedAt: new Date(),
  };

  memoryStore.sessions.set(sessionId, nextSession);

  return nextSession;
}

async function listMessages(sessionId) {
  if (canUseDatabase()) {
    return AiMessage.find({ sessionId }).sort({ sequence: 1 }).lean();
  }

  return memoryStore.messages.get(sessionId) || [];
}

async function persistMessage(message) {
  if (canUseDatabase()) {
    return AiMessage.create(message);
  }

  const currentMessages = memoryStore.messages.get(message.sessionId) || [];
  const nextMessages = [...currentMessages, {
    ...message,
    createdAt: new Date(),
    updatedAt: new Date(),
  }];

  memoryStore.messages.set(message.sessionId, nextMessages);

  return nextMessages.at(-1);
}

async function createSession(payload, requestMeta) {
  const session = buildSessionDocument(payload, requestMeta);
  const createdSession = await persistSession(session);

  return {
    session: createdSession,
    messages: [],
  };
}

async function getSessionTranscript(sessionId) {
  const session = await getSession(sessionId);

  if (!session) {
    throw new NotFoundError(`AI session ${sessionId} was not found`);
  }

  const messages = await listMessages(sessionId);

  return {
    session,
    messages,
  };
}

async function sendChatMessage(payload) {
  const session = await getSession(payload.sessionId);

  if (!session) {
    throw new NotFoundError(`AI session ${payload.sessionId} was not found`);
  }

  const existingMessages = await listMessages(payload.sessionId);
  const userSequence = existingMessages.length + 1;
  const startTime = Date.now();

  await persistMessage({
    sessionId: payload.sessionId,
    role: "user",
    content: payload.prompt.trim(),
    toolCalls: [],
    latencyMs: 0,
    sequence: userSequence,
  });

  const workflowResult = await runMcpWorkflow(payload.prompt);
  const assistantSequence = userSequence + 1;
  const latencyMs = Date.now() - startTime;

  const assistantMessage = await persistMessage({
    sessionId: payload.sessionId,
    role: "assistant",
    content: workflowResult.reply,
    toolCalls: workflowResult.toolCalls,
    latencyMs,
    sequence: assistantSequence,
  });

  const updatedSession = await updateSession(payload.sessionId, {
    contextSummary: `Active conversation focused on ${workflowResult.primaryTool.replace(/_/g, " ")}.`,
    memoryWindow: {
      summary: `Last tool: ${workflowResult.primaryTool}`,
      lastMessageAt: new Date(),
    },
    metadata: {
      currentWorkflow: workflowResult.primaryTool,
    },
  });

  const messages = await listMessages(payload.sessionId);

  return {
    session: updatedSession,
    message: assistantMessage,
    messages,
    workflow: {
      server: workflowResult.server,
      primaryTool: workflowResult.primaryTool,
      availableTools: workflowResult.availableTools,
    },
    toolCalls: workflowResult.toolCalls,
  };
}

module.exports = {
  createSession,
  getSessionTranscript,
  sendChatMessage,
};