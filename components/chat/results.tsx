"use client";

import ConfidenceBar from "@/components/chat/confidence-bar";
import LogoLoader from "@/components/shared/logo-loader";
import { formatClassification } from "@/lib/utils";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { cleanMarkdown } from "@/lib/utils";
import Button from "@/components/ui/button";
import { useState } from "react";

const photos = [
  { label: "Segmented Region", alt: "Segmented skin lesion" },
  { label: "Original Photo", alt: "Original photo" },
] as const;

type ResultsProps = {
  classification: string;
  riskLevel: string;
  confidenceScore: number;
  processingTime: number;
  lesionROI: string;
  originalPhoto: string;
  recommendation?: string;
  recommendLoading?: boolean;
}

const Results = ({ classification, riskLevel, confidenceScore, ...props }: ResultsProps) => {
  const [activePhoto, setActivePhoto] = useState(0);
  const [originalAspectRatio, setOriginalAspectRatio] = useState<string | null>(null);

  return (
    <>
      <div className={'relative w-full flex rounded-md flex-col gap-6'}>
        <div className={'w-full flex flex-col gap-3'}>
          <div className={'flex gap-1'}>
            {photos.map((photo, index) => (
              <Button
                key={photo.label}
                variant="ghost"
                type="button"
                className={activePhoto === index ? "bg-gray-400/20 text-blue-500" : undefined}
                onClick={() => setActivePhoto(index)}
              >
                {photo.label}
              </Button>
            ))}
          </div>
          <div
            className="relative w-full overflow-hidden bg-stone-600 text-white rounded-md"
            style={{ aspectRatio: originalAspectRatio ?? "16 / 9" }}
          >
            <div
              className="absolute inset-0 flex transition-transform duration-300 ease-in-out motion-reduce:transition-none"
              style={{ transform: `translateX(-${activePhoto * 100}%)` }}
            >
              {photos.map((photo, index) => {
                const imageSrc = index === 0 ? props.lesionROI : props.originalPhoto;

                return (
                  <div key={photo.label} className="relative h-full w-full shrink-0">
                    {imageSrc && (
                      <Image
                        src={imageSrc}
                        alt={photo.alt}
                        fill
                        className={index === 0 ? "object-fill" : "object-contain"}
                        onLoad={index === 1 ? (event) => {
                          const { naturalWidth, naturalHeight } = event.currentTarget;
                          if (naturalWidth && naturalHeight) {
                            setOriginalAspectRatio(`${naturalWidth} / ${naturalHeight}`);
                          }
                        } : undefined}
                        unoptimized
                      />
                    )}
                    {!imageSrc && index === 1 && (
                      <div className="flex h-full items-center justify-center text-sm text-white/80">
                        Original photo unavailable
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className={'absolute flex left-1/2 transform -translate-x-1/2 justify-center items-center py-px px-0.5 rounded-full bottom-5 bg-glass-black'}>
              {photos.map((photo, index) => (
                <button
                  key={photo.label}
                  type="button"
                  onClick={() => setActivePhoto(index)}
                  className="flex size-5 items-center justify-center rounded-full"
                >
                  <span className={`size-1.5 rounded-full ${activePhoto === index ? "bg-white" : "bg-white/50"}`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/*Divider*/}
        <div className={'w-full h-0.5 bg-gray-300/20'}/>

        <div className="flex flex-col sm:flex-row items-start justify-between w-full gap-2 sm:gap-0">
          <div className="flex flex-col items-start">
            <p className="font-mono text-xs text-stone-500">Predicted Class</p>
            <h1 className="text-2xl">{ formatClassification(classification) }</h1>
          </div>
          <div className="flex flex-col items-start">
            <p className="font-mono text-xs text-stone-500">Risk Level</p>
            <h1 className="text-2xl">{riskLevel}</h1>
          </div>
          <div className="flex flex-col items-start">
            <p className="font-mono text-xs text-stone-500">Confidence Score</p>
            <h1 className="text-2xl">{confidenceScore}%</h1>
          </div>
        </div>
        <ConfidenceBar confidenceScore={confidenceScore} />
      </div>
      <div>
        <p className="font-mono text-xs text-stone-500">Recommendations</p>
        {props.recommendLoading && !props.recommendation && (
          <div className="flex items-center gap-3 mt-2">
            <LogoLoader />
            <p className="text-xs text-stone-500 animate-pulse">Generating recommendations</p>
          </div>
        )}
        {props.recommendation && (
          <div className="prose prose-sm prose-stone max-w-none mt-2 font-sans text-sm sm:text-base">
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>{cleanMarkdown(props.recommendation)}</ReactMarkdown>
          </div>
        )}
        {props.recommendLoading && props.recommendation && (
          <div className="flex items-center gap-3 mt-2">
            <LogoLoader />
          </div>
        )}
      </div>
    </>
  );
};

export default Results;
