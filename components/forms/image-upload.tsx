"use client";

import Button from "@/components/ui/button";
import React, { useRef, useState } from "react";
import { ACCEPTED_TYPES, imageFileSchema } from "@/lib/schemas/image";
import { TriangleAlert } from "lucide-react";
import { formatFileSize } from "@/lib/utils";
import { X } from "lucide-react";

type ImageUploadProps = {
  onValidImage: (file: File | null) => void;
}

const ImageUpload = ({onValidImage}: ImageUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [fileInfo, setFileInfo] = useState<{ name: string; size: number } | null>(null);
  const [errors, setErrors] = useState<string>("");
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    setErrors("");
    onValidImage(null);

    const result = imageFileSchema.safeParse(file);

    if (!result.success) {
      setErrors(result.error.issues.map((e) => e.message).join(" "));
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    setFileInfo({ name: file.name, size: file.size })

    // Preprocess step for image quality goes here

    onValidImage(file);
  }

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = "";
  }

  const onDrop = (e: React.DragEvent) => {
    if (preview) {
      setIsDragging(false);
      return;
    }

    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file)
  };

  const clearFile = () => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setFileInfo(null);
    setErrors("");
    onValidImage(null);
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
      onClick={() => {if (!preview) inputRef.current?.click()}}
      className={`
        w-full h-50 sm:h-60
        border rounded-lg
        shadow-[inset_0_3px_6px_0_rgba(0,0,0,0.10)]
        transition-colors
        ${preview
              ? "border-stone-300 p-1"
              : `border-dashed cursor-pointer ${isDragging ? "border-blue-300 bg-blue-50" : "border-stone-500 bg-stone-100"}`
            }
      `}
    >
      <input
        type="file"
        ref={inputRef}
        accept={ACCEPTED_TYPES.join(',')}
        onChange={onChange}
        className="hidden"
      />
      {
        preview
          ? <div className="w-full h-full flex flex-col gap-1">
              {/*eslint-disable-next-line @next/next/no-img-element*/}
              <img src={preview} alt="Selected preview" className="flex-1 min-h-0 w-full object-cover rounded-sm"/>
              <div className="flex items-center justify-between px-2 py-1 border border-stone-300 rounded-sm shadow-[inset_0_3px_6px_0_rgba(131,131,131,0.24)]">
                <div className="flex flex-col">
                  <p className="text-sm">{fileInfo?.name}</p>
                  <p className="text-xs text-stone-500">{formatFileSize(fileInfo?.size)}</p>
                </div>
                <X className="w-5 h-5 cursor-pointer hover:text-black" onClick={(e) => { e.stopPropagation(); clearFile(); }}/>
              </div>
            </div>
          : <div className="w-full h-full flex flex-col items-center justify-center text-center px-4">
              <p className="text-base sm:text-xl">Choose an image or drag & drop it here</p>
              <p className="font-mono text-light text-stone-400 text-xs sm:text-sm">JPEG, PNG, HEIC, and WEBP formats, upto 10MB</p>
              <div className="flex gap-2 mt-3" onClick={(e) => e.stopPropagation()}>
                <Button variant="outline" size="sm" type="button">Take a Photo</Button>
                <Button variant="outline" size="sm" type="button" onClick={() => inputRef.current?.click()}>Browse Files</Button>
              </div>
              {errors && <p className="text-xs font-mono text-red-400 mt-3"><TriangleAlert className="inline w-3 h-3 mb-1 mr-1" />{errors}</p>}
            </div>
      }
    </div>
  );
};

export default ImageUpload;