import Eyebrow from "@/components/shared/eyebrow";
import PerformanceTile from "@/components/sections/performance/performance-tile";
import { performanceData } from "@/lib/landing-data";

const Performance = () => {
  return (
    <section className="flex flex-col gap-10 w-11/12 max-w-7xl text-stone-700">
      <div className="flex flex-col items-center gap-1">
        <Eyebrow text="Benchmarked and Validated" />
        <h1 className="section-header">Performance You Can Trust</h1>
      </div>
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {
          performanceData.map(({id}) => (
            <PerformanceTile key={id} />
          ))
        }
      </div>
    </section>
  );
};

export default Performance;