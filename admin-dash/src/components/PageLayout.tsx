import Navbar from "./Navbar";

const PageLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="h-full flex flex-col overflow-hidden bg-background">
    <Navbar />
    <main className="flex-1 overflow-hidden flex flex-col p-6 gap-6">{children}</main>
  </div>
);

export default PageLayout;
