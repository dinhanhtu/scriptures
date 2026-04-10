import { ReactNode } from "react";
import Navbar from "../navbar";
import Footer from "../footer";

interface LayoutProps {
  children: ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen selection:bg-blue-100 selection:text-brand-blue">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}

export default Layout;
