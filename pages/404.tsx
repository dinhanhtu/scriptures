import Head from "next/head";
import Link from "next/link";
import PrayerAnimation from "../components/prayer-animation";

export default function Custom404() {
  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-20 text-center">
      <Head>
        <title>404 — Không tìm thấy trang | Sách Kinh</title>
      </Head>

      <div className="missal-folio rounded-lg px-6 py-12 sm:px-10">
        <PrayerAnimation size={96} loop={false} className="mx-auto mb-3" />
        <p className="rubric-kicker mb-2">Trang 404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-3">
          Không tìm thấy trang kinh này
        </h1>
        <p className="font-serif text-muted text-base leading-relaxed mb-8">
          Đường dẫn không tồn tại hoặc đã thay đổi. Xin chọn lại bài kinh từ mục
          lục chính của Sách Kinh.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 bg-marian text-marian-fg text-sm font-medium rounded-md hover:bg-marian-hover transition-colors duration-150"
          >
            <span>Về mục lục Sách Kinh</span>
          </Link>
          <Link
            href="/#kinh-man-coi"
            className="inline-flex items-center min-h-11 px-4 py-2.5 border border-rule bg-paper text-ink text-sm font-medium rounded-md hover:border-marian transition-colors duration-150"
          >
            Kinh Mân Côi
          </Link>
        </div>
      </div>
    </div>
  );
}
