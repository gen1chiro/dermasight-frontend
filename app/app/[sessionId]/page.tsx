"use client";

import { useState } from "react";
import Results from "@/components/chat/results";
import ChatInput from "@/components/chat/chat-input";
import ChatBubble from "@/components/chat/chat-bubble";

const Page = () => {
  const [messages, setMessages] = useState<string[]>([]);

  const handleSubmit = (message: string) => {
    setMessages(prevState => [...prevState, message]);
  }

  return (
    <div className="w-11/12 max-w-2xl h-full flex flex-col mt-3 gap-4">
      <div className="w-full flex flex-col gap-4 flex-1 mb-18">
        <Results classification='Melanocytic Nevus (Mole)' riskLevel="Low" confidenceScore={97}/>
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