"use client";

import { useEffect, useState, useRef } from "react";
import { useSessionStorage } from "@/hooks/use-session-storage";
import { labelToIndex, consumeEventStream } from "@/lib/utils";
import type { AnalysisResult } from "@/lib/types";
import { CONFIDENCE_THRESHOLD } from "@/lib/constants";

export function useDescription(
  sessionId: string,
  analysis: AnalysisResult | null,
  isLoaded: boolean
) {
  const {
    value: description,
    setValue: setDescription,
    isLoaded: cacheLoaded,
  } = useSessionStorage<string | null>(
    `dermasight-description-${sessionId}`,
    null
  );

  const [describeError, setDescribeError] = useState<string | null>(null);
  const [streamedText, setStreamedText] = useState("");
  const accumulatedRef = useRef("");

  const predIdx = analysis ? labelToIndex[analysis.label] : undefined;
  const confidence = analysis?.confidence;
  const roiB64 = analysis?.roi_b64;

  const shouldFetch =
    isLoaded &&
    cacheLoaded &&
    description === null &&
    predIdx !== undefined &&
    confidence !== undefined &&
    confidence >= CONFIDENCE_THRESHOLD &&
    Boolean(roiB64);

  const describeLoading = shouldFetch && describeError === null;

  useEffect(() => {
    if (!shouldFetch) return;

    const controller = new AbortController();
    accumulatedRef.current = "";

    const fetchDescription = async () => {
      try {
        const res = await fetch("/api/describe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            pred_idx: predIdx, 
            conf: confidence,
            roi_b64: roiB64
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
            setStreamedText(accumulatedRef.current);
          },
          onError: () =>
            setDescribeError("Description generation was unsuccessful."),
        });

        if (!errored && !controller.signal.aborted) {
          setDescription(accumulatedRef.current);
        }
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== "AbortError") {
          setDescribeError(err.message || "Could not reach the server.");
        }
      }
    };

    fetchDescription();

    return () => {
      controller.abort();
      accumulatedRef.current = "";
      setStreamedText("");
      setDescribeError(null);
    };
  }, [shouldFetch, predIdx, confidence, roiB64, setDescription]);

  return {
    description: description ?? streamedText,
    describeLoading,
    describeError,
  };
}