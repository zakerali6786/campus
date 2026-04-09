import Navbar from "./Navbar";

const PageLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="h-screen flex flex-col overflow-hidden bg-background">
    <Navbar />
    <main className="flex-1 overflow-hidden p-6 flex flex-col">{children}</main>
  </div>
);

export default PageLayout;
