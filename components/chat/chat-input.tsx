"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowUp, SquareIcon } from "lucide-react";
import FollowUpForm from "@/components/forms/follow-up-form";
import FollowUpQuery from "@/components/chat/follow-up-query";

type ChatInputProps = {
  chatValue: string;
  setChatValue: React.Dispatch<React.SetStateAction<string>>;
  onSubmit: (message: string) => void;
  onAbort: () => void;
  loading: boolean;
};

const ChatInput = ({ chatValue, setChatValue, onSubmit, onAbort, loading }: ChatInputProps) => {
  const [showFollowUpQuery, setShowFollowUpQuery] = useState(false);
  const [showFollowUpForm, setShowFollowUpForm] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    const maxHeight = 240;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`;
  }, [chatValue]);

  const handleSubmit = () => {
    if (!chatValue.trim()) return;
    onSubmit(chatValue)
    setChatValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex flex-col w-full pb-1 rounded-t-lg bg-[linear-gradient(180deg,transparent_0%,transparent_75%,lab(82_-4.92_-22.56)_75%,lab(82_-4.92_-22.56)_100%)]">
      { showFollowUpQuery && <FollowUpQuery setShowFollowUpForm={setShowFollowUpForm} setShowFollowUpQuery={setShowFollowUpQuery}/> }
      { showFollowUpForm && <FollowUpForm setShowFollowUpForm={setShowFollowUpForm}/> }
      <div className="flex flex-col items-end w-full rounded-lg p-2 bg-white border border-stone-300 shadow-[0_3px_6px_0_rgba(0,0,0,0.10)_inset]">
        <textarea
          ref={textareaRef}
          value={chatValue}
          onChange={(e) => setChatValue(e.target.value)}
          rows={1}
          onKeyDown={handleKeyDown}
          className="w-full shrink-0 resize-none outline-none min-h-16 overflow-y-auto"
          placeholder="Ask DermaSight about the lesion...."
        />
        <div className="flex justify-between w-full">
          <p className="mt-auto text-slate-400 text-sm">{chatValue.length} / 1000</p>
          <button
            onClick={loading ? onAbort : handleSubmit}
            disabled={!chatValue.trim() && !loading}
            className={`rounded-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white shadow-inner-white transition-colors duration-200 ${loading ? 'p-2' :  'p-1'}`}
          >
            {loading ? <SquareIcon className="h-3 w-3 fill-white" /> : <ArrowUp className="h-5 w-5"/>}
          </button>
        </div>
      </div>
      <p className="w-full text-[8px] md:text-sm font-mono text-stone-500 px-1 py-2 text-center font-medium">DermaSight is not a medical diagnosis. Please consult a licensed dermatologist for professional evaluation.</p>
    </div>
  );
};

export default ChatInput;