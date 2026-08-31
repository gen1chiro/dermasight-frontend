"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Results from "@/components/chat/results";
import ChatInput from "@/components/chat/chat-input";
import ChatBubble from "@/components/chat/chat-bubble";
import { AnalysisResult } from "@/lib/types";
import { useSessionStorage } from "@/hooks/use-session-storage";

const Page = () => {
  const [messages, setMessages] = useState<string[]>([]);
  const params = useParams<{ sessionId: string }>();
  
  const { value: analysis, isLoaded } = useSessionStorage<AnalysisResult | null>(`dermasight-analysis-${params.sessionId}`, null);

  // NOTE: Add loading state 
  const handleSubmit = (message: string) => {
    setMessages(prevState => [...prevState, message]);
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
      </div>
      <ChatInput onSubmit={handleSubmit}/>
    </div>
  );
};

export default Page;