"use client";

import { useEffect, useRef, useState } from "react";
import { RefreshCcw } from "lucide-react";
import { createAiSession, getAiSession, sendAiMessage } from "@/features/agentic-ai/ai-api";
import { AiChat } from "@/features/agentic-ai/components/ai-chat";
import { WorkflowGallery } from "@/features/agentic-ai/components/workflow-gallery";
import { BadgeCluster } from "@/components/shared/badge-cluster";
import { Container } from "@/components/shared/container";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import type { AiMessage, AiSessionState } from "@/features/agentic-ai/types";

const STORAGE_KEY = "agentic-ai-workspace-session";

function mapMessage(message: Partial<AiMessage> & { role: AiMessage["role"]; content: string }) {
  return {
    id: `${message.role}-${message.sequence ?? crypto.randomUUID()}`,
    role: message.role,
    content: message.content,
    sequence: message.sequence,
    latencyMs: message.latencyMs,
    toolCalls: message.toolCalls || [],
  } satisfies AiMessage;
}

export function AiWorkspace() {
  const [session, setSession] = useState<AiSessionState | null>(null);
  const [messages, setMessages] = useState<AiMessage[]>([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [isBooting, setIsBooting] = useState(true);
  const [isBusy, setIsBusy] = useState(false);
  const streamTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    async function initializeWorkspace() {
      setIsBooting(true);
      setError("");

      try {
        const storedSessionId = window.localStorage.getItem(STORAGE_KEY);

        if (storedSessionId) {
          const restored = await getAiSession(storedSessionId);
          setSession(restored.session);
          setMessages(restored.messages.map(mapMessage));
          setIsBooting(false);
          return;
        }

        const created = await createAiSession();
        window.localStorage.setItem(STORAGE_KEY, created.session.sessionId);
        setSession(created.session);
        setMessages([]);
      } catch (workspaceError) {
        setError(workspaceError instanceof Error ? workspaceError.message : "Failed to start AI workspace");
      } finally {
        setIsBooting(false);
      }
    }

    initializeWorkspace();

    return () => {
      if (streamTimerRef.current) {
        clearInterval(streamTimerRef.current);
      }
    };
  }, []);

  async function resetSession() {
    window.localStorage.removeItem(STORAGE_KEY);
    setSession(null);
    setMessages([]);
    setError("");
    setInput("");
    setIsBooting(true);

    try {
      const created = await createAiSession();
      window.localStorage.setItem(STORAGE_KEY, created.session.sessionId);
      setSession(created.session);
    } catch (workspaceError) {
      setError(workspaceError instanceof Error ? workspaceError.message : "Failed to reset AI workspace");
    } finally {
      setIsBooting(false);
    }
  }

  function streamAssistantMessage(message: AiMessage) {
    if (streamTimerRef.current) {
      clearInterval(streamTimerRef.current);
    }

    const assistantMessage = { ...message, content: "" };
    const fullContent = message.content;
    let currentIndex = 0;

    setMessages((currentMessages) => [...currentMessages, assistantMessage]);

    streamTimerRef.current = setInterval(() => {
      currentIndex += 18;

      setMessages((currentMessages) =>
        currentMessages.map((currentMessage) =>
          currentMessage.id === assistantMessage.id
            ? { ...currentMessage, content: fullContent.slice(0, currentIndex) }
            : currentMessage,
        ),
      );

      if (currentIndex >= fullContent.length) {
        if (streamTimerRef.current) {
          clearInterval(streamTimerRef.current);
          streamTimerRef.current = null;
        }

        setIsBusy(false);
      }
    }, 18);
  }

  async function submitPrompt(forcedPrompt?: string) {
    const nextPrompt = (forcedPrompt ?? input).trim();

    if (!session?.sessionId || nextPrompt.length < 2 || isBusy || isBooting) {
      return;
    }

    setError("");
    setIsBusy(true);
    setToolCalls([]);
    setInput("");

    const userMessage = mapMessage({
      role: "user",
      content: nextPrompt,
      sequence: messages.length + 1,
      toolCalls: [],
    });

    setMessages((currentMessages) => [...currentMessages, userMessage]);

    try {
      const response = await sendAiMessage(session.sessionId, nextPrompt);
      setSession(response.session);
      streamAssistantMessage(mapMessage(response.message));
    } catch (workspaceError) {
      setIsBusy(false);
      setError(workspaceError instanceof Error ? workspaceError.message : "Failed to send prompt");
    }
  }

  return (
    <PageShell>
      <Container className="py-14 sm:py-20">
        <section className="rounded-2xl border border-border bg-surface px-6 py-10 sm:px-10 sm:py-12">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-4xl">
              <p className="eyebrow">AI Workspace</p>
              <h1 className="display-copy mt-4 text-balance text-4xl leading-none sm:text-5xl lg:text-6xl">
                Chat, roadmaps, analysis, and debug help.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
                Ask questions, generate emails, build roadmaps, analyze ideas, or get coding guidance.
              </p>
              <div className="mt-6">
                <BadgeCluster items={["Chat", "Roadmaps", "History", "Markdown + code"]} accent />
              </div>
            </div>
            <Button type="button" variant="outline" className="rounded-full" onClick={resetSession}>
              New session
              <RefreshCcw className="h-4 w-4" />
            </Button>
          </div>
        </section>

        {error ? (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400">{error}</div>
        ) : null}

        <section className="mt-8">
          <AiChat
            messages={messages}
            input={input}
            isBusy={isBusy || isBooting}
            onInputChange={setInput}
            onSubmit={() => submitPrompt()}
            onSuggestionSelect={(prompt) => submitPrompt(prompt)}
          />
        </section>

        <section className="mt-8">
          <p className="eyebrow mb-5">Workflow starters</p>
          <WorkflowGallery onRunPrompt={submitPrompt} />
        </section>
      </Container>
    </PageShell>
  );
}