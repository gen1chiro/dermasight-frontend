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

  const [recommendError, setRecommendError] = useState<string | null>(null);
  const [streamedText, setStreamedText] = useState("");
  const accumulatedRef = useRef("");

  const predIdx = analysis ? labelToIndex[analysis.label] : undefined;
  const confidence = analysis?.confidence;

  const shouldFetch =
    isLoaded &&
    cacheLoaded &&
    recommendation === null &&
    predIdx !== undefined &&
    confidence !== undefined;

  const recommendLoading = shouldFetch && recommendError === null;

  useEffect(() => {
    if (!shouldFetch) return;

    const controller = new AbortController();
    accumulatedRef.current = "";

    const fetchRecommendation = async () => {
      try {
        const res = await fetch("/api/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pred_idx: predIdx, conf: confidence }),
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
            setRecommendError("Recommendation generation was unsuccessful."),
        });

        if (!errored && !controller.signal.aborted) {
          setRecommendation(accumulatedRef.current);
        }
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== "AbortError") {
          setRecommendError(err.message || "Could not reach the server.");
        }
      }
    };

    fetchRecommendation();

    return () => {
      controller.abort();
      accumulatedRef.current = "";
      setStreamedText("");
      setRecommendError(null);
    };
  }, [shouldFetch, predIdx, confidence, setRecommendation]);

  return {
    recommendation: recommendation ?? streamedText,
    recommendLoading,
    recommendError,
  };
}