"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";

type ReportPhotosProps = {
  originalPhoto: string;
  lesionROI: string;
};

export default function ReportPhotos({ originalPhoto, lesionROI }: ReportPhotosProps) {
  const [originalRatio, setOriginalRatio] = useState(16 / 9);
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  return (
    <section className="break-inside-avoid">
      <h2 className="mb-3 text-base font-semibold">Image comparison</h2>
      <div className="grid grid-cols-2 gap-3 sm:gap-6 print:gap-6">
        {[
          { label: "Original photo", src: originalPhoto, original: true },
          { label: "Segmented lesion", src: lesionROI, original: false },
        ].map(({ label, src, original }) => (
          <figure key={label} className="min-w-0">
            <div className="flex h-52 items-center justify-center border border-stone-300 bg-stone-50 [--photo-height:192px] print:h-32 print:[--photo-height:120px]">
              {src && !failed[label] ? (
                <div
                  className="relative max-h-full w-full"
                  style={{ aspectRatio: originalRatio, maxWidth: "calc(var(--photo-height) * var(--photo-ratio))", "--photo-ratio": originalRatio } as CSSProperties}
                >
                  <Image
                    src={src}
                    alt={label}
                    fill
                    unoptimized
                    loading="eager"
                    className={original ? "object-contain" : "object-fill"}
                    onLoad={original ? (event) => {
                      const { naturalWidth, naturalHeight } = event.currentTarget;
                      if (naturalWidth && naturalHeight) setOriginalRatio(naturalWidth / naturalHeight);
                    } : undefined}
                    onError={() => setFailed((previous) => ({ ...previous, [label]: true }))}
                  />
                </div>
              ) : (
                <p className="px-3 text-center text-xs text-stone-500">{label} unavailable</p>
              )}
            </div>
            <figcaption className="mt-2 text-sm font-medium print:mt-1 print:text-[9pt]">{label}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-2 text-xs leading-relaxed text-stone-500">
        Images have different source resolutions. The segmented image is resized to the original photo’s proportions for comparison, consistent with the results view. Images are not to scale and must not be used to measure the lesion.
      </p>
    </section>
  );
}
