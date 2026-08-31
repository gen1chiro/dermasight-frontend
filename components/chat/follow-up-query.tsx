import {Info} from "lucide-react";

type FollowUpQueryProps = {
  setShowFollowUpForm: (show: boolean) => void;
  setShowFollowUpQuery: (show: boolean) => void;
}

const FollowUpQuery = ({ setShowFollowUpForm, setShowFollowUpQuery }: FollowUpQueryProps) => {

  const handleContinue = () => {
    setShowFollowUpForm(true);
    setShowFollowUpQuery(false);
  }

  const handleSkip = () => {
    setShowFollowUpQuery(false);
  }

  return (
    <div className="flex items-center justify-between gap-2 w-full bg-white border border-stone-300 shadow-[0_3px_6px_0_rgba(0,0,0,0.10)_inset] rounded-lg text-stone-500 text-xs sm:text-sm px-3 py-2">
      <div className="flex gap-2 items-center">
        <Info className="w-4 h-4"/>
        <h1>Answer follow-up questions to improve the analysis accuracy.</h1>
      </div>
      <div className="flex gap-2">
        <button onClick={handleContinue} className="hover:underline decoration-dotted hover:text-stone-700">Continue</button>
        <button onClick={handleSkip} className="hover:underline decoration-dotted hover:text-stone-700">Skip</button>
      </div>
    </div>
  );
};

export default FollowUpQuery;