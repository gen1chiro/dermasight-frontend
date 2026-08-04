import Eyebrow from "@/components/shared/eyebrow";
import ProcessTile from "@/components/sections/process/process-tile";
import { processSteps } from "@/lib/landing-data";

const Process = () => {
  return (
    <section className="flex flex-col gap-10 w-11/12 max-w-7xl text-stone-700">
      <div className="w-full">
        <div className="w-full flex flex-col items-start justify-start gap-2 lg:flex-row lg:items-end">
          <div className="flex flex-col items-start gap-1">
            <Eyebrow text="The Process"/>
            <h1 className="font-serif text-4xl lg:text-5xl">How Dermasight Works</h1>
          </div>
          <div className="flex-1 text-base xl:text-lg font-sans lg:text-right">
            <p className="hidden sm:block">Dermasight combines image analysis with deep learning to assess</p>
            <p className="hidden sm:block">skin lesions in seconds — helping you make more informed decisions</p>
            <p className="sm:hidden">Dermasight combines image analysis with deep learning to assess skin lesions in seconds — helping you make more informed decisions</p>
          </div>
        </div>
      </div>
      <div className="relative w-full h-1 md:h-[6px] rounded-full bg-[linear-gradient(90deg,#D2E8FF_0%,#60A5FA_50%,#4378D8_75%,#1E40AF_100%)]">
        <div className="h-3 w-3 md:h-4 md:w-4 rounded-full border border-stone-300 bg-white absolute right-0 top-1/2 -translate-y-1/2" />
      </div>
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-4">
        {
          processSteps.map(({id, header, description}) => (
            <ProcessTile key={id} id={id} header={header} description={description} />
          ))
        }
      </div>
    </section>
  );
};

export default Process;