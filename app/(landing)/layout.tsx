import Navbar from "@/components/shared/navbar";

const Layout = ({children}: { children: React.ReactNode; }) => {
  return (
    <div className="relative min-h-screen w-full flex flex-col">
      <Navbar />
      {children}
    </div>
  );
};

export default Layout;