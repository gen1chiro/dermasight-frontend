"use client";

import { useState } from "react";
import ConsentModal from "@/components/forms/consent-modal";
import ImageUploadForm from "@/components/forms/image-upload-form";

type ConsentGateProps = {
  initialConsent?: string;
};

const ConsentGate = ({ initialConsent }: ConsentGateProps) => {
  const [consent, setConsent] = useState<string | undefined>(initialConsent);
  const [modalOpen, setModalOpen] = useState(!initialConsent);

  const consentAccepted = consent === "accepted";

  const handleChoose = (value: "accepted" | "rejected") => {
    setConsent(value);
    setModalOpen(false);
  };

  return (
    <>
      <ImageUploadForm consentAccepted={consentAccepted} onRequestConsent={() => setModalOpen(true)} />
      {modalOpen && <ConsentModal onChoose={handleChoose} />}
    </>
  );
};

export default ConsentGate;
