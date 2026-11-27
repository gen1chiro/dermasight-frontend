"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Printer } from "lucide-react";
import Button from "@/components/ui/button";
import AnalysisReport from "@/components/report/analysis-report";
import { useSessionStorage } from "@/hooks/use-session-storage";
import { originalPhotoKey } from "@/lib/original-photo-storage";
import type { AnalysisResult } from "@/lib/types";

export default function ReportPreview() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const { value: analysis, isLoaded } = useSessionStorage<AnalysisResult | null>(`dermasight-analysis-${sessionId}`, null);
  const { value: originalPhoto } = useSessionStorage<string | null>(originalPhotoKey(sessionId), null);
  const { value: description } = useSessionStorage<string | null>(`dermasight-description-${sessionId}`, null);
  const [printing, setPrinting] = useState(false);
  const [printError, setPrintError] = useState<string | null>(null);
  const reportRef = useRef<HTMLDivElement>(null);
  const validAnalysis = analysis && typeof analysis.label === "string" && analysis.label.trim();
  const threshold = 0.87;
  const isLowConfidence = !!analysis && !(Number.isFinite(analysis.confidence) && analysis.confidence >= threshold);

  const printReport = async () => {
    setPrinting(true);
    setPrintError(null);
    try {
      await document.fonts.ready;
      await Promise.all(Array.from(reportRef.current?.querySelectorAll("img") ?? []).map((image) => image.decode().catch(() => undefined)));
      // Allow image load handlers to apply the original photo's aspect ratio before printing.
      await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      window.print();
    } catch {
      setPrintError("The print dialog could not open. Please try your browser’s Print command.");
    } finally {
      setPrinting(false);
    }
  };

  return (
    <main className="min-h-dvh app-gradient px-4 py-6 font-sans text-stone-700 sm:py-8 print:min-h-0 print:bg-white print:p-0">
      <div className="mx-auto mb-6 flex max-w-[210mm] flex-wrap items-start justify-between gap-4 print:hidden">
        <div>
          <Link href={`/app/${encodeURIComponent(sessionId)}`} className="inline-flex items-center gap-1 text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
            <ArrowLeft className="size-4" /> Back to results
          </Link>
          <h1 className="mt-3 text-xl font-medium">Report preview</h1>
          <p className="mt-1 max-w-md text-sm text-stone-500">Choose “Save as PDF” in the print dialog. Use A4 paper at 100% scale and turn off browser headers and footers.</p>
        </div>
        <Button type="button" variant="secondary" onClick={printReport} disabled={!isLoaded || !validAnalysis || isLowConfidence || printing} className="gap-2">
          <Printer className="size-4" />{printing ? "Preparing report…" : "Print / Save PDF"}
        </Button>
        {printError && <p className="w-full text-sm text-red-700">{printError}</p>}
      </div>
      {!isLoaded ? (
        <p className="mx-auto max-w-[210mm] py-12 text-center">Loading report…</p>
      ) : !validAnalysis ? (
        <section className="mx-auto max-w-[210mm] border border-stone-300 bg-white p-8">
          <h2 className="text-xl font-medium">This session is unavailable</h2>
          <p className="mb-5 mt-2 text-sm text-stone-500">Reports use the analysis stored in this browser tab. Return to the tab where you analyzed the photo, or start a new analysis.</p>
          <Button asChild><Link href="/app">Analyze a photo</Link></Button>
        </section>
      ) : isLowConfidence ? (
        <section className="mx-auto max-w-[210mm] border border-stone-300 bg-white p-8">
          <h2 className="text-xl font-medium">Prediction withheld</h2>
          <p className="mb-5 mt-2 text-sm text-stone-500">Analysis confidence does not meet the minimum threshold of 87%, so a report cannot be exported. Return to the results or start a new analysis.</p>
          <Button asChild><Link href="/app">Analyze a photo</Link></Button>
        </section>
      ) : (
        <div className="overflow-x-auto print:overflow-visible">
          <div ref={reportRef} className="mx-auto w-[210mm] bg-white p-[10mm] print:w-auto print:p-0">
            <AnalysisReport
              analysis={analysis!}
              originalPhoto={typeof originalPhoto === "string" ? originalPhoto : ""}
              description={typeof description === "string" ? description : ""}
            />
          </div>
        </div>
      )}
    </main>
  );
}
