import HeroDesktop from "@/components/sections/hero/hero-desktop";
import Process from "@/components/sections/process/process";
import Performance from "@/components/sections/performance/performance";

const Page = () => {
  return (
    <main className="flex flex-col items-center w-full gap-40">
      <HeroDesktop />
      <Process />
      <Performance />
    </main>
  );
};

export default Page;