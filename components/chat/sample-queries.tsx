import React, {useState} from 'react';
import { sampleQueries } from "@/lib/data";

type SampleQueryProps = {
  chatValue: string;
  setChatValue: React.Dispatch<React.SetStateAction<string>>;
}

const SampleQueries = ({chatValue, setChatValue}: SampleQueryProps) => {
  const [activeQueryId, setActiveQueryId] = useState<number | null>(null);

  const onSelect = (queryId: number, prompt: string) => {
    setChatValue(prompt);
    setActiveQueryId(queryId);
  }

  return (
    <div className="w-full flex items-center justify-start gap-2 flex-wrap">
      {sampleQueries.map((query) => {
        const isActive = activeQueryId === query.id && query.prompt === chatValue;

        return (
          <button
            key={query.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(query.id, query.prompt)}
            className={`px-4 py-1 rounded-full text-sm transition-colors border bg-neutral-50 shadow-[0_2px_4px_0_rgba(0,0,0,0.15),0_1px_4px_0px_rgba(131,131,131,0.24)_inset] ${
              isActive
                ? "border-[#4378D8]"
                : "border-[#4d4d4d]/40 hover:bg-neutral-100"
            }`}
          >
            {query.label}
          </button>
        );
      })}
    </div>
  );
};

export default SampleQueries;