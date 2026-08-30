import Navbar from "@/components/shared/navbar";

const Layout = ({children}: { children: React.ReactNode; }) => {
  return (
    <div className="h-dvh w-full flex flex-col items-center justify-start overflow-y-auto">
      <Navbar variation="app" />
      {children}
    </div>
  );
};

export default Layout;