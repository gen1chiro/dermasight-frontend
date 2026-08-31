import Navbar from "@/components/shared/navbar";
import FinalCta from "@/components/sections/final-cta/final-cta";
import Footer from "@/components/shared/footer/footer";

const Layout = ({children}: { children: React.ReactNode; }) => {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center text-stone-700">
      <Navbar variation="landing"/>
      {children}
      <div className="mt-40 w-full flex flex-col items-center gap-40 footer-gradient">
        <FinalCta />
        <Footer />
      </div>
    </div>
  );
};

export default Layout;