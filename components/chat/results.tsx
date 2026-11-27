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
import Link from "next/link";
import { CONFIDENCE_THRESHOLD } from "@/lib/constants";

const photos = [
  { label: "Segmented Region", alt: "Segmented skin lesion" },
  { label: "Original Photo", alt: "Original photo" },
] as const;

type ResultsProps = {
  classification: string;
  confidenceScore: number;
  processingTime: number;
  lesionROI: string;
  originalPhoto: string;
  description?: string;
  descriptionLoading?: boolean;
}

const Results = ({ classification, confidenceScore, ...props }: ResultsProps) => {
  const [activePhoto, setActivePhoto] = useState(0);
  const [originalAspectRatio, setOriginalAspectRatio] = useState<string | null>(null);
  const isLowConfidence = confidenceScore < CONFIDENCE_THRESHOLD;
  const confidenceScoreWhole = confidenceScore * 100.0;

  return (
    <>
      <div className='relative w-full flex rounded-md flex-col gap-4'>
        <div className='w-full flex flex-col items-start gap-3'>
          <div
            className="relative w-full overflow-hidden bg-stone-600 text-white rounded-md"
            style={{ aspectRatio: originalAspectRatio ?? "16 / 9" }}
          >
            <div className='absolute top-2 left-2 flex gap-1 bg-stone-100 border border-stone-200 p-1 rounded-sm shadow-[0_2px_4px_0_rgba(0,0,0,0.10)_inset] z-10'>
              {photos.map((photo, index) => (
                <Button
                  key={photo.label}
                  variant={activePhoto === index ? "secondary" : "ghost"}
                  type="button"
                  onClick={() => setActivePhoto(index)}
                  size='sm'
                >
                  {photo.label}
                </Button>
              ))}
            </div>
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

        <div className="flex flex-col items-start justify-start w-full gap-4 bg-stone-100 p-3 rounded-md border border-stone-200 shadow-[0_2px_4px_0_rgba(0,0,0,0.10)_inset]">
          <div className="flex flex-col items-start">
            <p className="font-mono text-xs md:text-sm text-stone-500">Predicted Class</p>
            <h1 className="text-2xl md:text-3xl">{ isLowConfidence ? "Prediction Withheld" : formatClassification(classification) }</h1>
            { isLowConfidence && <p className="text xs md:text-sm text-stone-500">Analysis confidence does not meet the predefined threshold.</p> }
          </div>
          <div className="flex flex-col items-start w-full">
            <p className="font-mono text-xs md:text-sm text-stone-500">Model Confidence Score</p>
            <h1 className="text-2xl md:text-3xl mb-2">{(Math.floor(confidenceScoreWhole * 100) / 100).toFixed(2)}%</h1>
            <ConfidenceBar confidenceScore={confidenceScoreWhole} />
          </div>
        </div>
      </div>
      {isLowConfidence ? (
        <p className="text-xs text-stone-700 md:text-sm">
          The AI analyzed the image, but its confidence was below the threshold to accept the prediction. 
          The app withheld the predicted condition and skipped the description. 
          A low confidence score does not tell you whether the skin concern is serious. 
          Please have your skin lesion assessed by a board-certified dermatologist.
        </p>
        ):(
        <div>
          <p className="font-mono text-xs text-stone-500">Description</p>
          {props.descriptionLoading && !props.description && (
            <div className="flex items-center gap-3 mt-2">
              <LogoLoader />
              <p className="text-xs text-stone-500 animate-pulse">Generating description</p>
            </div>
          )}
          {props.description && (
            <div className="prose prose-sm prose-stone max-w-none mt-2 font-sans text-sm sm:text-base marker:text-stone-700 [&_blockquote_p:first-of-type]:before:content-none [&_blockquote_p:last-of-type]:after:content-none">
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]} 
                rehypePlugins={[rehypeRaw]}
                components={{
                  a: ({ href, children }) => (
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      {children}
                    </a>
                  )
                }}
              >
                {cleanMarkdown(props.description)}
              </ReactMarkdown>
            </div>
          )}
          {props.descriptionLoading && props.description && (
            <div className="flex items-center gap-3 mt-2">
              <LogoLoader />
            </div>
          )}
        </div>
      )}
      {
        isLowConfidence &&
          <div className="w-full py-2 flex justify-end">
            <Button variant="secondary" size="sm" asChild>
              <Link href="/app">Analyze Another Image</Link>
            </Button>
          </div>
      }
    </>
  );
};

export default Results;
