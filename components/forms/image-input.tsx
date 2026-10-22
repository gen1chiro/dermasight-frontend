"use client";

import Button from "@/components/ui/button";
import React, { useRef, useState } from "react";
import { ACCEPTED_TYPES } from "@/lib/schemas/image";
import { TriangleAlert } from "lucide-react";
import { formatFileSize } from "@/lib/utils";
import { X } from "lucide-react";
import Spinner from "@/components/shared/spinner";

type ImageInputProps = {
  onFileSelect: (file: File) => void;
  onTakePhoto: () => void;
  preview?: string | null;
  fileInfo?: { name: string; size: number } | null;
  errors?: string;
  clearFile: () => void;
  loading: boolean;
  consentAccepted: boolean;
  onRequestConsent: () => void;
}

const ImageInput = ({ onFileSelect, onTakePhoto, preview, fileInfo, errors, clearFile, loading, consentAccepted, onRequestConsent}: ImageInputProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const consentBlocked = !consentAccepted;

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && !consentBlocked) onFileSelect(file);
    e.target.value = "";
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    if (preview || loading || consentBlocked) return;

    const file = e.dataTransfer.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        if (!consentBlocked) setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
      onClick={() => {if (!preview && !loading && !consentBlocked) inputRef.current?.click()}}
      className={`
        w-full h-auto
        rounded-lg
        shadow-[inset_0_3px_6px_0_rgba(0,0,0,0.10)]
        transition-colors
        ${preview
              ? "border border-solid border-stone-300 p-1"
              : loading
                ? "border border-solid border-blue-400 animate-pulse bg-stone-100"
                : consentBlocked
                  ? "border border-dashed cursor-not-allowed border-stone-300 bg-stone-100"
                  : `border border-dashed cursor-pointer ${isDragging ? "border-blue-300 bg-blue-50" : "border-stone-500 bg-stone-100"}`
            }
      `}
    >
      {/*File upload*/}
      <input
        type="file"
        ref={inputRef}
        accept={ACCEPTED_TYPES.join(',')}
        onChange={onChange}
        className="hidden"
        disabled={loading || consentBlocked}
      />

      {
        preview
          ? <div className="w-full h-full flex flex-col items-center gap-1">
              {/*eslint-disable-next-line @next/next/no-img-element*/}
              <img src={preview} alt="Selected preview" className="w-full flex-1 min-h-0 object-cover rounded-sm"/>
              <div className="flex items-center justify-between w-full px-2 py-1 border border-stone-300 rounded-sm shadow-[inset_0_3px_6px_0_rgba(131,131,131,0.24)]">
                <div className="flex flex-col">
                  <p className="text-sm">{fileInfo?.name}</p>
                  <p className="text-xs text-stone-500">{formatFileSize(fileInfo?.size)}</p>
                </div>
                <X className="w-5 h-5 cursor-pointer hover:text-black" onClick={(e) => { e.stopPropagation(); clearFile(); }}/>
              </div>
            </div>
          : loading
            ? <div className="w-full h-full flex flex-col items-center justify-center text-center px-4 py-14 sm:py-23">
                <Spinner />
                <p className="text-sm text-stone-500 mt-3">Checking image quality...</p>
              </div>
            : <div className="w-full h-full flex flex-col items-center justify-center text-center px-4 py-14 sm:py-18">
                {consentBlocked
                  ? <>
                      <p className="text-base sm:text-xl">
                        Please agree to the{" "}
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); onRequestConsent(); }}
                          className="underline text-stone-800 hover:text-black cursor-pointer"
                        >
                          consent
                        </button>{" "}
                        to upload images
                      </p>
                      <p className="font-mono text-light text-stone-400 text-xs sm:text-sm mt-1">Camera and file uploads are disabled until you agree. You can use the example images below.</p>
                    </>
                  : <>
                      <p className="text-base sm:text-xl">Choose an image or drag &amp; drop it here</p>
                      <p className="font-mono text-light text-stone-400 text-xs sm:text-sm">JPEG, PNG, HEIC, and WEBP formats, upto 10MB</p>
                    </>
                }
                <div className="flex gap-2 mt-3" onClick={(e) => e.stopPropagation()}>
                  <Button variant="outline" size="sm" type="button" onClick={onTakePhoto} disabled={consentBlocked}>Take a Photo</Button>
                  <Button variant="outline" size="sm" type="button" onClick={() => inputRef.current?.click()} disabled={consentBlocked}>Browse Files</Button>
                </div>
                {errors && <p className="text-xs font-mono text-red-400 mt-3"><TriangleAlert className="inline w-3 h-3 mb-1 mr-1" />{errors}</p>}
              </div>
      }
    </div>
  );
};

export default ImageInput;