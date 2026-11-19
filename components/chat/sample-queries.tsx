import React, { useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { sampleQueries } from "@/lib/data";

type SampleQueryProps = {
  onSubmit: (message: string) => void;
  disabled?: boolean;
}

const SampleQueries = ({ onSubmit, disabled = false }: SampleQueryProps) => {
  const [open, setOpen] = useState(false);

  const onSelect = (prompt: string) => {
    setOpen(false);
    onSubmit(prompt);
  }

  return (
    <div className="w-full flex flex-col items-end">
      <div
        id="sample-queries"
        aria-hidden={!open}
        inert={!open}
        className={`grid w-full transition-all duration-200 ease-in-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden w-full">
          <div className="w-full flex flex-col items-end justify-start gap-2 pb-2">
            {sampleQueries.map((query) => {
              return (
                <button
                  key={query.id}
                  type="button"
                  onClick={() => onSelect(query.prompt)}
                  disabled={disabled}
                  className="px-4 py-1 rounded-full text-sm transition-colors border bg-neutral-50 shadow-[0_2px_4px_0_rgba(0,0,0,0.15),0_1px_4px_0px_rgba(131,131,131,0.24)_inset] border-stone-300 hover:bg-neutral-100 disabled:opacity-50"
                >
                  {query.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        disabled={disabled}
        aria-expanded={open}
        aria-controls="sample-queries"
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm transition-colors border bg-neutral-50 shadow-[0_2px_4px_0_rgba(0,0,0,0.15),0_1px_4px_0px_rgba(131,131,131,0.24)_inset] border-stone-300 hover:bg-neutral-100 disabled:opacity-50"
      >
        <Sparkles className="w-3.5 h-3.5" />
        Suggestions
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
};

export default SampleQueries;
