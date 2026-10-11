"use client";

import { useEffect, useState, useRef } from "react";
import { useSessionStorage } from "@/hooks/use-session-storage";
import { labelToIndex, consumeEventStream } from "@/lib/utils";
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

    const fetchRecommendation = async () => {
      try {
        const res = await fetch("/api/recommend", {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({pred_idx: predIdx, conf: analysis.confidence}),
          signal: controller.signal,
        });

        if (!res.ok) {
          const body = await res.json().catch(() => null);
          throw new Error(body?.error ?? `Request failed (${res.status})`);
        }

        const errored = await consumeEventStream(res, {
          onToken: (text) => {
            accumulatedRef.current += text;
            setStreamedText(accumulatedRef.current);
          },
          onError: () =>
            setRecommendError(
              "Recommendation generation was unsuccessful."
            ),
        });

        if (!errored) {
          setRecommendation(accumulatedRef.current);
        }
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name !== "AbortError") {
          setRecommendError(err.message ?? "Could not reach the server.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setRecommendLoading(false);
        }
      }
    };

    fetchRecommendation();

    return () => controller.abort();
  }, [analysis, isLoaded, cacheLoaded]);

  return {
    recommendation: recommendation ?? streamedText,
    recommendLoading,
    recommendError,
  };
}
