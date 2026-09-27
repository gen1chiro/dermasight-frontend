import ConfidenceBar from "@/components/chat/confidence-bar";
import LogoLoader from "@/components/shared/logo-loader";
import { formatClassification } from "@/lib/utils";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

const cleanMarkdown = (text: string) =>
  text
    .replace(/^[-*_]{3,}\s*$/gm, "")
    .replace(/\n{3,}/g, "\n");

type ResultsProps = {
  classification: string;
  riskLevel: string;
  confidenceScore: number;
  processingTime: number;
  lesionROI: string;
  recommendation?: string;
  recommendLoading?: boolean;
}

const Results = ({ classification, riskLevel, confidenceScore, ...props }: ResultsProps) => {
  return (
    <>
      <div className="relative w-full aspect-video bg-stone-600 flex items-center justify-center text-white rounded-md">
        {
          props.lesionROI &&
          <Image
            src={ props.lesionROI }
            alt="Segmented skin lesion"
            fill
            className="object-contain"
            unoptimized
          />
        }
      </div>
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
