import MainHeader from "./main-header";
import Navbar from "../navbar";

function Layout(props) {
  return (
    <div>
      <Navbar />
      {/* <MainHeader /> */}
      <main>{props.children}</main>
    </div>
  );
}

export default Layout;
