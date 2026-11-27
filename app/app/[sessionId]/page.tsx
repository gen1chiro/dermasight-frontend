"use client";

import { useState, useRef, useLayoutEffect } from "react";
import { useParams } from "next/navigation";
import { TriangleAlert } from "lucide-react";
import Results from "@/components/chat/results";
import ChatInput from "@/components/chat/chat-input";
import ChatBubble from "@/components/chat/chat-bubble";
import LogoLoader from "@/components/shared/logo-loader";
import { useSessionStorage } from "@/hooks/use-session-storage";
import { useDescription } from "@/hooks/use-description";
import { useChat } from "@/hooks/use-chat";
import type { AnalysisResult } from "@/lib/types";
import { originalPhotoKey } from "@/lib/original-photo-storage";
import Link from "next/link";
import SampleQueries from "@/components/chat/sample-queries";

const Page = () => {
  const [chatValue, setChatValue] = useState("");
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

  const { description, describeLoading, describeError } = useDescription(
    params.sessionId,
    analysis,
    isLoaded
  );

  const { messages, sendMessage, chatLoading, chatError, abortChat } = useChat(
    params.sessionId,
    analysis,
    description
  );

  useLayoutEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  if (!isLoaded) return <LogoLoader />;

  if (!analysis) {
    return (
      <div className="h-full w-11/12 max-w-2xl flex items-center justify-center">
        <div className="w-full bg-stone-100 border border-stone-300 rounded-sm p-3 shadow-[0_2px_4px_0_rgba(0,0,0,0.10)_inset]">
          <h1 className="text-3xl md:text-4xl font-serif">Session Has Been Deleted</h1>
          <p className="text-sm md:text-base">For your privacy, your photo is only stored in your browser for the duration of your session. Since it’s no longer available, please upload a new photo to start a <Link href="/app" className="underline hover:font-medium">new analysis.</Link></p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-11/12 max-w-4xl h-full flex flex-col mt-14 2xl:mt-4 gap-4">
      <div className="w-full flex flex-col gap-6 flex-1 mb-18 px-2">
        <Results
          classification={analysis?.label || "Unknown"}
          confidenceScore={(analysis?.confidence || 0.0)}
          processingTime={analysis?.processing_ms || 0.0}
          lesionROI={analysis?.roi_b64 || ""}
          originalPhoto={originalPhoto || ""}
          description={description}
          descriptionLoading={describeLoading}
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
        {(describeError || chatError) && (
          <p className="text-xs font-mono text-red-400 mt-2">
            <TriangleAlert className="inline w-3 h-3 mb-1 mr-1" />
            {describeError || chatError}
          </p>
        )}

      </div>
      <div ref={messagesEndRef} />
      {
        analysis.confidence > 0.87 && (
          <div className="w-full flex flex-col items-center justify-center gap-2 sticky bottom-0">
            <SampleQueries onSubmit={sendMessage} disabled={chatLoading || describeLoading}/>
            <ChatInput chatValue={chatValue} setChatValue={setChatValue} onSubmit={sendMessage} onAbort={abortChat} loading={chatLoading} />
          </div>
        )
      }
    </div>
  );
};

export default Page;
