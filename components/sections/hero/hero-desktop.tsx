"use client";

import Button from "@/components/ui/button";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

const HeroDesktop = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.01,
  });
  const videoY = useTransform(smoothProgress, [0, 1], ["0%", "9%"]);
  const contentY = useTransform(smoothProgress, [0, 1], [0, -36]);

  return (
    <section ref={sectionRef} className="relative hidden w-full h-dvh p-2  md:flex flex-col items-center">
      <div className="relative flex flex-col justify-end w-full h-full  rounded-xl overflow-hidden p-10">
        {/*video*/}
        <motion.video
          style={{ y: reduceMotion ? 0 : videoY }}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute -top-[12%] left-0 w-full h-[124%] object-cover"
        >
          <source src="/videos/hero-vid.webm" type="video/webm"/>
        </motion.video>

        {/*content*/}
        <motion.div style={{ y: reduceMotion ? 0 : contentY }} className="z-10 flex flex-col gap-3 text-white">
          <h1 className="text-5xl xl:text-7xl font-serif shadow text-shadow-lg">
            Early Detection Starts With a <span className="italic">Photo.</span>
          </h1>
          <p className="text-lg xl:text-2xl font-light font-sans text-shadow-lg w-2/3">
            Upload a photo. Get an instant, computer vision-driven assessment to help you understand your skin health and know when to see a dermatologist.
          </p>
          <div>
            <Button variant="primary" size="lg" className="mr-2 xl:mr-4" asChild>
              <Link href="/app">Get Started</Link>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link href="/features">Learn More</Link>
            </Button>
          </div>
        </motion.div>

        {/*gradient overlay*/}
        <div className="absolute bottom-0 left-0 hero-gradient w-full h-3/4"/>
      </div>
    </section>
  );
};

export default HeroDesktop;
