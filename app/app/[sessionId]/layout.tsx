import Navbar from "@/components/shared/navbar";

const Layout = ({children}: { children: React.ReactNode; }) => {
  return (
    <>
      <Navbar variation="app" />
      {children}
    </>
  );
};

export default Layout;