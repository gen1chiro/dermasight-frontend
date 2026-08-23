import HeroDesktop from "@/components/sections/hero/hero-desktop";
import HeroMobile from "@/components/sections/hero/hero-mobile";
import Process from "@/components/sections/process/process";
import Performance from "@/components/sections/performance/performance";

const Page = () => {
  return (
    <main className="flex flex-col items-center w-full gap-30 md:gap-40 mt-28 md:mt-0">
      <HeroDesktop />
      <HeroMobile />
      <Process />
      <Performance />
    </main>
  );
};

export default Page;