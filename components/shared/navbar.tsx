import DermasightLogo from "@/components/shared/dermasight-logo";
import Link from "next/link";
import Button from "@/components/ui/button";
import { Menu } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 w-11/12 max-w-3xl flex items-center justify-between px-4 py-2 rounded-lg border border-white/40 bg-stone-900/70 shadow-[0_3px_6px_0_rgba(255,255,255,0.25)_inset,0_3px_6px_0_rgba(0,0,0,0.20)] z-100">
      <Link href="/" className="flex items-center gap-2">
        <DermasightLogo />
        <p className="font-sans text-white text-xl font-light">Dermasight</p>
      </Link>
      <div className="hidden sm:flex items-center gap-5 font-mono text-sm text-white">
        <Link href="/features" className="hover:underline decoration-dotted">Features</Link>
        <Link href="/about" className="hover:underline decoration-dotted">About</Link>
        <Button variant="outline" size="sm">
          <Link href="/app">Get Started</Link>
        </Button>
      </div>
      <Menu className="sm:hidden text-white"/>
    </nav>
  );
};

export default Navbar;