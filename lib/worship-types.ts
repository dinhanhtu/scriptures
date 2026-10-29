export type LiturgicalColor = "green" | "white" | "red" | "purple";

export type ProjectorTheme = "sanctuary-dark" | "missal-ivory";

export type MassPreset = "chua-nhat" | "ngay-thuong" | "mua-chay";

export type WorshipPartGroup = "dau-le" | "loi-chua" | "thanh-the" | "ket-le";

export type WorshipSectionKind =
  | "ca-nhap-le"
  | "sam-hoi-thuong-xot"
  | "kinh-vinh-danh"
  | "bai-doc-1"
  | "dap-ca"
  | "bai-doc-2"
  | "tung-ho-tin-mung"
  | "tin-mung"
  | "kinh-tin-kinh"
  | "loi-nguyen-tin-huu"
  | "ca-dang-le"
  | "kinh-thanh-thanh"
  | "kinh-lay-cha"
  | "ca-hiep-le"
  | "ca-ket-le";

export interface WorshipSection {
  kind: WorshipSectionKind;
  group: WorshipPartGroup;
  label: string;
  reference: string;
  refrain?: string;
  acclamation?: string;
  body: string;
  enabled: boolean;
}

export interface WorshipSetData {
  slug: string;
  title: string;
  dateLabel: string;
  liturgicalColor: LiturgicalColor;
  sections: WorshipSection[];
  activeSlide: number;
  blanked: boolean;
  theme: ProjectorTheme;
  hasPin?: boolean;
  updatedAt: number;
}

export type DialogueRole = "leader" | "congregation" | "rubric" | "all";

export interface WorshipDialogueLine {
  role: DialogueRole;
  text: string;
}

export interface WorshipSlide {
  index: number;
  sectionKind: WorshipSectionKind | "cover";
  group: WorshipPartGroup;
  groupLabel: string;
  sectionLabel: string;
  badge?: string;
  reference?: string;
  isRefrain?: boolean;
  lines: WorshipDialogueLine[];
  footerResponse?: string;
}

export const PART_GROUP_LABELS: Record<WorshipPartGroup, string> = {
  "dau-le": "Nghi Thức Đầu Lễ",
  "loi-chua": "Phụng Vụ Lời Chúa",
  "thanh-the": "Phụng Vụ Thánh Thể",
  "ket-le": "Nghi Thức Kết Lễ",
};

export const PROPER_SECTION_KINDS: readonly WorshipSectionKind[] = [
  "ca-nhap-le",
  "bai-doc-1",
  "dap-ca",
  "bai-doc-2",
  "tung-ho-tin-mung",
  "tin-mung",
  "loi-nguyen-tin-huu",
  "ca-dang-le",
  "ca-hiep-le",
  "ca-ket-le",
];

export const LITURGICAL_COLORS: Record<
  LiturgicalColor,
  { label: string; swatch: string; projectorAccent: string }
> = {
  green: { label: "Xanh · Thường Niên", swatch: "#1E6B43", projectorAccent: "#4ADE80" },
  white: { label: "Trắng / Vàng · Lễ Trọng & Đức Mẹ", swatch: "#B78628", projectorAccent: "#F5C451" },
  red: { label: "Đỏ · Chúa Thánh Thần & Tử Đạo", swatch: "#991B1B", projectorAccent: "#F87171" },
  purple: { label: "Tím · Mùa Chay & Mùa Vọng", swatch: "#5B21B6", projectorAccent: "#C084FC" },
};
