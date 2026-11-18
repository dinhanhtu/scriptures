import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import WorshipEditorAside from "../../components/worship-editor-aside";
import WorshipEditorOutline from "../../components/worship-editor-outline";
import WorshipInfoCard from "../../components/worship-info-card";
import WorshipSectionEditor from "../../components/worship-section-editor";
import { PRIMARY_BUTTON } from "../../lib/button-styles";
import { applyMassPreset, buildDefaultMassSections } from "../../lib/worship-ordinary";
import { compileWorshipSlides } from "../../lib/worship-slides";
import { LiturgicalColor, MassPreset, WorshipSection, WorshipSectionKind } from "../../lib/worship-types";

const FORM_ID = "worship-editor";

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

function WorshipEditorPage() {
  const router = useRouter();
  const editSlug = typeof router.query.slug === "string" ? router.query.slug : null;
  const existing = useQuery(api.worship.getBySlug, editSlug ? { slug: editSlug } : "skip");
  const saveSet = useMutation(api.worship.save);

  const [title, setTitle] = useState("Thánh Lễ Chúa Nhật");
  const [dateLabel, setDateLabel] = useState("Thường Niên");
  const [liturgicalColor, setLiturgicalColor] = useState<LiturgicalColor>("green");
  const [pin, setPin] = useState("");
  const [sections, setSections] = useState<WorshipSection[]>(() => buildDefaultMassSections("chua-nhat"));
  const [selectedKind, setSelectedKind] = useState<WorshipSectionKind>("ca-nhap-le");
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
  const selectedIndex = Math.max(0, sections.findIndex((s) => s.kind === selectedKind));
  const selected = sections[selectedIndex];
  const selectedSlides = compiled.filter((s) => s.sectionKind === selected?.kind);

  const handlePreset = (preset: MassPreset) => {
    setSections((prev) => applyMassPreset(prev, preset));
    if (preset === "mua-chay") setLiturgicalColor("purple");
    if (preset === "chua-nhat" && liturgicalColor === "purple") setLiturgicalColor("green");
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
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
        pin: editSlug ? "" : pin,
        currentPin: editSlug ? pin : undefined,
        sections,
      });
      if (pin.trim()) window.sessionStorage.setItem(`worship-pin:${savedSlug}`, pin.trim());
      await router.push(`/worship/${savedSlug}/present`);
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Không thể lưu bộ lễ.");
    } finally {
      setSaving(false);
    }
  };

  const saveButton = (
    <button type="submit" form={FORM_ID} disabled={saving} className={`${PRIMARY_BUTTON} w-full`}>
      {saving ? "Đang lưu…" : "Lưu & mở màn hình chiếu"} <span aria-hidden="true">&rarr;</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Head>
        <title>{`${editSlug ? "Biên soạn bộ lễ" : "Soạn bộ lễ mới"} · Sách Kinh`}</title>
      </Head>

      <header className="sticky top-0 z-30 bg-sheet">
        <nav aria-label="Điều hướng soạn lễ" className="max-w-[1440px] mx-auto flex flex-col items-start gap-2 px-6 py-4 md:flex-row md:items-center md:justify-between md:gap-6 md:px-8 md:py-6">
          <div className="flex flex-col items-start gap-2 md:flex-row md:items-center md:gap-6">
            <Link href="/" className="text-[1.375rem] font-bold leading-[1.45] text-marian">Sách Kinh</Link>
            <ol className="flex items-center gap-2 text-sm font-medium leading-[1.45] text-muted">
              <li><span aria-hidden="true">/ </span><Link href="/worship" className="hover:text-ink">Thánh Lễ</Link></li>
              <li aria-current="page"><span aria-hidden="true">/ </span>{editSlug ? "Biên soạn bộ lễ" : "Soạn bộ lễ"}</li>
            </ol>
          </div>
          <div className="hidden md:block">{saveButton}</div>
        </nav>
      </header>

      <main id="main-content" className="max-w-[1440px] mx-auto px-6 md:px-8 py-6">
        <p className="rubric-kicker">Thông tin &amp; nội dung Thánh Lễ</p>
        <h1 className="mt-1 text-[1.75rem] font-bold leading-[1.45] text-ink">{title || "Bộ lễ mới"}</h1>

        {statusMsg && (
          <p role="alert" className="mt-4 p-3 rounded-lg bg-rubric-tint border border-rubric text-rubric text-sm font-medium">
            {statusMsg}
          </p>
        )}

        <form
          id={FORM_ID}
          onSubmit={handleSubmit}
          className="mt-6 grid grid-cols-1 lg:grid-cols-[288px_minmax(0,1fr)] xl:grid-cols-[288px_minmax(0,1fr)_416px] gap-6 items-start"
        >
          <div className="order-2 lg:order-none">
            <WorshipEditorOutline
              sections={sections}
              selectedKind={selected?.kind ?? selectedKind}
              onSelect={setSelectedKind}
              onPreset={handlePreset}
            />
          </div>

          {/* Phones stack info → outline → section (Figma mobile); `contents` lets the grid reorder them. */}
          <div className="contents lg:flex lg:flex-col lg:gap-6 lg:min-w-0">
            <div className="order-1 lg:order-none min-w-0">
            <WorshipInfoCard
              title={title}
              dateLabel={dateLabel}
              liturgicalColor={liturgicalColor}
              pin={pin}
              isEditing={Boolean(editSlug)}
              pinRequired={Boolean(editSlug && existing?.hasPin)}
              onTitle={setTitle}
              onDateLabel={setDateLabel}
              onColor={setLiturgicalColor}
              onPin={setPin}
            />
            </div>
            {selected && (
              <div className="order-3 lg:order-none min-w-0">
              <WorshipSectionEditor
                key={selected.kind}
                section={selected}
                number={selectedIndex + 1}
                slideCount={selectedSlides.length}
                onChange={(updated) => setSections((prev) => prev.map((p) => (p.kind === updated.kind ? updated : p)))}
              />
              </div>
            )}
          </div>

          <div className="order-4 lg:order-none lg:col-start-2 xl:col-start-auto">
            <WorshipEditorAside
              previewSlide={selectedSlides[0]}
              totalSlides={compiled.length}
              pin={pin}
              isEditing={Boolean(editSlug)}
            />
          </div>
        </form>
      </main>

      <div className="md:hidden sticky bottom-0 z-30 bg-sheet px-6 py-4">{saveButton}</div>
    </div>
  );
}

WorshipEditorPage.fullBleed = true;

export default WorshipEditorPage;
