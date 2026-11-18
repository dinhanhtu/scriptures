import { ReactNode } from "react";
import { useRouter } from "next/router";
import Navbar, { usesBottomNav } from "../navbar";
import Footer from "../footer";

interface LayoutProps {
  children: ReactNode;
}

function Layout({ children }: LayoutProps) {
  const { pathname } = useRouter();
  return (
    <div className={`flex flex-col min-h-screen bg-paper text-ink md:pb-0 ${usesBottomNav(pathname) ? "pb-[68px]" : ""}`}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-marian focus:text-marian-fg focus:rounded"
      >
        Chuyển đến nội dung chính
      </a>
      <Navbar />
      <main id="main-content" className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}
export default Layout;
