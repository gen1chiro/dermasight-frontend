"use client";

import DermasightLogo from "@/components/shared/dermasight-logo";
import Link from "next/link";
import Button from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const handleChange = () => {
      if (mq.matches) setIsOpen(false);
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 w-11/12 max-w-3xl flex flex-col rounded-lg border border-white/40 bg-stone-900/70 shadow-[0_3px_6px_0_rgba(255,255,255,0.25)_inset,0_3px_6px_0_rgba(0,0,0,0.20)] z-100">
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
    </nav>
  );
};

export default Navbar;