import Navbar from "../navbar";
import Footer from "../footer";

function Layout(props) {
  return (
    <div className="flex flex-col min-h-screen selection:bg-blue-100 selection:text-brand-blue">
      <Navbar />
      <main className="flex-grow">{props.children}</main>
      <Footer />
    </div>
  );
}

export default Layout;
