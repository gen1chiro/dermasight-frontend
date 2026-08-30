import Results from "@/components/chat/results";

const Page = () => {
  return (
    <div className="w-11/12 max-w-2xl h-full flex flex-col mt-3 gap-4">
      <Results classification='Melanocytic Nevus (Mole)' riskLevel="Low" confidenceScore={97}/>
    </div>
  );
};

export default Page;