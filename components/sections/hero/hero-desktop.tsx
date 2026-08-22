import Button from "@/components/ui/button";
import Link from "next/link";

const HeroDesktop = () => {
  return (
    <section className="hidden w-full h-dvh p-2 max-h-[1080px] md:flex flex-col items-center">
      <div className="relative flex flex-col justify-end w-full max-w-[1920px] h-full  rounded-xl overflow-hidden p-10">
        {/*video*/}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/hero-vid.webm" type="video/webm"/>
        </video>

        {/*content*/}
        <div className="z-10 flex flex-col gap-3 text-white">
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
        </div>

        {/*gradient overlay*/}
        <div className="absolute bottom-0 left-0 hero-gradient w-full h-3/4"/>
      </div>
    </section>
  );
};

export default HeroDesktop;