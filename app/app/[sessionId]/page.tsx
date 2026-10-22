"use client";

import { useRef, useLayoutEffect } from "react";
import { useParams } from "next/navigation";
import { TriangleAlert } from "lucide-react";
import Results from "@/components/chat/results";
import ChatInput from "@/components/chat/chat-input";
import ChatBubble from "@/components/chat/chat-bubble";
import LogoLoader from "@/components/shared/logo-loader";
import { useSessionStorage } from "@/hooks/use-session-storage";
import { useRecommendation } from "@/hooks/use-recommendation";
import { useChat } from "@/hooks/use-chat";
import type { AnalysisResult } from "@/lib/types";
import { originalPhotoKey } from "@/lib/original-photo-storage";

const Page = () => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const params = useParams<{ sessionId: string }>();
  const { value: originalPhoto } = useSessionStorage<string | null>(
    originalPhotoKey(params.sessionId),
    null
  );

  const { value: analysis, isLoaded } = useSessionStorage<AnalysisResult | null>(
    `dermasight-analysis-${params.sessionId}`,
    null
  );

  const { recommendation, recommendLoading, recommendError } = useRecommendation(
    params.sessionId,
    analysis,
    isLoaded
  );

  const { messages, sendMessage, chatLoading, chatError, abortChat } = useChat(
    params.sessionId,
    analysis,
    recommendation
  );

  useLayoutEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  return (
    <div className="w-11/12 max-w-4xl h-full flex flex-col 2xl:mt-6 mt-20 gap-4">
      <div className="w-full flex flex-col gap-6 flex-1 mb-18">
        <Results
          classification={analysis?.label || "Unknown"}
          riskLevel="Low"
          confidenceScore={(analysis?.confidence || 0.0) * 100.0}
          processingTime={analysis?.processing_ms || 0.0}
          lesionROI={analysis?.roi_b64 || ""}
          originalPhoto={originalPhoto || ""}
          recommendation={recommendation}
          recommendLoading={recommendLoading}
        />
        {messages.map((message, index) => (
          <ChatBubble key={index} role={message.role} content={message.content} />
        ))}
        {chatLoading && messages[messages.length - 1]?.content === "" && (
          <div className="flex items-center gap-3 mt-2">
            <LogoLoader />
            <p className="text-xs text-stone-500 animate-pulse">Generating response</p>
          </div>
        )}
        {chatLoading && messages[messages.length - 1]?.content !== "" && (
          <div className="flex items-center gap-3 mt-2">
            <LogoLoader />
          </div>
        )}
        {(recommendError || chatError) && (
          <p className="text-xs font-mono text-red-400 mt-2">
            <TriangleAlert className="inline w-3 h-3 mb-1 mr-1" />
            {recommendError || chatError}
          </p>
        )}
      </div>
      <div ref={messagesEndRef} />
      <ChatInput onSubmit={sendMessage} onAbort={abortChat} loading={chatLoading} />
    </div>
  );
};

export default Page;
