"use client";

import { useState, useRef, useCallback } from "react";
import { useSessionStorage } from "@/hooks/use-session-storage";
import { consumeEventStream, labelToIndex } from "@/lib/utils";
import type { AnalysisResult, ChatMessage } from "@/lib/types";

export function useChat(
  sessionId: string,
  analysis: AnalysisResult | null,
  recommendation: string | null
) {
  const {
    value: messages,
    setValue: setMessages,
    isLoaded: cacheLoaded,
  } = useSessionStorage<ChatMessage[]>(
    `dermasight-chat-${sessionId}`,
    []
  );

  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const accumulatedRef = useRef("");
  const controllerRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(async (text: string) => {
    if (!analysis || chatLoading) return;

    const predIdx = labelToIndex[analysis.label];
    if (predIdx === undefined) return;

    const userMessage: ChatMessage = {role: "user", content: text};
    const currentMessages: ChatMessage[] = [...messages, userMessage];
    const apiMessages: ChatMessage[] = recommendation
      ? [{role: "assistant", content: recommendation}, ...currentMessages]
      : currentMessages;

    // so loader shows immediately after message send
    setMessages([...currentMessages, {role: "assistant", content: ""}]);

    setChatLoading(true);
    setChatError(null);
    accumulatedRef.current = "";

    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          pred_idx: predIdx,
          conf: analysis.confidence,
          messages: apiMessages,
        }),
        signal: controller.signal,
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? `Request failed (${res.status})`);
      }

      const errored = await consumeEventStream(res, {
        onToken: (text) => {
          accumulatedRef.current += text;
          setMessages([
            ...currentMessages,
            {role: "assistant", content: accumulatedRef.current},
          ]);
        },
        onError: () => setChatError("Failed to generate a response."),
      });

      if (!errored) {
        setMessages([
          ...currentMessages,
          {role: "assistant", content: accumulatedRef.current},
        ]);
      }
    } catch (err: unknown) {
      if (!(err instanceof DOMException && err.name === "AbortError")) {
        setMessages(messages);
        setChatError(err instanceof Error ? err.message : "Could not reach the server.");
      }
    } finally {
      setChatLoading(false);
      controllerRef.current = null;
    }
  }, [analysis, chatLoading, messages, recommendation, setMessages]);

  const abortChat = useCallback(() => {
    controllerRef.current?.abort();
    controllerRef.current = null;
    setChatLoading(false);
  }, []);

  return {
    messages,
    sendMessage,
    chatLoading,
    chatError,
    abortChat,
    cacheLoaded,
  };
}
