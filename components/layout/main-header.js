import Link from "next/link";

function MainHeader(props) {
  return (
    <header>
      <div>
        <Link href="/">Main</Link>
      </div>
      <nav>
        <ul></ul>
      </nav>
    </header>
  );
}

export default MainHeader;
