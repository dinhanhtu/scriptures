import { useEffect, useState } from "react";
import Link from "next/link";
import {
  extractOpeningExcerpt,
  getRosarySlugForWeekday,
  ROSARY_MYSTERIES,
  ScriptureEntry,
  WEEKDAY_NAMES_VI,
} from "../lib/liturgy";

interface RosaryLecternProps {
  mysteries: ScriptureEntry[];
}

const PATER_NODES = [
  { cx: 56, cy: 78 },
  { cx: 88, cy: 36 },
  { cx: 152, cy: 36 },
  { cx: 184, cy: 78 },
] as const;

const AVE_BEADS = [
  { cx: 48, cy: 102 },
  { cx: 50, cy: 60 },
  { cx: 68, cy: 44 },
  { cx: 108, cy: 28 },
  { cx: 120, cy: 26 },
  { cx: 132, cy: 28 },
  { cx: 172, cy: 44 },
  { cx: 190, cy: 60 },
  { cx: 192, cy: 102 },
] as const;

export default function RosaryLectern({ mysteries }: RosaryLecternProps) {
  const [todayWeekday, setTodayWeekday] = useState<number | null>(null);
  const [activeSlug, setActiveSlug] = useState<string>(ROSARY_MYSTERIES[0].slug);

  useEffect(() => {
    const day = new Date().getDay();
    setTodayWeekday(day);
    setActiveSlug(getRosarySlugForWeekday(day));
  }, []);

  const activeMeta =
    ROSARY_MYSTERIES.find((m) => m.slug === activeSlug) ?? ROSARY_MYSTERIES[0];
  const activeIndex = ROSARY_MYSTERIES.findIndex((m) => m.slug === activeMeta.slug);
  const activeEntry = mysteries.find((m) => m.slug === activeMeta.slug) ?? mysteries[0];
  const todaySlug = todayWeekday !== null ? getRosarySlugForWeekday(todayWeekday) : null;

  return (
    <aside
      aria-label="Suy niệm Kinh Mân Côi theo ngày"
      className="missal-folio rounded-lg p-5 sm:p-6 flex flex-col justify-between"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-rule">
          <span className="rubric-kicker">Mân Côi Theo Ngày</span>
          {todayWeekday !== null && (
            <span className="text-xs font-medium px-2.5 py-1 rounded bg-rubric-tint text-rubric">
              Hôm nay &middot; {WEEKDAY_NAMES_VI[todayWeekday]}
            </span>
          )}
        </div>

        <figure className="my-4 flex flex-col items-center" aria-hidden="true">
          <svg viewBox="0 0 240 186" className="w-48 h-36 overflow-visible" fill="none">
            <path
              className="rosary-cord"
              d="M120 122 C 62 122, 44 96, 56 68 C 68 38, 92 26, 120 26 C 148 26, 172 38, 184 68 C 196 96, 178 122, 120 122 Z"
              stroke="#C7B89B"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <line className="rosary-pendant-cord" x1="120" y1="122" x2="120" y2="150" stroke="#C7B89B" strokeWidth="1.5" />
            {AVE_BEADS.map((b, i) => (
              <circle key={i} className="rosary-decade-bead" cx={b.cx} cy={b.cy} r="3.2" fill="#D8CEBC" stroke="#5C5347" strokeWidth="0.9" />
            ))}
            {PATER_NODES.map((node, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <g key={ROSARY_MYSTERIES[idx].slug} className="rosary-pater-bead">
                  {isSelected && <circle cx={node.cx} cy={node.cy} r="12" fill="#F7ECEA" stroke="#8F2429" strokeWidth="1" />}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={isSelected ? "6.5" : "5"}
                    fill={isSelected ? "#8F2429" : "#FFFDF9"}
                    stroke={isSelected ? "#8F2429" : "#19345E"}
                    strokeWidth="1.8"
                  />
                </g>
              );
            })}
            <polygon className="rosary-centerpiece" points="120,114 128,122 120,130 112,122" fill="#19345E" stroke="#FFFDF9" strokeWidth="1.2" />
            <circle cx="120" cy="138" r="2.6" fill="#8F2429" />
            <g className="rosary-crucifix">
              <path d="M120 148 V178 M109 158 H131" stroke="#19345E" strokeWidth="3.6" strokeLinecap="round" />
              <circle cx="120" cy="158" r="2.2" fill="#FAF6EE" />
            </g>
          </svg>
        </figure>

        <div
          role="tablist"
          aria-label="Chọn Năm Sự Mân Côi"
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-1.5 mb-4"
        >
          {ROSARY_MYSTERIES.map((m) => {
            const selected = m.slug === activeMeta.slug;
            const isToday = m.slug === todaySlug;
            return (
              <button
                key={m.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveSlug(m.slug)}
                className={`min-h-11 px-2.5 py-1.5 rounded text-xs font-semibold border transition-colors duration-150 cursor-pointer flex items-center justify-center gap-1.5 ${
                  selected
                    ? "bg-marian text-marian-fg border-marian"
                    : "bg-paper text-ink border-rule hover:border-marian/50"
                }`}
              >
                <span>{m.shortLabel}</span>
                {isToday && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      selected ? "bg-marian-fg" : "bg-rubric"
                    }`}
                    title="Mầu nhiệm hôm nay"
                  />
                )}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-medium text-rubric tracking-wide">
          {activeMeta.daysLabel}
        </p>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink mt-1">
          {activeEntry ? activeEntry.topic : `Năm ${activeMeta.shortLabel}`}
        </h2>
        {activeEntry && (
          <p className="text-sm text-muted leading-relaxed mt-2">
            {extractOpeningExcerpt(activeEntry.content, 118)}
          </p>
        )}
      </div>

      {activeEntry && (
        <div className="mt-5 pt-4 border-t border-rule flex items-center justify-between gap-3">
          <Link
            href={`/scriptures/${activeEntry.slug}`}
            className="w-full inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 bg-marian text-marian-fg text-sm font-medium rounded-md hover:bg-marian-hover transition-colors duration-150"
          >
            <span>Lần hạt {activeEntry.topic}</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      )}
    </aside>
  );
}
