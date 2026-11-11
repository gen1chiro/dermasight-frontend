import Eyebrow from "@/components/shared/eyebrow";
import {Info} from "lucide-react";
import FadingText from "@/components/ui/fading-text";

const About = () => {
  return (
    <section className="w-section max-w-5xl flex flex-col items-center gap-12">
      <div className="w-full flex flex-col items-start gap-4">
        <div className="w-full aspect-video rounded-md bg-blue-300" />
        <div className="w-full flex flex-col items-start justify-start gap-2 md:flex-row md:items-end">
          <div className="flex flex-col items-start gap-1">
            <Eyebrow text="About" />
            <h1 className="section-header"><FadingText text={'About Dermasight'}/></h1>
          </div>
          <div className="flex-1 text-base xl:text-lg font-sans md:text-right">
            <p>An undergraduate thesis project applying</p>
            <p>computer vision to skin lesion analysis</p>
          </div>
        </div>
      </div>
      <div className="w-full flex flex-col items-start gap-1 text-sm xl:text-base">
        <h1 className="font-serif text-3xl xl:text-4xl">What is Dermasight</h1>
        <div className="w-full flex flex-col items-start gap-6">
          <p>Dermasight is a web-based application that uses computer vision and deep learning to analyze images of skin lesions. Developed as an undergraduate thesis project, it aims to explore how artificial intelligence can support early skin health awareness by providing users with an accessible, instant image-based assessment tool.</p>
          <p>The system is trained on publicly available dermoscopic image datasets and applies convolutional neural network techniques to classify and evaluate skin lesion characteristics. Beyond classification, Dermasight integrates large language models (LLMs) grounded in expert dermatological guidelines and clinical literature to generate clear, objective, and relevant descriptive information.</p>
          <p className="font-semibold text-stone-900"><Info className="w-3 h-3 inline mb-1" /> Dermasight is intended to serve as a proof-of-concept for accessible, AI-assisted skin screening — not as a replacement for professional medical diagnosis.</p>
        </div>
      </div>
      <div className="w-full flex flex-col items-start gap-1 text-sm xl:text-base">
        <h1 className="font-serif text-3xl xl:text-4xl">Project Background</h1>
        <p>This project was developed as part of the undergraduate thesis requirement at the University of St. La Salle - Bacolod, College of Computing Studies. It reflects the researchers&apos; exploration of real-world applications of computer vision, particularly in the context of healthcare accessibility and early detection.</p>
      </div>
    </section>
  );
};

export default About;