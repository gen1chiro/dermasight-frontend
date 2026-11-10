"use client";

import Eyebrow from "@/components/shared/eyebrow";
import Button from "@/components/ui/button";
import {usePathname} from "next/navigation";
import Link from "next/link";
import FadingText from "@/components/ui/fading-text";

const routeMessages: Record<string, string> = {
  "/": "Early Detection Starts Today",
  "/about": "See Our Vision in Action",
  "/features": "Experience Dermasight for Yourself",
};

const FinalCta = () => {
  const pathname = usePathname();
  const message = routeMessages[pathname] || "Early Detection Starts Today";

  return (
    <section className="w-section flex flex-col md:flex-row items-start justify-between gap-2">
      <div className="flex flex-col items-start gap-1">
        <Eyebrow text="Take The First Step" />
        <h1 className="font-serif text-4xl md:text-5xl xl:text-6xl max-w-sm xl:max-w-lg"><FadingText text={message} /></h1>
      </div>
      <div className="max-w-sm xl:max-w-md flex flex-col items-start gap-2 text-base xl:text-lg font-sans">
        <p>Skin changes can be easy to overlook. Let Dermasight help you catch what matters, before it becomes a bigger concern.</p>
        <Button variant="secondary" asChild>
          <Link href="/app">Analyze a Photo</Link>
        </Button>
      </div>
    </section>
  );
};

export default FinalCta;