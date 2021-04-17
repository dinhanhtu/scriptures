import Navbar from "../navbar";
import Footer from "../footer";

function Layout(props) {
  return (
    <div>
      <Navbar />
      {/* <MainHeader /> */}
      <main>{props.children}</main>
      <Footer />
    </div>
  );
}

export default Layout;
