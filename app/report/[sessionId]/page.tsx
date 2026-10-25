import ReportPreview from "@/components/report/report-preview";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DermaSight - Analysis report",
};

export default function Page() {
  return <ReportPreview />;
}
