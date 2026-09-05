
const Layout = ({children}: { children: React.ReactNode; }) => {
  return (
    <div className='min-h-dvh app-gradient flex flex-col items-center justify-center text-stone-700 py-8 overflow-y-auto'>
      {children}
    </div>
  );
};

export default Layout;