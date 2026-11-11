import Eyebrow from "@/components/shared/eyebrow";
import FeatureTile from "@/components/sections/features/feature-tile";
import { featuresData } from "@/lib/data";
import FadingText from "@/components/ui/fading-text";

const Features = () => {
  return (
    <section className="w-section flex flex-col gap-14 mb-20">
      <div className="w-full flex flex-col items-center gap-2 text-center">
        <Eyebrow text="Features" />
        <h1 className="section-header max-w-lg"><FadingText text={'Everything Dermasight Brings to Your Skin Health'}/></h1>
        <p className="text-base xl:text-lg font-sans max-w-xl mt-2">Upload a photo. Get an instant, computer vision-driven assessment to help you understand your skin health and know when to see a dermatologist.</p>
      </div>
      <div className="w-full flex flex-col items-center gap-14 md:gap-8">
        {
          featuresData.map(({ id, ...feature }) => (
            <FeatureTile key={id} id={id} {...feature}/>
          ))
        }
      </div>
    </section>
  );
};

export default Features;
