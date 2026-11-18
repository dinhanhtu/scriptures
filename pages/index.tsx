import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import PrayerAnimation from "../components/prayer-animation";
import { getRosarySlugForWeekday, ROMAN_DAYS, ROSARY_MYSTERIES } from "../lib/liturgy";

export default function Home() {
  const allScripture = useQuery(api.scriptures.getAll);
  const [todayRosarySlug, setTodayRosarySlug] = useState<string | null>(null);

  useEffect(() => {
    setTodayRosarySlug(getRosarySlugForWeekday(new Date().getDay()));
  }, []);

  const novenaDays = (allScripture ?? [])
    .filter((item) => item.name === "Tuần 9 ngày")
    .sort((a, b) => a.order - b.order);

  const rosaryItems = ROSARY_MYSTERIES.map((meta) => ({
    meta,
    entry: (allScripture ?? []).find((item) => item.slug === meta.slug),
  })).filter((item) => Boolean(item.entry));

  return (
    <div className="max-w-[1440px] mx-auto p-6 md:px-16 md:py-16">
      <Head>
        <title>Sách Kinh · Mẹ Hằng Cứu Giúp &amp; Kinh Mân Côi</title>
        <meta
          name="description"
          content="Sách kinh cầu nguyện trực tuyến: Tuần Cửu Nhật Kính Đức Mẹ Hằng Cứu Giúp và Bốn Mùa Kinh Lần Hạt Mân Côi, tích hợp giọng đọc tiếng Việt."
        />
      </Head>

      <section className="flex flex-col gap-2">
        <h1 className="text-[2rem] md:text-5xl font-bold leading-[1.45] text-ink">
          Lắng lòng
          <br />
          cùng lời kinh.
        </h1>
        <p className="text-base md:text-lg leading-[1.45] text-muted">
          Đọc thong thả. Lắng nghe bình an.
        </p>
      </section>

      {allScripture === undefined ? (
        <div className="flex flex-col items-center py-24 gap-2">
          <PrayerAnimation size={96} />
          <p className="text-sm text-muted">Đang mở Sách Kinh…</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 mt-6 md:mt-12">
          <section id="tuan-9-ngay" aria-labelledby="novena-title" className="flex flex-col gap-4 scroll-mt-28">
            <p className="rubric-kicker">Tuần Cửu Nhật</p>
            <h2 id="novena-title" className="text-2xl font-semibold leading-[1.45] text-ink">
              Kính Đức Mẹ
              <br />
              Hằng Cứu Giúp
            </h2>
            <p className="text-base leading-[1.45] text-muted">Chọn một trong chín ngày để đọc.</p>
            <ol className="grid grid-cols-3 gap-x-3 gap-y-4">
              {novenaDays.map((item, idx) => (
                <li key={item.slug}>
                  <Link
                    href={`/scriptures/${item.slug}`}
                    aria-label={`Ngày ${ROMAN_DAYS[idx] ?? idx + 1}: ${item.topic}`}
                    className="flex items-center justify-center h-14 md:h-[76px] rounded-xl bg-sheet border border-rule text-2xl font-semibold text-marian hover:border-marian hover:bg-rubric-tint/40 transition-colors duration-150"
                  >
                    {ROMAN_DAYS[idx] ?? idx + 1}
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          <section id="kinh-man-coi" aria-labelledby="rosary-title" className="flex flex-col gap-3 scroll-mt-28">
            <p className="rubric-kicker">Kinh Mân Côi</p>
            <h2 id="rosary-title" className="text-2xl font-semibold leading-[1.45] text-ink">
              Bốn mùa mầu nhiệm
            </h2>
            <ul className="flex flex-col gap-3">
              {rosaryItems.map(({ meta, entry }) => (
                <li key={meta.slug}>
                  <Link
                    href={`/scriptures/${meta.slug}`}
                    className="flex items-center gap-3 p-4 rounded-xl bg-sheet border border-rule hover:border-marian transition-colors duration-150 group"
                  >
                    <span className="flex-1 flex flex-col gap-1">
                      <span className="text-lg font-semibold leading-[1.45] text-marian">{entry?.topic}</span>
                      <span className="text-sm leading-[1.45] text-muted">
                        {meta.daysLabel}
                        {meta.slug === todayRosarySlug && (
                          <span className="text-rubric font-semibold"> · Hôm nay</span>
                        )}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-2xl font-medium text-marian transition-transform duration-150 group-hover:translate-x-0.5"
                    >
                      &rarr;
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
