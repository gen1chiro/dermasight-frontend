import HeroDesktop from "@/components/sections/hero/hero-desktop";
import Process from "@/components/sections/process/process";

const Page = () => {
  return (
    <main className="flex flex-col items-center w-full min-h-dvh gap-40">
      <HeroDesktop />
      <Process />
    </main>
  );
};

export default Page;