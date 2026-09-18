"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Results from "@/components/chat/results";
import ChatInput from "@/components/chat/chat-input";
import ChatBubble from "@/components/chat/chat-bubble";
import { AnalysisResult } from "@/lib/types";
import { useSessionStorage } from "@/hooks/use-session-storage";
import LogoLoader from "@/components/shared/logo-loader";

const Page = () => {
  const [messages, setMessages] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const params = useParams<{ sessionId: string }>();
  
  const { value: analysis, isLoaded } = useSessionStorage<AnalysisResult | null>(`dermasight-analysis-${params.sessionId}`, null);

  const handleSubmit = (message: string) => {
    setLoading(true);
    setMessages(prevState => [...prevState, message]);

    // Simulate loading
    setTimeout(() => {
      setLoading(false);
    }, 5000);

  }

  return (
    <div className="w-11/12 max-w-2xl h-full flex flex-col mt-3 gap-4">
      <div className="w-full flex flex-col gap-4 flex-1 mb-18">
        <Results classification={ analysis?.label || 'Unknown' } riskLevel="Low" confidenceScore={ (analysis?.confidence || 0.0) * 100.0 } processingTime={analysis?.processing_ms || 0.0} lesionROI={analysis?.roi_b64 || ''}/>
        {
          messages.map((message, index) => (
            <ChatBubble key={index} message={message}/>
          ))
        }
        {loading && <p className="text-xs text-stone-500 animate-pulse flex items-center gap-3"><LogoLoader/>Generating insights</p>}
      </div>
      <ChatInput onSubmit={handleSubmit} loading={loading}/>
    </div>
  );
};

export default Page;