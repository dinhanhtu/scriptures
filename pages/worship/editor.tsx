import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import WorshipSectionEditor from "../../components/worship-section-editor";
import { applyMassPreset, buildDefaultMassSections } from "../../lib/worship-ordinary";
import { compileWorshipSlides } from "../../lib/worship-slides";
import {
  LITURGICAL_COLORS,
  LiturgicalColor,
  MassPreset,
  PROPER_SECTION_KINDS,
  WorshipSection,
} from "../../lib/worship-types";

function slugifyVi(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export default function WorshipEditorPage() {
  const router = useRouter();
  const editSlug = typeof router.query.slug === "string" ? router.query.slug : null;
  const existing = useQuery(api.worship.getBySlug, editSlug ? { slug: editSlug } : "skip");
  const saveSet = useMutation(api.worship.save);

  const [title, setTitle] = useState("Thánh Lễ Chúa Nhật");
  const [dateLabel, setDateLabel] = useState("Phụng Vụ Cộng Đoàn");
  const [liturgicalColor, setLiturgicalColor] = useState<LiturgicalColor>("green");
  const [pin, setPin] = useState("1234");
  const [currentPin, setCurrentPin] = useState("");
  const [sections, setSections] = useState<WorshipSection[]>(() => buildDefaultMassSections("chua-nhat"));
  const [filterMode, setFilterMode] = useState<"proper" | "all">("proper");
  const [loadedSlug, setLoadedSlug] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    if (existing && existing.slug !== loadedSlug) {
      setTitle(existing.title);
      setDateLabel(existing.dateLabel);
      setLiturgicalColor(existing.liturgicalColor);
      setSections(existing.sections);
      setPin("");
      setLoadedSlug(existing.slug);
    }
  }, [existing, loadedSlug]);

  const compiled = compileWorshipSlides({ title, dateLabel, liturgicalColor, sections });
  const visibleSections =
    filterMode === "proper" ? sections.filter((s) => PROPER_SECTION_KINDS.includes(s.kind)) : sections;

  const handlePreset = (preset: MassPreset) => {
    setSections((prev) => applyMassPreset(prev, preset));
    if (preset === "mua-chay") setLiturgicalColor("purple");
    if (preset === "chua-nhat" && liturgicalColor === "purple") setLiturgicalColor("green");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <Head>
        <title>{editSlug ? "Biên Soạn Bộ Lễ" : "Soạn Bộ Lễ Mới"} · Sách Kinh</title>
      </Head>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <Link href="/worship" className="inline-flex items-center gap-2 min-h-11 text-sm font-medium text-muted hover:text-marian">
          <span aria-hidden="true">&larr;</span> Danh sách Bộ Lễ
        </Link>
        <span className="text-xs font-semibold px-3 py-1.5 rounded bg-rubric-tint text-rubric">
          Tổng cộng {compiled.length} slide trình chiếu
        </span>
      </div>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const targetSlug = editSlug || slugifyVi(title) || `thanh-le-${Date.now()}`;
          setSaving(true);
          setStatusMsg(null);
          try {
            const savedSlug = await saveSet({
              slug: targetSlug,
              title,
              dateLabel,
              liturgicalColor,
              pin,
              currentPin: editSlug ? currentPin : undefined,
              sections,
            });
            const activePin = (pin.trim() || currentPin.trim());
            if (activePin) window.sessionStorage.setItem(`worship-pin:${savedSlug}`, activePin);
            await router.push(`/worship/${savedSlug}/present`);
          } catch (err) {
            setStatusMsg(err instanceof Error ? err.message : "Không thể lưu bộ lễ.");
          } finally {
            setSaving(false);
          }
        }}
        className="space-y-6"
      >
        <section className="missal-folio rounded-lg p-5 sm:p-6 space-y-4">
          <p className="rubric-kicker">Thông Tin Thánh Lễ</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-muted mb-1">Tên Thánh Lễ</label>
              <input required type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full min-h-11 px-3.5 py-2 rounded border border-rule bg-paper text-sm font-semibold text-ink" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted mb-1">Ghi chú ngày / mùa phụng vụ</label>
              <input type="text" value={dateLabel} onChange={(e) => setDateLabel(e.target.value)} className="w-full min-h-11 px-3.5 py-2 rounded border border-rule bg-paper text-sm text-ink" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted mb-1">Màu lễ phục</label>
              <select value={liturgicalColor} onChange={(e) => setLiturgicalColor(e.target.value as LiturgicalColor)} className="w-full min-h-11 px-3 py-2 rounded border border-rule bg-paper text-sm text-ink">
                {(Object.keys(LITURGICAL_COLORS) as LiturgicalColor[]).map((k) => (
                  <option key={k} value={k}>{LITURGICAL_COLORS[k].label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted mb-1">
                {editSlug ? "Mã PIN hiện tại (để lưu cập nhật)" : "Mã PIN điều khiển từ xa"}
              </label>
              <input
                type="text"
                required={Boolean(editSlug && existing?.hasPin)}
                value={editSlug ? currentPin : pin}
                onChange={(e) => (editSlug ? setCurrentPin(e.target.value) : setPin(e.target.value))}
                placeholder={editSlug ? "Nhập mã PIN bộ lễ (mẫu: 1234)" : "Ví dụ: 1234"}
                className="w-full min-h-11 px-3.5 py-2 rounded border border-rule bg-paper text-sm text-ink"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-rule flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-muted">Mẫu nhanh:</span>
              {([["chua-nhat", "Chúa Nhật / Lễ Trọng"], ["ngay-thuong", "Lễ Ngày Thường"], ["mua-chay", "Mùa Chay / Vọng"]] as const).map(([preset, label]) => (
                <button key={preset} type="button" onClick={() => handlePreset(preset)} className="min-h-11 px-3 py-1.5 rounded border border-rule bg-paper text-xs font-semibold text-ink hover:border-marian cursor-pointer">
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              {([["proper", "Phần Riêng (Bài đọc & Thánh ca)"], ["all", "Toàn bộ 15 phần"]] as const).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={filterMode === mode}
                  onClick={() => setFilterMode(mode)}
                  className={`min-h-11 px-3 py-1.5 rounded text-xs font-semibold border cursor-pointer ${
                    filterMode === mode ? "bg-marian text-marian-fg border-marian" : "bg-paper text-muted border-rule"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="space-y-4">
          {visibleSections.map((sec) => (
            <WorshipSectionEditor
              key={sec.kind}
              section={sec}
              slideCount={compiled.filter((s) => s.sectionKind === sec.kind).length}
              onChange={(updated) => setSections((prev) => prev.map((p) => (p.kind === sec.kind ? updated : p)))}
            />
          ))}
        </div>

        {statusMsg && <p role="alert" className="p-3 rounded bg-rubric-tint text-rubric text-sm font-medium">{statusMsg}</p>}

        <div className="sticky bottom-3 z-30 p-3 rounded-lg bg-paper/95 border border-rule flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium text-muted">
            Phần Thường Lễ (Sám Hối, Vinh Danh, Tin Kính, Thánh!, Lạy Cha) đã có sẵn bản chuẩn.
          </span>
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 min-h-11 px-6 py-2.5 bg-marian text-marian-fg text-sm font-semibold rounded-md hover:bg-marian-hover disabled:opacity-60 cursor-pointer">
            {saving ? "Đang lưu…" : "Lưu & Mở Màn Hình Chiếu →"}
          </button>
        </div>
      </form>
    </div>
  );
}
