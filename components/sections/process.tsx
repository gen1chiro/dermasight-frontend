"use client";

import Eyebrow from "@/components/shared/eyebrow";
import FadingText from "@/components/ui/fading-text";
import { processData } from "@/lib/data";
import XmbDitherWave from "@/components/shared/xmb-dither-wave";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useSyncExternalStore } from "react";

const subscribeDesktop = (onChange: () => void) => {
  const query = window.matchMedia("(min-width: 768px)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const getDesktopSnapshot = () => window.matchMedia("(min-width: 768px)").matches;
const getServerSnapshot = () => false;

const ProcessIntro = () => {
  const introRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: introRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.01,
  });
  const waveY = useTransform(smoothProgress, [0, 1], ["-12%", "12%"]);

  return (
  <header ref={introRef} className="relative isolate flex min-h-dvh w-full items-center justify-center overflow-hidden py-16">
    <motion.div
      style={{ y: reduceMotion ? 0 : waveY }}
      className="pointer-events-none absolute inset-0"
    >
      <XmbDitherWave ditherLevels={1} pixelSize={3} waveCount={4} color="#4378D8" gradientColor="#4378D8" />
    </motion.div>
    <div className="w-section relative z-10 flex flex-col items-center gap-6 text-center">
      <Eyebrow text="The Process" />
      <h2 id="process-heading" className="font-serif text-5xl text-balance md:text-7xl">
        <FadingText
          text="How Dermasight Works"
          wordClassName="inline-block whitespace-nowrap"
        />
      </h2>
      <p className="max-w-2xl text-base text-balance text-stone-600 sm:text-lg">
        Dermasight combines image analysis with deep learning to assess skin lesions
        in seconds — helping you make more informed decisions
      </p>
    </div>
  </header>
  );
};

type ProcessTileProps = {
  id: number;
  header: string;
  description: string;
  videoSrc: string;
  horizontal?: boolean;
};

const ProcessTile = ({ id, header, description, videoSrc, horizontal = false }: ProcessTileProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let visible = false;
    const syncPlayback = () => {
      if (visible && !document.hidden) {
        // Attach the source only on first view to avoid four eager downloads.
        if (!video.getAttribute("src")) video.src = videoSrc;
        video.muted = true;
        void video.play().catch(() => {
          // Browsers may block autoplay; retry when the tile becomes visible again.
        });
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [videoSrc]);

  return (
  <section
    className={horizontal
      ? "flex h-dvh w-full shrink-0 items-center justify-center overflow-y-auto py-10"
      : "flex min-h-dvh w-full items-center justify-center py-16"}
  >
    <div className="mx-auto grid w-[94%] max-w-[1600px] items-center gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10 lg:gap-16">
      <div className={`flex flex-col items-start gap-5 md:col-start-1 md:row-start-1`}>
        <h3 id={`process-step-${id}`} className="font-serif text-4xl text-balance lg:text-6xl">
          <FadingText text={`[${id}] ${header}`} />
        </h3>
        <p className="max-w-lg text-base text-stone-600 sm:text-lg">
          {description}
        </p>
      </div>
      <video
        ref={videoRef}
        aria-label={`${header} demonstration`}
        className="pointer-events-none aspect-video w-full justify-self-center rounded-xl bg-stone-100 object-cover md:col-start-2 md:row-start-1"
        loop
        muted
        playsInline
        preload="none"
        controls={false}
        controlsList="nofullscreen nodownload noremoteplayback"
        disablePictureInPicture
        disableRemotePlayback
      />
    </div>
  </section>
  );
};

const Process = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktopSnapshot, getServerSnapshot);
  const horizontal = isDesktop && !reduceMotion;
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  const x = useTransform(smoothProgress, [0, 1], ["0%", `-${(processData.length - 1) * 100}%`]);
  const progressPosition = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
  const dotOffset = useTransform(smoothProgress, [0, 1], ["0%", "-100%"]);

  return (
    <section className="w-full">
      <ProcessIntro />
      <div ref={trackRef} className="relative" style={{ height: horizontal ? `${processData.length * 100}dvh` : "auto" }}>
        <div className={horizontal ? "sticky top-0 h-dvh overflow-hidden" : undefined}>
          <motion.div className={horizontal ? "flex h-full w-full" : undefined} style={{ x: horizontal ? x : 0 }}>
            {processData.map((step) => (
              <ProcessTile key={step.id} {...step} horizontal={horizontal} />
            ))}
          </motion.div>
          {horizontal && (
            <div className="pointer-events-none absolute top-2 left-0 z-20 w-full">
              <div className="relative h-1 w-full rounded-full md:h-1.5">
                <motion.div
                  style={{ width: progressPosition }}
                  className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,#D2E8FF_0%,#60A5FA_50%,#4378D8_75%,#1E40AF_100%)]"
                />
                <motion.div
                  style={{ left: progressPosition, x: dotOffset }}
                  className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border border-stone-300 bg-white md:h-4 md:w-4"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Process;
