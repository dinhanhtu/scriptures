import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";

function Navbar() {
  const router = useRouter();
  const onHome = router.pathname === "/";
  const onWorship = router.pathname.startsWith("/worship");
  return (
    <header className="sticky top-0 z-40 bg-paper/95 border-b border-rule">
      <nav
        aria-label="Điều hướng chính"
        className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between min-h-16 py-2 gap-3"
      >
        <Link href="/" className="inline-flex items-center gap-2.5 min-h-11 shrink-0 group">
          <span className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-lg overflow-hidden border border-rule shrink-0">
            <Image src="/logo.svg" alt="Biểu tượng Sách Kinh" fill className="object-cover" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-lg sm:text-xl font-bold tracking-tight text-ink whitespace-nowrap group-hover:text-marian transition-colors duration-150">
              Sách Kinh
            </span>
            <span className="hidden sm:inline text-[11px] font-medium tracking-wider uppercase text-muted mt-0.5 whitespace-nowrap">
              Mẹ Hằng Cứu Giúp &amp; Mân Côi
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-0.5 sm:gap-2 text-xs sm:text-sm font-medium">
          <Link
            href="/"
            aria-current={onHome ? "page" : undefined}
            className={`inline-flex items-center min-h-11 px-2.5 sm:px-3 rounded-md whitespace-nowrap transition-colors duration-150 ${
              onHome ? "text-rubric font-semibold" : "text-muted hover:text-ink"
            }`}
          >
            Trang chủ
          </Link>
          <Link
            href="/#tuan-9-ngay"
            className="hidden sm:inline-flex items-center min-h-11 px-3 rounded-md whitespace-nowrap text-muted hover:text-ink transition-colors duration-150"
          >
            Tuần 9 Ngày
          </Link>
          <Link
            href="/#kinh-man-coi"
            className="hidden sm:inline-flex items-center min-h-11 px-3 rounded-md whitespace-nowrap text-muted hover:text-ink transition-colors duration-150"
          >
            Mân Côi
          </Link>
          <Link
            href="/worship"
            aria-current={onWorship ? "page" : undefined}
            className={`inline-flex items-center min-h-11 px-2.5 sm:px-3 rounded-md whitespace-nowrap transition-colors duration-150 ${
              onWorship ? "text-rubric font-semibold" : "text-muted hover:text-ink"
            }`}
          >
            Thánh Lễ
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
