import { useEffect, useRef } from "react";
import Head from "next/head";
import Link from "next/link";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import PrayerAnimation from "../../components/prayer-animation";
import { compileWorshipSlides } from "../../lib/worship-slides";
import { LITURGICAL_COLORS } from "../../lib/worship-types";

export default function WorshipHubPage() {
  const sets = useQuery(api.worship.list);
  const ensureSample = useMutation(api.worship.ensureSample);
  const seededRef = useRef(false);

  useEffect(() => {
    if (sets && sets.length === 0 && !seededRef.current) {
      seededRef.current = true;
      void ensureSample();
    }
  }, [sets, ensureSample]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <Head>
        <title>Trình Chiếu Thánh Lễ · Sách Kinh</title>
        <meta
          name="description"
          content="Trình chiếu slide phụng vụ Thánh Lễ trên màn hình lớn nhà thờ: Ca Nhập Lễ, Bài Đọc, Đáp Ca, Tin Mừng, Hiệp Lễ, Kết Lễ và điều khiển từ xa qua điện thoại."
        />
      </Head>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-rule">
        <div>
          <p className="rubric-kicker mb-2">Phụng Vụ Cộng Đoàn &middot; Màn Hình Lớn</p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-[1.08]">
            Trình Chiếu Slide Thánh Lễ
          </h1>
          <p className="text-base text-muted leading-relaxed max-w-2xl mt-3">
            Hỗ trợ trọn vẹn bốn phần Thánh Lễ: Đầu Lễ, Lời Chúa (Bài Đọc I &amp; II, Đáp Ca,
            Tung Hô, Tin Mừng, Tin Kính, Lời Nguyện Tín Hữu), Thánh Thể (Dâng Lễ, Thánh
            Thánh Thánh, Lạy Cha, Hiệp Lễ) và Kết Lễ.
          </p>
        </div>

        <Link
          href="/worship/editor"
          className="shrink-0 inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 bg-marian text-marian-fg text-sm font-semibold rounded-md hover:bg-marian-hover transition-colors duration-150"
        >
          <span>+ Soạn Bộ Lễ Mới</span>
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-8 text-xs">
        {[
          ["1. Đầu Lễ", "Ca Nhập Lễ · Sám Hối · Vinh Danh"],
          ["2. Lời Chúa", "Bài Đọc I, II · Đáp Ca · Tin Mừng · Nguyện Chung"],
          ["3. Thánh Thể", "Ca Dâng Lễ · Thánh! · Lạy Cha · Ca Hiệp Lễ"],
          ["4. Kết Lễ", "Phép Lành · Giải Tán · Ca Kết Lễ"],
        ].map(([title, desc]) => (
          <div key={title} className="p-3.5 rounded-lg bg-sunken/70 border border-rule">
            <p className="font-bold text-rubric">{title}</p>
            <p className="text-muted mt-1 leading-snug">{desc}</p>
          </div>
        ))}
      </div>

      {sets === undefined ? (
        <div className="flex flex-col items-center justify-center py-20 gap-2">
          <PrayerAnimation size={88} />
          <p className="text-sm text-muted">Đang tải danh sách bộ lễ…</p>
        </div>
      ) : (
        <div className="space-y-5">
          {sets.map((item) => {
            const slides = compileWorshipSlides(item);
            const color = LITURGICAL_COLORS[item.liturgicalColor] ?? LITURGICAL_COLORS.green;
            const enabledCount = item.sections.filter((s) => s.enabled).length;
            return (
              <article
                key={item.slug}
                className="missal-folio rounded-lg p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span
                      className="inline-block w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: color.swatch }}
                    />
                    <span className="rubric-kicker">{color.label}</span>
                    <span className="text-xs text-muted">
                      &middot; {enabledCount} phần &middot; {slides.length} slide
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                    {item.title}
                  </h2>
                  {item.dateLabel && (
                    <p className="text-sm text-muted mt-1">{item.dateLabel}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <Link
                    href={`/worship/${item.slug}/present`}
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 bg-marian text-marian-fg text-sm font-semibold rounded-md hover:bg-marian-hover transition-colors duration-150"
                  >
                    Chiếu Màn Hình Lớn <span aria-hidden="true">&rarr;</span>
                  </Link>
                  <Link
                    href={`/worship/${item.slug}/control`}
                    className="inline-flex items-center justify-center min-h-11 px-4 py-2.5 border border-rubric/40 bg-rubric-tint text-rubric text-sm font-semibold rounded-md hover:border-rubric transition-colors duration-150"
                  >
                    Điều Khiển Điện Thoại
                  </Link>
                  <Link
                    href={`/worship/editor?slug=${item.slug}`}
                    className="inline-flex items-center justify-center min-h-11 px-4 py-2.5 border border-rule bg-paper text-ink text-sm font-medium rounded-md hover:border-marian transition-colors duration-150"
                  >
                    Biên Soạn
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
