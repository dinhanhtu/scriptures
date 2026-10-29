import { splitTextForSpeech } from "./speech";
import {
  LITURGICAL_COLORS,
  LiturgicalColor,
  PART_GROUP_LABELS,
  WorshipDialogueLine,
  WorshipSection,
  WorshipSectionKind,
  WorshipSlide,
} from "./worship-types";

const HYMN_KINDS: Partial<Record<WorshipSectionKind, true>> = {
  "ca-nhap-le": true,
  "ca-dang-le": true,
  "ca-hiep-le": true,
  "ca-ket-le": true,
};

function parseDialogueBlock(block: string): WorshipDialogueLine[] {
  return block
    .split(/\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      if (/^\(.*\)$/.test(line)) return { role: "rubric", text: line };
      const leader = line.match(/^(Lm|X|Chủ tế|Phó tế)\s*:\s*(.+)$/i);
      if (leader) return { role: "leader", text: `${leader[1]}: ${leader[2]}` };
      const cong = line.match(/^(Cđ|Đ|Giáo dân)\s*:\s*(.+)$/i);
      if (cong) return { role: "congregation", text: cong[2] };
      return { role: "all", text: line };
    });
}

function chunkReadingBlocks(blocks: string[], maxChars = 230): string[] {
  const result: string[] = [];
  for (const block of blocks) {
    if (block.length <= maxChars) result.push(block);
    else result.push(...splitTextForSpeech(block, maxChars));
  }
  return result;
}

export function compileWorshipSlides(input: {
  title: string;
  dateLabel: string;
  liturgicalColor: LiturgicalColor;
  sections: WorshipSection[];
}): WorshipSlide[] {
  const slides: Omit<WorshipSlide, "index">[] = [];
  const colorMeta = LITURGICAL_COLORS[input.liturgicalColor] ?? LITURGICAL_COLORS.green;

  slides.push({
    sectionKind: "cover",
    group: "dau-le",
    groupLabel: "Thánh Lễ",
    sectionLabel: input.title,
    badge: colorMeta.label,
    reference: input.dateLabel,
    lines: [{ role: "all", text: input.title }],
  });

  for (const sec of input.sections) {
    if (!sec.enabled) continue;
    const base = {
      sectionKind: sec.kind,
      group: sec.group,
      groupLabel: PART_GROUP_LABELS[sec.group],
      sectionLabel: sec.label,
      reference: sec.reference.trim() || undefined,
    };
    const refrain = sec.refrain?.trim() || "";
    const acclamation = sec.acclamation?.trim() || "";
    const blocks = sec.body
      .split(/\n\s*\n/)
      .map((b) => b.trim())
      .filter(Boolean);

    if (HYMN_KINDS[sec.kind]) {
      if (sec.kind === "ca-ket-le" && acclamation) {
        slides.push({ ...base, badge: "Nghi Thức Giải Tán", lines: parseDialogueBlock(acclamation) });
      }
      if (blocks.length === 0 && refrain) {
        slides.push({ ...base, badge: "Điệp khúc", isRefrain: true, lines: [{ role: "congregation", text: refrain }] });
      }
      blocks.forEach((verse, idx) => {
        slides.push({
          ...base,
          badge: blocks.length > 1 ? `Câu ${idx + 1}/${blocks.length}` : undefined,
          lines: [{ role: "all", text: verse }],
          footerResponse: refrain ? `ĐK: ${refrain}` : undefined,
        });
        if (refrain) {
          slides.push({ ...base, badge: "Điệp khúc", isRefrain: true, lines: [{ role: "congregation", text: refrain }] });
        }
      });
      if ((sec.kind === "ca-dang-le" || sec.kind === "ca-hiep-le") && acclamation) {
        const title = sec.kind === "ca-hiep-le" ? "Kinh Rước Lễ Thiêng Liêng" : "Lời Thưa Tiến Lễ";
        slides.push({ ...base, sectionLabel: title, lines: parseDialogueBlock(acclamation) });
      }
      continue;
    }

    if (sec.kind === "dap-ca") {
      if (refrain) {
        slides.push({ ...base, badge: "Câu Đáp", isRefrain: true, lines: [{ role: "congregation", text: refrain }] });
      }
      blocks.forEach((verse, idx) => {
        slides.push({
          ...base,
          badge: `Câu ${idx + 1}/${blocks.length}`,
          lines: [{ role: "leader", text: verse }],
          footerResponse: refrain ? `Đáp: ${refrain}` : undefined,
        });
        if (refrain) {
          slides.push({ ...base, badge: "Câu Đáp", isRefrain: true, lines: [{ role: "congregation", text: refrain }] });
        }
      });
      continue;
    }

    if (sec.kind === "tung-ho-tin-mung") {
      if (!refrain && blocks.length === 0) continue;
      const verseText = blocks.join(" ");
      const lines: WorshipDialogueLine[] = [];
      if (refrain) lines.push({ role: "congregation", text: refrain });
      if (verseText) lines.push({ role: "leader", text: verseText });
      if (refrain) lines.push({ role: "congregation", text: refrain });
      slides.push({ ...base, isRefrain: true, lines });
      continue;
    }

    if (sec.kind === "bai-doc-1" || sec.kind === "bai-doc-2" || sec.kind === "tin-mung") {
      if (blocks.length === 0) continue;
      if (sec.kind === "tin-mung") {
        slides.push({
          ...base,
          badge: "Khởi đầu Tin Mừng",
          lines: [
            { role: "leader", text: "Lm: Chúa ở cùng anh chị em." },
            { role: "congregation", text: "Và ở cùng cha." },
            { role: "leader", text: `Lm: ${acclamation || "Tin Mừng Chúa Giêsu Kitô."}` },
            { role: "congregation", text: "Lạy Chúa, vinh danh Chúa." },
          ],
        });
      }
      const chunks = chunkReadingBlocks(blocks, 230);
      const closing =
        sec.kind === "tin-mung"
          ? "Đó là Lời Chúa. — Đáp: Lạy Chúa Kitô, ngợi khen Chúa."
          : "Đó là Lời Chúa. — Đáp: Tạ ơn Chúa.";
      chunks.forEach((chunk, idx) => {
        slides.push({
          ...base,
          badge: `${idx + 1}/${chunks.length}`,
          lines: [{ role: "all", text: chunk }],
          footerResponse: idx === chunks.length - 1 ? closing : undefined,
        });
      });
      continue;
    }

    if (sec.kind === "loi-nguyen-tin-huu") {
      blocks.forEach((item, idx) => {
        slides.push({
          ...base,
          badge: `Ý nguyện ${idx + 1}/${blocks.length}`,
          lines: [{ role: "leader", text: item }],
          footerResponse: refrain ? `Đáp: ${refrain}` : undefined,
        });
      });
      continue;
    }

    for (const block of blocks) {
      slides.push({ ...base, lines: parseDialogueBlock(block) });
    }
  }

  return slides.map((s, index) => ({ ...s, index }));
}

export function getSectionAnchors(slides: WorshipSlide[]): WorshipSlide[] {
  const seen: Record<string, true> = {};
  return slides.filter((s) => {
    if (seen[s.sectionKind]) return false;
    seen[s.sectionKind] = true;
    return true;
  });
}
