import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import ListeningControls from "../../components/listening-controls";
import PrayerAnimation from "../../components/prayer-animation";
import { stripHtmlForSpeech } from "../../lib/speech";
import { OUTLINE_BUTTON } from "../../lib/button-styles";
import { useReadingPosition } from "../../hooks/useReadingPosition";
import { formatPrayerHtml, getRosaryMeta, ROMAN_DAYS, splitLeadParagraph } from "../../lib/liturgy";

type FontScale = "sm" | "md" | "lg";

// Font size only; .prayer-prose keeps the 36/22 line-height ratio at every step.
const FONT_SCALE_SIZE: Record<FontScale, string> = { sm: "1.1875rem", md: "1.375rem", lg: "1.625rem" };
const FONT_SCALE_OPTIONS = [
  ["sm", "A−", "Chữ nhỏ"],
  ["md", "A", "Chữ vừa"],
  ["lg", "A+", "Chữ lớn"],
] as const;
const STORAGE_KEY = "sach-kinh-font-scale";

function ScripturePage() {
  const router = useRouter();
  const { slug } = router.query;
  const [fontScale, setFontScale] = useState<FontScale>("md");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "sm" || saved === "md" || saved === "lg") setFontScale(saved);
  }, []);

  const updateFontScale = (next: FontScale) => {
    setFontScale(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  const currentSlug = typeof slug === "object" && slug !== null ? slug[0] : null;
  const scripture = useQuery(api.scriptures.getBySlug, currentSlug ? { slug: currentSlug } : "skip");
  const allScripture = useQuery(api.scriptures.getAll);
  useReadingPosition(currentSlug, Boolean(scripture));

  if (scripture === undefined) {
    return (
      <div className="min-h-screen bg-paper flex flex-col justify-center items-center gap-2">
        <PrayerAnimation size={96} />
        <p className="text-sm text-muted">Đang mở bài kinh…</p>
      </div>
    );
  }

  if (scripture === null) {
    return (
      <main className="min-h-screen bg-paper max-w-xl mx-auto px-6 py-20 text-center">
        <PrayerAnimation size={104} loop={false} className="mx-auto mb-3" />
        <p className="rubric-kicker mb-2">Không tìm thấy</p>
        <h1 className="text-[2rem] font-bold leading-[1.45] text-ink mb-3">Chưa có bài kinh này</h1>
        <p className="text-muted text-base mb-6">Xin quay về mục lục để chọn ngày Tuần Cửu Nhật hoặc Năm Sự Mân Côi.</p>
        <Link href="/" className={OUTLINE_BUTTON}>
          <span aria-hidden="true">&larr;</span> Về mục lục
        </Link>
      </main>
    );
  }

  const isRosary = scripture.name === "Kinh Mân Côi";
  const bookLabel = isRosary ? "Kinh Mân Côi" : "Tuần Cửu Nhật";
  const listHref = isRosary ? "/#kinh-man-coi" : "/#tuan-9-ngay";
  const novenaIndex = (allScripture ?? [])
    .filter((s) => s.name === scripture.name)
    .sort((a, b) => a.order - b.order)
    .findIndex((s) => s.slug === scripture.slug);
  const kicker = isRosary
    ? (getRosaryMeta(scripture.slug)?.daysLabel ?? bookLabel)
    : `Ngày ${ROMAN_DAYS[novenaIndex] ?? novenaIndex + 1}`;
  const { lead, body } = isRosary ? splitLeadParagraph(scripture.content) : { lead: null, body: scripture.content };
  const nextEntry = (allScripture ?? []).find((s) => s.slug === scripture.next);

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <Head>
        <title>{`${scripture.topic} · ${bookLabel} | Sách Kinh`}</title>
      </Head>

      <header className="sticky top-0 z-30 bg-sheet px-5 py-3 md:py-4">
        <div className="max-w-[720px] mx-auto flex items-center gap-3">
          <Link
            href={listHref}
            aria-label={`Về mục lục ${bookLabel}`}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg md:w-14 md:h-14 md:rounded-xl bg-sheet border border-rule text-ink text-base md:text-lg hover:border-marian transition-colors duration-150"
          >
            <span aria-hidden="true">&larr;</span>
          </Link>
          <p className="text-lg font-semibold leading-[1.45] text-marian">{bookLabel}</p>
        </div>
      </header>

      <main id="main-content" className="flex-1 w-full max-w-[720px] mx-auto px-6 pt-6 pb-10">
        <p className="rubric-kicker">{kicker}</p>
        <h1 className="mt-2 text-[2rem] font-bold leading-[1.45] text-ink">{scripture.topic}</h1>
        {lead && <p className="mt-2 text-lg font-medium leading-[1.45] text-muted max-w-[34ch]">{lead}</p>}

        <div
          role="group"
          aria-label="Cỡ chữ bài kinh"
          className="my-6 flex w-fit gap-1 p-1 rounded-xl bg-sunken"
        >
          {FONT_SCALE_OPTIONS.map(([key, label, name]) => (
            <button
              key={key}
              type="button"
              aria-label={name}
              aria-pressed={fontScale === key}
              onClick={() => updateFontScale(key)}
              className={`w-11 h-10 rounded-lg md:w-16 md:h-[52px] text-sm md:text-base font-semibold border transition-colors duration-150 cursor-pointer ${
                fontScale === key
                  ? "bg-marian text-marian-fg border-marian"
                  : "bg-sheet text-ink border-rule hover:border-marian"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div
          className="prayer-prose"
          style={{ fontSize: FONT_SCALE_SIZE[fontScale] }}
          dangerouslySetInnerHTML={{ __html: formatPrayerHtml(body) }}
        />
      </main>

      <div className="sticky bottom-0 z-30">
        <ListeningControls text={`${bookLabel}, ${scripture.topic}. ${stripHtmlForSpeech(scripture.content)}`} />
        <nav aria-label="Chuyển bài" className="bg-paper px-5 py-3 md:py-4">
          <div className="max-w-[720px] mx-auto flex items-center justify-between gap-2">
            <Link href={listHref} className={`${OUTLINE_BUTTON} px-4! md:px-5!`}>
              <span aria-hidden="true">&larr;</span> {isRosary ? "Mầu nhiệm" : "Chín ngày"}
            </Link>
            <Link
              href={`/scriptures/${scripture.next}`}
              aria-label={nextEntry ? `Tiếp: ${nextEntry.topic}` : "Bài tiếp theo"}
              className={`${OUTLINE_BUTTON} px-4! md:px-5!`}
            >
              Tiếp <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}

ScripturePage.fullBleed = true;

export default ScripturePage;
