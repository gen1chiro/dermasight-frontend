"use client";

import DermasightLogo from "@/components/shared/dermasight-logo";
import Link from "next/link";
import Button from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";

type NavbarProps = {
  variation: "landing" | "app";
};

const Navbar = ({ variation }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();
  const { sessionId } = useParams<{ sessionId?: string }>();

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? current;
    if (current !== previous) setIsHidden(current > 80 && current > previous);
  });

  const hidden = isHidden && !isOpen;
  const navMotion = {
    initial: false as const,
    animate: { y: hidden ? "-150%" : "0%", opacity: hidden ? 0 : 1 },
    transition: { duration: reduceMotion ? 0 : 0.25 },
  };

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const handleChange = () => {
      if (mq.matches) setIsOpen(false);
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  return variation === 'landing'
    ? (
      <motion.nav {...navMotion} className="fixed top-5 left-1/2 -translate-x-1/2 w-11/12 max-w-3xl flex flex-col rounded-lg bg-glass-black z-100">
        <div className="flex items-center justify-between px-4 py-2">
          <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
            <DermasightLogo />
            <p className="font-sans text-white text-xl font-light">Dermasight</p>
          </Link>
          <div className="hidden sm:flex items-center gap-5 font-mono text-sm text-white">
            <Link href="/features" className="hover:underline decoration-dotted">Features</Link>
            <Link href="/about" className="hover:underline decoration-dotted">About</Link>
            <Button variant="outline" size="sm" asChild>
              <Link href="/app">Get Started</Link>
            </Button>
          </div>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((isOpen) => !isOpen)}
            className="sm:hidden px-2 -mr-2 text-white"
          >
            <span className="relative block h-6 w-6">
              <Menu className={`absolute inset-0 h-6 w-6 transition-all duration-200 ${isOpen ? "opacity-0 rotate-90 scale-75" : "opacity-100 rotate-0 scale-100"}`}/>
              <X className={`absolute inset-0 h-6 w-6 transition-all duration-200 ${isOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-75"}`}/>
            </span>
          </button>
        </div>
        <div className={`grid transition-all duration-200 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
          <div className="overflow-hidden">
            <div className="flex flex-col gap-4 px-4 pb-4 pt-2 font-mono text-sm text-white">
              <Link href="/features" onClick={() => setIsOpen(false)} className="hover:underline decoration-dotted">Features</Link>
              <Link href="/about" onClick={() => setIsOpen(false)} className="hover:underline decoration-dotted">About</Link>
              <div>
                <Button variant="outline" size="sm" className="w-full sm:w-auto" onClick={() => setIsOpen(false)} asChild>
                  <Link href="/app">Get Started</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.nav>
    ) : (
      <motion.nav {...navMotion} className={`fixed top-3 left-4 ${isOpen ? 'w-xs' : 'w-1/4 '} max-w-xs flex flex-col rounded-lg bg-glass-black px-3 py-1 transition-[width] z-100`}>
        <div className="w-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 h-7" onClick={() => setIsOpen(false)}>
            <DermasightLogo />
            <p className={`font-sans text-white text-xl font-light ${isOpen ? 'block' : 'hidden lg:block'}`}>Dermasight</p>
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((isOpen) => !isOpen)}
            className="text-white"
          >
            <span className="relative block h-6 w-6">
              <Menu className={`absolute inset-0 h-6 w-6 transition-all duration-200 ${isOpen ? "opacity-0 rotate-90 scale-75" : "opacity-100 rotate-0 scale-100"}`}/>
              <X className={`absolute inset-0 h-6 w-6 transition-all duration-200 ${isOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-75"}`}/>
            </span>
          </button>
        </div>
        <div className={`grid transition-all duration-200 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
          <div className="overflow-hidden">
            <div className="flex flex-col gap-4 py-2 font-mono font-light text-white">
              <Link href="/" onClick={() => setIsOpen(false)} className="hover:underline decoration-dotted">Home</Link>
              <Link href="/app" onClick={() => setIsOpen(false)} className="hover:underline decoration-dotted">Analyze Another Image</Link>
              {sessionId && (
                <Link href={`/report/${encodeURIComponent(sessionId)}`} onClick={() => setIsOpen(false)} className="hover:underline decoration-dotted">Export Results</Link>
              )}
            </div>
          </div>
        </div>
      </motion.nav>
    );
};

export default Navbar;
