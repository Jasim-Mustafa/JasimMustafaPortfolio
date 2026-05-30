import { frontendEnv } from "@/lib/config/env";
import type { AiChatResponse, AiTranscriptResponse } from "@/features/agentic-ai/types";

type ApiEnvelope<T> = {
  success: boolean;
  data: T;
  error?: {
    message: string;
  };
};

async function request<T>(path: string, init?: RequestInit) {
  const response = await fetch(`${frontendEnv.apiBaseUrl}${path}`, {
    ...init,
    headers: {
      "content-type": "application/json",
      ...(init?.headers || {}),
    },
  });

  const payload = (await response.json()) as ApiEnvelope<T>;

  if (!response.ok || !payload.success) {
    throw new Error(payload.error?.message || "AI workspace request failed");
  }

  return payload.data;
}

export function createAiSession() {
  return request<AiTranscriptResponse>("/ai/sessions", {
    method: "POST",
    body: JSON.stringify({
      mode: "chat",
      entryPoint: "ai-workspace",
    }),
  });
}

export function getAiSession(sessionId: string) {
  return request<AiTranscriptResponse>(`/ai/sessions/${sessionId}`);
}

export function sendAiMessage(sessionId: string, prompt: string) {
  return request<AiChatResponse>("/ai/chat", {
    method: "POST",
    body: JSON.stringify({ sessionId, prompt }),
  });
}