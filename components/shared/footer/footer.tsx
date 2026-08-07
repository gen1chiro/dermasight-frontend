import FooterLogo from "@/components/shared/footer/footer-logo";
import FooterNav from "@/components/shared/footer/footer-nav";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-11/12 max-w-7xl h-80 flex flex-col justify-between rounded-t-3xl bg-white relative font-sans text-stone-700 px-4 sm:px-8 pt-6 pb-4 z-10">
      <FooterLogo />
      <div className="w-full flex flex-col sm:flex-row items-start justify-between gap-6">
        <div>
          <h1 className="text-lg font-medium">Dermasight</h1>
          <p className="text-sm font-light w-full max-w-72 text-zinc-600">An undergraduate thesis project from the University of St. La Salle - Bacolod,  College of Computing Studies.</p>
        </div>
        <FooterNav />
      </div>
      <div className="w-full flex flex-col sm:flex-row text-center sm:text-left justify-between text-xs md:text-sm font-light text-zinc-600">
        <p>©{year} Dermasight</p>
        <p>An Undergraduate Thesis Project · University of St. La Salle - Bacolod</p>
      </div>
    </footer>
  );
};

export default Footer;