"use client";

import Eyebrow from "@/components/shared/eyebrow";
import { performanceData } from "@/lib/data";
import FadingText from "@/components/ui/fading-text";
import XmbDitherWave from "@/components/shared/xmb-dither-wave";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

const Performance = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.01,
  });
  const waveY = useTransform(smoothProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={sectionRef} className="relative isolate w-full overflow-hidden">
      <motion.div
        style={{ y: reduceMotion ? 0 : waveY }}
        className="pointer-events-none absolute inset-0"
      >
        <XmbDitherWave
          orientation={-45}
          color="#60A5FA"
          gradientColor="#4378D8"
          pixelSize={5}
          waveCount={2}
          fps={18}
          className="top-0 h-full translate-y-0"
        />
      </motion.div>
      <div className="w-section relative z-10 mx-auto flex flex-col gap-10 pb-24 md:pb-40">
      <div className="flex flex-col justify-center gap-1 h-75 md:h-150">
        <div className={'flex'}>
          <Eyebrow  text="Benchmarked and Validated" />
        </div>
        <h2 id="performance-heading" className="font-serif text-5xl text-balance md:text-7xl">
          <FadingText text="Performance You Can Trust" wordClassName="inline-block whitespace-nowrap" />
        </h2>
        <p className="max-w-2xl text-base text-balance text-stone-600 sm:text-lg">
          Trained on 2,000+ images of common skin lesions.
        </p>
      </div>
      <div className="flex flex-col gap-24">
        {performanceData.map((model) => (
          <section key={model.id} aria-labelledby={`performance-${model.id}`} className="flex flex-col gap-12 md:gap-10">
            <div className="flex flex-col gap-3">
              <h3 id={`performance-${model.id}`} className="font-serif text-4xl md:text-5xl">
                {model.name}
              </h3>
              <p className="text-base text-stone-600">F1 score across training, validation, and test sets.</p>
            </div>
            <dl className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
              {model.scores.map(({ dataset, f1 }) => (
                <div key={dataset} className="flex flex-col items-start gap-3 md:gap-6">
                  <dt className="order-2 font-sans text-sm text-stone-600 md:text-base">{dataset}</dt>
                  <dd className="order-1 font-serif text-7xl leading-none tabular-nums lg:text-8xl">
                    {(f1 * 100).toFixed(1)}<span className="text-4xl lg:text-5xl">%</span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <section aria-labelledby="performance-llm" className="flex flex-col gap-12 md:gap-10 mb-25">
          <div className="flex flex-col gap-3">
            <h3 id="performance-llm" className="font-serif text-4xl md:text-5xl">
              Large Language Model
            </h3>
            <p className="text-base text-stone-600">Powered by Groq & Gemini</p>
          </div>
          <p className="max-w-4xl font-sans text-xl leading-relaxed text-stone-700 md:text-2xl">
            Our datasets are reviewed in collaboration with dermatologist experts.
            The guidance the language model can provide for each skin condition
            is also carefully reviewed with these experts to help inform its
            explanations and recommendations.
          </p>
        </section>
      </div>
      </div>
      {/* Top section fade */}
      <div className={'pointer-events-none absolute inset-0 w-full h-50 bg-linear-to-t from-transparent to-stone-50'}/>
      {/* Bottom section fade */}
      <div className={'pointer-events-none absolute bottom-0 w-full h-50 bg-linear-to-b from-transparent to-stone-50'}/>
    </section>
  );
};

export default Performance;

