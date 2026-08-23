import Button from "@/components/ui/button";
import Link from "next/link";

const HeroMobile = () => {
  return (
    <section className="w-section flex flex-col gap-10 md:hidden">
      <div className="w-full flex flex-col gap-2 items-start">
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
      </div>
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="w-full object-cover rounded-lg"
      >
        <source src="/videos/hero-vid.webm" type="video/webm"/>
      </video>
    </section>
  );
};

export default HeroMobile;