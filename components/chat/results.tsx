import ConfidenceBar from "@/components/chat/confidence-bar";
import Image from "next/image";

type ResultsProps = {
  classification: string;
  riskLevel: string;
  confidenceScore: number;
  processingTime: number;
  lesionROI: string;
}

const formatClassification = (classification: string) => 
    classification
      .replaceAll('-', ' ')
      .toLowerCase()
      .split(' ')
      .map(word => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
      .join(' ');

const Results = ({ classification, riskLevel, confidenceScore, ...props }: ResultsProps) => {
  return (
    <>
      <div className="relative w-full aspect-video bg-stone-600 flex items-center justify-center text-white rounded-md">
        <Image
          src={ props.lesionROI }
          alt="Segmented skin lesion"
          fill
          className="object-contain"
          unoptimized
        />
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
        <div className="flex flex-col">
          <h1 className="text-xl sm:text-2xl">What This Means</h1>
          <p className="text-sm sm:text-base">This appears to be a common mole with regular borders and consistent coloring, typically considered non-cancerous.</p>
        </div>
        <div className="flex flex-col mt-2">
          <h1 className="text-xl sm:text-2xl">Recommended Next Steps</h1>
          <ul className="list-disc list-inside text-sm sm:text-base">
            <li>Continue routine self-monitoring for any changes in size, shape, or color</li>
            <li>Take a photo every few months to track changes over time</li>
            <li>Schedule a routine skin check at your next annual physical</li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Results;