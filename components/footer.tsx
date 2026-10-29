import Link from "next/link";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-rule bg-sunken/55 mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-rule/80">
          <div>
            <p className="text-lg font-bold tracking-tight text-ink">
              Sách Kinh Cầu Nguyện
            </p>
            <p className="text-muted text-sm mt-1">
              Tuần Cửu Nhật Kính Đức Mẹ Hằng Cứu Giúp &amp; Kinh Lần Hạt Mân Côi
            </p>
          </div>
          <nav aria-label="Liên kết cuối trang" className="flex flex-wrap items-center gap-5 text-sm font-medium text-muted">
            <Link href="/" className="min-h-11 inline-flex items-center hover:text-marian transition-colors duration-150">
              Trang chủ
            </Link>
            <Link href="/#tuan-9-ngay" className="min-h-11 inline-flex items-center hover:text-marian transition-colors duration-150">
              Tuần 9 Ngày
            </Link>
            <Link href="/#kinh-man-coi" className="min-h-11 inline-flex items-center hover:text-marian transition-colors duration-150">
              Kinh Mân Côi
            </Link>
            <Link href="/worship" className="min-h-11 inline-flex items-center hover:text-marian transition-colors duration-150">
              Trình Chiếu Thánh Lễ
            </Link>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-muted">
          <p>
            {`© ${currentYear} Sách Kinh · Kiểu chữ Inter.`}
          </p>
          <p>
            Thực hiện bởi <span className="font-semibold text-ink">DAT</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
