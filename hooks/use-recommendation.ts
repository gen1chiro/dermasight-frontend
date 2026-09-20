"use client";

import { useEffect, useState, useRef } from "react";
import { useSessionStorage } from "@/hooks/use-session-storage";
import { labelToIndex } from "@/lib/utils";
import type { AnalysisResult } from "@/lib/types";

export function useRecommendation(
  sessionId: string,
  analysis: AnalysisResult | null,
  isLoaded: boolean
) {
  const {
    value: recommendation,
    setValue: setRecommendation,
    isLoaded: cacheLoaded,
  } = useSessionStorage<string | null>(
    `dermasight-recommendation-${sessionId}`,
    null
  );

  const [recommendLoading, setRecommendLoading] = useState(false);
  const [recommendError, setRecommendError] = useState<string | null>(null);
  const [streamedText, setStreamedText] = useState("");
  const accumulatedRef = useRef("");

  useEffect(() => {
    if (!isLoaded || !cacheLoaded) return;
    if (recommendation !== null) return;

    const predIdx = labelToIndex[analysis?.label ?? ""];
    if (predIdx === undefined || !analysis) return;

    const controller = new AbortController();
    setStreamedText("");
    accumulatedRef.current = "";

    setRecommendLoading(true);
    setRecommendError(null);

    fetch("/api/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pred_idx: predIdx, conf: analysis.confidence }),
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) {
          const body = await res.json().catch(() => null);
          throw new Error(body?.error ?? `Request failed (${res.status})`);
        }

        const reader = res.body!.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let errored = false;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split("\n\n");
          buffer = events.pop()!;

          for (const event of events) {
            if (!event.trim()) continue;
            const lines = event.split("\n");
            const eventType = lines
              .find((l) => l.startsWith("event:"))
              ?.slice(6)
              .trim();
            const rawData = lines
              .filter((l) => l.startsWith("data:"))
              .map((l) => l.slice(5).trimStart())
              .join("\n");

            if (eventType === "token") {
              const { text } = JSON.parse(rawData);
              accumulatedRef.current += text;
              setStreamedText(accumulatedRef.current);
            }

            if (eventType === "error") {
              errored = true;
              setRecommendError("Recommendation generation was unsuccessful.");
            }
          }
        }

        if (!errored) {
          setRecommendation(accumulatedRef.current);
        }
        setRecommendLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setRecommendError(err.message ?? "Could not reach the server.");
          setRecommendLoading(false);
        }
      });

    return () => controller.abort();
  }, [analysis, isLoaded, cacheLoaded]);

  return {
    recommendation: recommendation ?? streamedText,
    recommendLoading,
    recommendError,
  };
}
