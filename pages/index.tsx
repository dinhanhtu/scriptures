import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import PrayerAnimation from "../components/prayer-animation";
import RosaryLectern from "../components/rosary-lectern";
import {
  extractOpeningExcerpt,
  getRosaryMeta,
  getRosarySlugForWeekday,
  ROMAN_DAYS,
  ROSARY_MYSTERIES,
} from "../lib/liturgy";

export default function Home() {
  const allScripture = useQuery(api.scriptures.getAll);
  const [todayRosarySlug, setTodayRosarySlug] = useState<string | null>(null);

  useEffect(() => {
    setTodayRosarySlug(getRosarySlugForWeekday(new Date().getDay()));
  }, []);

  const novenaDays = (allScripture ?? [])
    .filter((item) => item.name === "Tuần 9 ngày")
    .sort((a, b) => a.order - b.order);

  const rosaryItems = ROSARY_MYSTERIES.map((meta) =>
    (allScripture ?? []).find((item) => item.slug === meta.slug)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div>
      <Head>
        <title>Sách Kinh · Mẹ Hằng Cứu Giúp &amp; Kinh Mân Côi</title>
        <meta name="description" content="Sách kinh cầu nguyện trực tuyến: Tuần Cửu Nhật Kính Đức Mẹ Hằng Cứu Giúp và Bốn Mùa Kinh Lần Hạt Mân Côi, tích hợp giọng đọc tiếng Việt." />
      </Head>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="rubric-kicker mb-3">Sách Kinh Cầu Nguyện Công Giáo</p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-ink leading-[1.08] tracking-tight">
                Khẩn cầu cùng{" "}
                <span className="text-marian">Mẹ Hằng Cứu Giúp</span>{" "}
                &amp; Kinh Mân Côi
              </h1>
              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl mt-5">
                Chín ngày Tuần Cửu Nhật sốt sắng và bốn mùa Mầu Nhiệm Mân Côi theo
                lịch phụng vụ hằng tuần, trình bày trên trang giấy kem dễ đọc và có
                thể lắng nghe bằng giọng đọc tiếng Việt.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-rule flex flex-wrap items-center gap-3">
              <Link href={novenaDays[0] ? `/scriptures/${novenaDays[0].slug}` : "#tuan-9-ngay"} className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 bg-marian text-marian-fg text-sm font-medium rounded-md hover:bg-marian-hover transition-colors duration-150">
                Bắt đầu Ngày Thứ Nhất <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link href="/worship" className="inline-flex items-center gap-2 min-h-11 px-4 py-2.5 border border-rubric/40 bg-rubric-tint text-rubric text-sm font-semibold rounded-md hover:border-rubric transition-colors duration-150">
                Chiếu Slide Thánh Lễ <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link href="#kinh-man-coi" className="inline-flex items-center min-h-11 px-4 py-2.5 border border-rule bg-sheet text-ink text-sm font-medium rounded-md hover:border-marian transition-colors duration-150">
                Bốn Mùa Mân Côi
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <RosaryLectern mysteries={rosaryItems} />
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6" aria-hidden="true">
        <div className="flex items-center gap-3 text-rubric">
          <span className="h-px flex-1 bg-rule" />
          <span className="font-display text-lg">&#10016;</span>
          <span className="h-px flex-1 bg-rule" />
        </div>
      </div>

      {allScripture === undefined ? (
        <div className="flex flex-col justify-center items-center py-24 gap-2">
          <PrayerAnimation size={96} />
          <p className="font-serif italic text-sm text-muted">Đang mở Sách Kinh…</p>
        </div>
      ) : (
        <>
          <section id="tuan-9-ngay" className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-16 scroll-mt-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                <p className="rubric-kicker mb-1.5">Phần I &middot; Chín Ngày Liên Tiếp</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                  Tuần Cửu Nhật Mẹ Hằng Cứu Giúp
                </h2>
              </div>
              <p className="text-xs font-medium text-muted">{novenaDays.length} bài kinh nguyện theo thứ tự</p>
            </div>

            <ol className="missal-folio rounded-lg divide-y divide-rule">
              {novenaDays.map((item, idx) => (
                <li key={item.slug}>
                  <Link
                    href={`/scriptures/${item.slug}`}
                    className="grid grid-cols-1 md:grid-cols-12 items-baseline gap-2 md:gap-6 px-5 sm:px-7 py-5 hover:bg-sunken/45 transition-colors duration-150 group"
                  >
                    <div className="md:col-span-4 flex items-baseline gap-4">
                      <span className="text-2xl sm:text-3xl font-extrabold text-rubric w-14 shrink-0 tabular-nums">
                        {ROMAN_DAYS[idx] ?? idx + 1}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-ink group-hover:text-marian transition-colors duration-150">
                        {item.topic}
                      </h3>
                    </div>
                    <p className="md:col-span-6 text-sm text-muted leading-relaxed pl-[4.5rem] md:pl-0">
                      {extractOpeningExcerpt(item.content, 115)}
                    </p>
                    <div className="md:col-span-2 pl-[4.5rem] md:pl-0 md:text-right text-xs font-semibold text-marian">
                      Đọc kinh <span aria-hidden="true">&rarr;</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          <section className="bg-marian text-marian-fg py-14 sm:py-16 my-4">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase opacity-80 mb-4">
                Lời Khẩn Nguyện Mở Đầu
              </p>
              <blockquote className="text-xl sm:text-2xl font-semibold leading-relaxed">
                &ldquo;Lạy Mẹ Hằng Cứu Giúp, còn gì thỏa lòng con bằng được đến khẩn
                cầu dưới bức chân dung Mẹ hay làm phép lạ?&rdquo;
              </blockquote>
              <p className="text-xs tracking-wide opacity-80 mt-4">
                &mdash; Tuần Cửu Nhật, Ngày Thứ Nhất
              </p>
            </div>
          </section>

          <section
            id="kinh-man-coi"
            className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-8 scroll-mt-20"
          >
            <div className="mb-8">
              <p className="rubric-kicker mb-1.5">Phần II &middot; Chuỗi Hạt Hằng Ngày</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                Kinh Lần Hạt Mân Côi
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {rosaryItems.map((item) => {
                const meta = getRosaryMeta(item.slug);
                const isToday = item.slug === todayRosarySlug;
                return (
                  <Link
                    key={item.slug}
                    href={`/scriptures/${item.slug}`}
                    className={`missal-folio rounded-lg p-6 sm:p-7 flex flex-col justify-between hover:bg-sunken/40 transition-colors duration-150 group ${
                      isToday ? "ring-1 ring-rubric" : ""
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="rubric-kicker">{meta?.daysLabel ?? "Kinh Mân Côi"}</span>
                        {isToday && (
                          <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-rubric text-marian-fg">Hôm nay</span>
                        )}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight group-hover:text-marian transition-colors duration-150">
                        {item.topic}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed mt-2.5">
                        {extractOpeningExcerpt(item.content, 130)}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-rule flex items-center justify-between text-xs font-semibold text-marian">
                      <span>Năm chục hạt &middot; Suy niệm</span>
                      <span>Lần hạt <span aria-hidden="true">&rarr;</span></span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
