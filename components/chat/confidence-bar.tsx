
type ConfidenceBarProps = {
  confidenceScore: number;
};

const ConfidenceBar = ({ confidenceScore }: ConfidenceBarProps) => {
  return (
    <div className="w-full rounded-full min-h-[6px] bg-stone-200">
      <div
        className="h-full rounded-full relative bg-[linear-gradient(90deg,#60A5FA_0%,#4378D8_48.08%,#1E40AF_100%)]"
        style={{ width: `${confidenceScore}%` }}
      >
        <div className="absolute right-0 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-white border border-stone-300"/>
      </div>
    </div>
  );
};

export default ConfidenceBar;