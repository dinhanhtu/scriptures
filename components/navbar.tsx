import Link from "next/link";
import { useRouter } from "next/router";

const NAV_ITEMS = [
  { href: "/", label: "Sách kinh", match: (path: string) => !path.startsWith("/worship") },
  { href: "/worship", label: "Thánh Lễ", match: (path: string) => path.startsWith("/worship") },
] as const;

// Phone frames differ per route: the library keeps a bottom bar, Thánh Lễ puts links in the header.
export function usesBottomNav(pathname: string) {
  return !pathname.startsWith("/worship");
}

function navItemClass(active: boolean, block: boolean) {
  const base = `inline-flex items-center justify-center min-h-10 px-3 rounded-lg text-sm md:min-h-[52px] md:px-5 md:rounded-xl md:text-base transition-colors duration-150 ${
    block ? "flex-1 font-semibold" : "font-medium"
  }`;
  if (active) return `${base} bg-rubric-tint border border-rubric text-rubric font-semibold`;
  return block
    ? `${base} bg-sheet border border-rule text-ink hover:border-marian`
    : `${base} border border-transparent text-muted hover:text-ink`;
}

function Navbar() {
  const { pathname } = useRouter();
  const bottomNav = usesBottomNav(pathname);

  return (
    <>
      <header className={`sticky top-0 z-40 bg-sheet md:border-transparent ${bottomNav ? "border-b border-rule" : ""}`}>
        <nav
          aria-label="Điều hướng chính"
          className={`max-w-[1440px] mx-auto flex items-center justify-between gap-3 md:gap-4 md:p-6 md:px-12 ${
            bottomNav ? "p-6" : "px-6 py-3"
          }`}
        >
          <Link
            href="/"
            className="text-[1.375rem] md:text-2xl font-bold leading-[1.45] text-marian hover:text-marian-hover"
          >
            Sách Kinh
          </Link>
          {bottomNav && <span className="md:hidden rubric-kicker font-semibold">Cầu nguyện</span>}
          <div className={`${bottomNav ? "hidden md:flex" : "flex"} items-center md:gap-2`}>
            {NAV_ITEMS.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={navItemClass(active, false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </header>

      {bottomNav && (
        <nav
          aria-label="Điều hướng nhanh"
          className="md:hidden fixed inset-x-0 bottom-0 z-40 flex gap-2 p-3 bg-sheet"
        >
          {NAV_ITEMS.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={navItemClass(active, true)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </>
  );
}

export default Navbar;
