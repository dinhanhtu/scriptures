import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import Card from "../../components/card";
import PrayerAnimation from "../../components/prayer-animation";
import TtsButton from "../../components/tts-button";
import { stripHtmlForSpeech } from "../../lib/speech";
import {
  formatPrayerHtml,
  getRosaryMeta,
  ROMAN_DAYS,
  ROSARY_MYSTERIES,
} from "../../lib/liturgy";

type FontScale = "sm" | "md" | "lg";

const FONT_SCALE_SIZE: Record<FontScale, string> = {
  sm: "1rem",
  md: "1.125rem",
  lg: "1.25rem",
};

const STORAGE_KEY = "sach-kinh-font-scale";

function ScripturePage() {
  const router = useRouter();
  const { slug } = router.query;
  const [fontScale, setFontScale] = useState<FontScale>("md");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "sm" || saved === "md" || saved === "lg") {
      setFontScale(saved);
    }
  }, []);

  const updateFontScale = (next: FontScale) => {
    setFontScale(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  const currentSlug = typeof slug === "object" && slug !== null ? slug[0] : null;
  const scripture = useQuery(
    api.scriptures.getBySlug,
    currentSlug ? { slug: currentSlug } : "skip"
  );
  const allScripture = useQuery(api.scriptures.getAll);

  if (scripture === undefined) {
    return (
      <div className="flex flex-col justify-center items-center py-32 gap-2">
        <PrayerAnimation size={96} />
        <p className="font-serif italic text-sm text-muted">Đang mở bài kinh…</p>
      </div>
    );
  }

  if (scripture === null) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <PrayerAnimation size={104} loop={false} className="mx-auto mb-3" />
        <p className="rubric-kicker mb-2">Không Tìm Thấy</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-3">
          Chưa có bài kinh này trong Sách Kinh
        </h1>
        <p className="font-serif text-muted text-base mb-6">
          Xin quay về mục lục để chọn ngày Tuần Cửu Nhật hoặc Năm Sự Mân Côi.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 bg-marian text-marian-fg text-sm font-medium rounded-md hover:bg-marian-hover transition-colors duration-150"
        >
          <span aria-hidden="true">&larr;</span>
          <span>Về mục lục Sách Kinh</span>
        </Link>
      </div>
    );
  }

  const isRosary = scripture.name === "Kinh Mân Côi";
  const rosaryMeta = getRosaryMeta(scripture.slug);
  const siblings = isRosary
    ? ROSARY_MYSTERIES.map((m) =>
        (allScripture ?? []).find((s) => s.slug === m.slug)
      ).filter((s): s is NonNullable<typeof s> => Boolean(s))
    : (allScripture ?? [])
        .filter((s) => s.name === scripture.name)
        .sort((a, b) => a.order - b.order);

  const nextEntry = (allScripture ?? []).find((s) => s.slug === scripture.next);
  const nextLabel = nextEntry
    ? `${isRosary ? "Tiếp theo" : "Ngày tiếp"}: ${nextEntry.topic}`
    : isRosary
      ? "Mầu nhiệm tiếp theo"
      : "Ngày tiếp theo";

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <Head>
        <title>
          {scripture.topic} — {scripture.name} | Sách Kinh
        </title>
      </Head>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <Link
          href={isRosary ? "/#kinh-man-coi" : "/#tuan-9-ngay"}
          className="inline-flex items-center gap-2 min-h-11 text-sm font-medium text-muted hover:text-marian transition-colors duration-150"
        >
          <span aria-hidden="true">&larr;</span>
          <span>Mục lục {scripture.name}</span>
        </Link>
      </div>

      {siblings.length > 1 && (
        <nav
          aria-label={`Chọn bài trong ${scripture.name}`}
          className="flex flex-wrap items-center gap-1.5 mb-6"
        >
          {siblings.map((item, idx) => {
            const active = item.slug === scripture.slug;
            const chipLabel = isRosary
              ? (getRosaryMeta(item.slug)?.shortLabel ?? item.topic)
              : `Ngày ${ROMAN_DAYS[idx] ?? idx + 1}`;
            return (
              <Link
                key={item.slug}
                href={`/scriptures/${item.slug}`}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center justify-center min-h-11 px-3 py-1.5 rounded text-xs font-semibold border transition-colors duration-150 ${
                  active
                    ? "bg-marian text-marian-fg border-marian"
                    : "bg-sheet text-muted border-rule hover:text-ink hover:border-marian/45"
                }`}
              >
                {chipLabel}
              </Link>
            );
          })}
        </nav>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 p-3 rounded-lg bg-sunken/70 border border-rule">
        <TtsButton
          text={`${scripture.name}, ${scripture.topic}. ${stripHtmlForSpeech(scripture.content)}`}
        />

        <div
          role="group"
          aria-label="Cỡ chữ bài kinh"
          className="inline-flex items-center gap-1 ml-auto"
        >
          <span className="text-xs text-muted mr-1.5">Cỡ chữ</span>
          {(
            [
              ["sm", "A-"],
              ["md", "A"],
              ["lg", "A+"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={fontScale === key}
              onClick={() => updateFontScale(key)}
              className={`min-h-11 min-w-11 px-2.5 rounded text-xs font-semibold border transition-colors duration-150 cursor-pointer ${
                fontScale === key
                  ? "bg-ink text-paper border-ink"
                  : "bg-sheet text-muted border-rule hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <Card
        title={scripture.topic}
        subtitle={scripture.name}
        rubricMeta={rosaryMeta?.daysLabel}
        link={`/scriptures/${scripture.next}`}
        linkName={nextLabel}
      >
        <div
          className="prayer-prose"
          style={{ fontSize: FONT_SCALE_SIZE[fontScale] }}
          dangerouslySetInnerHTML={{ __html: formatPrayerHtml(scripture.content) }}
        />
      </Card>
    </div>
  );
}

export default ScripturePage;
