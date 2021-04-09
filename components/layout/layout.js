import MainHeader from "./main-header";

function Layout(props) {
  return (
    <div className="bg-gradient-to-r from-yellow-500 via-yellow-500 to-red-400">
      <MainHeader />
      <main>{props.children}</main>
    </div>
  );
}

export default Layout;
