"use client";

import { useState, useRef, useLayoutEffect } from "react";
import { useParams } from "next/navigation";
import { TriangleAlert } from "lucide-react";
import Results from "@/components/chat/results";
import ChatInput from "@/components/chat/chat-input";
import ChatBubble from "@/components/chat/chat-bubble";
import { useSessionStorage } from "@/hooks/use-session-storage";
import { useRecommendation } from "@/hooks/use-recommendation";
import type { AnalysisResult } from "@/lib/types";

const Page = () => {
  const [messages, setMessages] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const params = useParams<{ sessionId: string }>();

  const { value: analysis, isLoaded } = useSessionStorage<AnalysisResult | null>(
    `dermasight-analysis-${params.sessionId}`,
    null
  );

  const { recommendation, recommendLoading, recommendError } = useRecommendation(
    params.sessionId,
    analysis,
    isLoaded
  );

  useLayoutEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (message: string) => {
    setLoading(true);
    setMessages((prevState) => [...prevState, message]);
    setLoading(false);
  };

  return (
    <div className="w-11/12 max-w-2xl h-full flex flex-col mt-3 gap-4">
      <div className="w-full flex flex-col gap-6 flex-1 mb-18">
        <Results
          classification={analysis?.label || "Unknown"}
          riskLevel="Low"
          confidenceScore={(analysis?.confidence || 0.0) * 100.0}
          processingTime={analysis?.processing_ms || 0.0}
          lesionROI={analysis?.roi_b64 || ""}
          recommendation={recommendation}
          recommendLoading={recommendLoading}
        />
        {messages.map((message, index) => (
          <ChatBubble key={index} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>
      {recommendError && (
        <p className="text-xs font-mono text-red-400">
          <TriangleAlert className="inline w-3 h-3 mb-1 mr-1" />
          {recommendError}
        </p>
      )}
      <ChatInput onSubmit={handleSubmit} loading={loading} />
    </div>
  );
};

export default Page;
