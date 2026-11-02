"use client";

import Button from "@/components/ui/button";
import { consentData } from "@/lib/data";

type ConsentModalProps = {
  onChoose: (value: "accepted" | "rejected") => void;
};

const ConsentModal = ({ onChoose }: ConsentModalProps) => {
  const choose = (value: "accepted" | "rejected") => {
    const oneWeek = 60 * 60 * 24 * 7;
    document.cookie = `consent=${value}; max-age=${oneWeek}; path=/; SameSite=Lax`;
    onChoose(value);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div role="dialog" aria-modal="true" className="w-full max-w-2xl max-h-[90dvh] rounded-sm bg-white py-2 px-3 flex flex-col gap-2">
        <h1 className="text-lg font-medium">{ consentData.title }</h1>
        <p className="text-base mb-2">
          Please read the following carefully before deciding to take part.
          You may ask the researchers about anything that is unclear.
        </p>
        <div className="w-full flex-1 min-h-0 overflow-y-auto bg-stone-100 rounded-sm p-2 flex flex-col gap-3">
          {
            consentData.sections.map(section => (
              <div key={section.heading} className="flex flex-col">
                <h2 className="text-base font-medium">{section.heading}</h2>
                <p className="text-sm">{section.body}</p>
              </div>
            ))
          }
        </div>
        <p className="text-xs text-stone-500 my-4">
          By selecting “Accept,” you confirm that you are 18 or older and
          voluntarily agree to participate.
        </p>
        <div className="flex gap-2 w-full">
          <Button onClick={() => choose("rejected")} variant="outline" size="sm" className="w-full">
            Reject
          </Button>
          <Button onClick={() => choose("accepted")} variant="primary" size="sm" className="w-full">
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConsentModal;
