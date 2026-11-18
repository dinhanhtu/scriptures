import { useEffect, useRef } from "react";
import Head from "next/head";
import Link from "next/link";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import PrayerAnimation from "../../components/prayer-animation";
import { OUTLINE_BUTTON, PRIMARY_BUTTON } from "../../lib/button-styles";
import { SAMPLE_WORSHIP_SLUG } from "../../lib/worship-sample";
import { compileWorshipSlides } from "../../lib/worship-slides";
import { LITURGICAL_COLORS } from "../../lib/worship-types";

const SCREENS = [
  ["01", "Soạn trên máy tính", "Điền bài đọc, lời nguyện và thánh ca."],
  ["02", "Chiếu cho cộng đoàn", "Chữ lớn, tương phản cao trên máy chiếu."],
  ["03", "Điều khiển bằng điện thoại", "Nhập mã PIN để chuyển slide trong Thánh Lễ."],
] as const;

const MASS_PARTS = [
  ["I", "Đầu Lễ", "Nhập Lễ · Sám Hối", "Vinh Danh"],
  ["II", "Lời Chúa", "Bài đọc · Tin Mừng", "Tin Kính · Lời nguyện"],
  ["III", "Thánh Thể", "Dâng Lễ · Thánh Thánh Thánh", "Lạy Cha · Hiệp Lễ"],
  ["IV", "Kết Lễ", "Phép Lành", "Ca Kết Lễ"],
] as const;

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
    <div className="max-w-[1440px] mx-auto p-6 md:px-16 md:py-12">
      <Head>
        <title>Thánh Lễ · Sách Kinh</title>
        <meta
          name="description"
          content="Soạn đủ 15 phần Thánh Lễ, trình chiếu trên màn hình lớn nhà thờ và điều khiển từ điện thoại bằng mã PIN."
        />
      </Head>

      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-12">
        <div>
          <p className="rubric-kicker text-sm">Phụng vụ cộng đoàn</p>
          <h1 className="mt-4 text-[2rem] md:text-5xl font-bold leading-[1.45] text-ink">
            Chuẩn bị lời ca.
            <br />
            Sẵn sàng Thánh Lễ.
          </h1>
          <p className="mt-4 text-lg leading-[1.45] text-muted">
            Soạn đủ 15 phần, trình chiếu rõ ràng và điều khiển từ điện thoại.
          </p>
        </div>
        <Link href="/worship/editor" className={`${PRIMARY_BUTTON} shrink-0 w-full md:w-auto`}>
          <span aria-hidden="true">+</span> Soạn bộ lễ mới
        </Link>
      </section>

      <div className="mt-6 md:mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_376px] gap-6 lg:gap-8 items-start">
        <section aria-labelledby="sets-title" className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <h2 id="sets-title" className="text-2xl font-semibold leading-[1.45] text-ink">
              Bộ lễ của bạn
            </h2>
            {sets?.some((item) => item.slug === SAMPLE_WORSHIP_SLUG) && (
              <span className="text-xs font-medium uppercase leading-[1.45] text-muted">Bản minh họa</span>
            )}
          </div>
          {sets === undefined ? (
            <div className="flex flex-col items-center py-16 gap-2">
              <PrayerAnimation size={88} />
              <p className="text-sm text-muted">Đang tải danh sách bộ lễ…</p>
            </div>
          ) : (
            sets.map((item) => {
              const color = LITURGICAL_COLORS[item.liturgicalColor] ?? LITURGICAL_COLORS.green;
              const slideCount = compileWorshipSlides(item).length;
              const partCount = item.sections.filter((s) => s.enabled).length;
              return (
                <article key={item.slug} className="rounded-2xl bg-sheet border border-rule p-5 md:p-8">
                  <p className="inline-flex items-center gap-2 text-sm font-medium leading-[1.45] text-muted">
                    <span aria-hidden="true" className="w-3 h-3 rounded-full" style={{ backgroundColor: color.swatch }} />
                    {color.label}
                  </p>
                  <h3 className="mt-4 md:mt-6 text-[1.75rem] font-semibold leading-[1.45] text-ink">{item.title}</h3>
                  <p className="mt-4 md:mt-6 text-base leading-[1.45] text-muted">
                    {item.dateLabel && <>{item.dateLabel}<br /></>}
                    {partCount} phần · {slideCount} slide trình chiếu
                  </p>
                  <div className="mt-4 md:mt-6 flex flex-wrap items-center gap-3">
                    <Link href={`/worship/editor?slug=${item.slug}`} className={PRIMARY_BUTTON}>
                      Mở soạn lễ
                    </Link>
                    <Link href={`/worship/${item.slug}/present`} className={OUTLINE_BUTTON}>
                      Mở màn hình chiếu <span aria-hidden="true">&rarr;</span>
                    </Link>
                    <Link
                      href={`/worship/${item.slug}/control`}
                      className="inline-flex items-center min-h-10 md:min-h-[52px] px-2 text-sm md:text-base font-medium text-marian underline-offset-4 hover:underline"
                    >
                      Điều khiển từ điện thoại
                    </Link>
                  </div>
                </article>
              );
            })
          )}
        </section>

        <aside className="rounded-2xl bg-sunken border border-rule p-5 md:p-8">
          <h2 className="text-[1.75rem] font-semibold leading-[1.45] text-marian">
            Một bộ lễ,
            <br />
            ba màn hình.
          </h2>
          <ol className="mt-5 md:mt-6 flex flex-col gap-5 md:gap-6">
            {SCREENS.map(([num, title, desc]) => (
              <li key={num} className="grid grid-cols-[auto_1fr] gap-x-4">
                <span className="text-sm font-bold leading-[1.45] text-rubric">{num}</span>
                <span className="text-base font-semibold leading-[1.45] text-ink">{title}</span>
                <span className="col-start-2 mt-1 text-sm leading-[1.45] text-muted">{desc}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>

      <ol aria-label="Bốn phần Thánh Lễ" className="mt-6 md:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {MASS_PARTS.map(([num, title, line1, line2]) => (
          <li key={num} className="rounded-xl border border-rule p-4 md:p-5">
            <p className="text-sm font-bold leading-[1.45] text-rubric">{num}</p>
            <p className="mt-2 md:mt-3 text-xl font-semibold leading-[1.45] text-ink">{title}</p>
            <p className="mt-2 md:mt-3 text-sm leading-[1.45] text-muted">
              {line1}
              <br />
              {line2}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
