import ConfidenceBar from "@/components/chat/confidence-bar";

type ResultsProps = {
  classification: string;
  riskLevel: string;
  confidenceScore: number;
}

const Results = ({ classification, riskLevel, confidenceScore }: ResultsProps) => {
  return (
    <>
      <div className="w-full aspect-video bg-stone-600 flex items-center justify-center text-white rounded-md">
        [RESULT IMAGE]
      </div>
      <div className="flex flex-col sm:flex-row items-start justify-between w-full gap-2 sm:gap-0">
        <div className="flex flex-col items-start">
          <p className="font-mono text-xs text-stone-500">Predicted Class</p>
          <h1 className="text-2xl">{classification}</h1>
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
      <div className="flex-1 mb-18">
        <p className="font-mono text-xs text-stone-500">Recommendations</p>
        <div className="flex flex-col">
          <h1 className="text-2xl">What This Means</h1>
          <p>This appears to be a common mole with regular borders and consistent coloring, typically considered non-cancerous.</p>
        </div>
        <div className="flex flex-col mt-2">
          <h1 className="text-2xl">Recommended Next Steps</h1>
          <ul className="list-disc list-inside">
            <li>Continue routine self-monitoring for any changes in size, shape, or color</li>
            <li>Take a photo every few months to track changes over time</li>
            <li>Schedule a routine skin check at your next annual physical</li>
          </ul>
        </div>
        <div className="flex flex-col mt-2">
          <h1 className="text-2xl">Recommended Next Steps</h1>
          <ul className="list-disc list-inside">
            <li>Continue routine self-monitoring for any changes in size, shape, or color</li>
            <li>Take a photo every few months to track changes over time</li>
            <li>Schedule a routine skin check at your next annual physical</li>
          </ul>
        </div>
        <div className="flex flex-col mt-2">
          <h1 className="text-2xl">Recommended Next Steps</h1>
          <ul className="list-disc list-inside">
            <li>Continue routine self-monitoring for any changes in size, shape, or color</li>
            <li>Take a photo every few months to track changes over time</li>
            <li>Schedule a routine skin check at your next annual physical</li>
          </ul>
        </div>
        <div className="flex flex-col mt-2">
          <h1 className="text-2xl">Recommended Next Steps</h1>
          <ul className="list-disc list-inside">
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