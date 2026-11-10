"use client";

import Button from "@/components/ui/button";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

const HeroMobile = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  const videoY = useTransform(smoothProgress, [0, 1], ["-4%", "4%"]);
  const contentY = useTransform(smoothProgress, [0, 1], [0, -16]);

  return (
    <section ref={sectionRef} className="relative w-section flex flex-col gap-10 md:hidden">
      <motion.div style={{ y: reduceMotion ? 0 : contentY }} className="w-full flex flex-col gap-2 items-start">
        <h1 className="text-4xl font-serif">
          Early Detection Starts With a <span className="italic">Photo.</span>
        </h1>
        <p className="text-base">Upload a photo. Get an instant, computer vision-driven assessment to help you understand your skin health and know when to see a dermatologist.</p>
        <div>
          <Button variant="primary" size="sm" className="mr-1 sm:mr-2" asChild>
            <Link href="/app">Get Started</Link>
          </Button>
          <Button variant="secondary" size="sm" asChild>
            <Link href="/features">Learn More</Link>
          </Button>
        </div>
      </motion.div>
      <div className="w-full overflow-hidden rounded-lg">
        <motion.video
          style={{ y: reduceMotion ? 0 : videoY, scale: reduceMotion ? 1 : 1.12 }}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full object-cover"
        >
          <source src="/videos/hero-vid.webm" type="video/webm"/>
        </motion.video>
      </div>
    </section>
  );
};

export default HeroMobile;
