import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

const worshipSectionValidator = v.object({
  kind: v.union(
    v.literal("ca-nhap-le"),
    v.literal("sam-hoi-thuong-xot"),
    v.literal("kinh-vinh-danh"),
    v.literal("bai-doc-1"),
    v.literal("dap-ca"),
    v.literal("bai-doc-2"),
    v.literal("tung-ho-tin-mung"),
    v.literal("tin-mung"),
    v.literal("kinh-tin-kinh"),
    v.literal("loi-nguyen-tin-huu"),
    v.literal("ca-dang-le"),
    v.literal("kinh-thanh-thanh"),
    v.literal("kinh-lay-cha"),
    v.literal("ca-hiep-le"),
    v.literal("ca-ket-le")
  ),
  group: v.union(
    v.literal("dau-le"),
    v.literal("loi-chua"),
    v.literal("thanh-the"),
    v.literal("ket-le")
  ),
  label: v.string(),
  reference: v.string(),
  refrain: v.optional(v.string()),
  acclamation: v.optional(v.string()),
  body: v.string(),
  enabled: v.boolean(),
});

export default defineSchema({
  scriptures: defineTable({
    slug: v.string(),
    next: v.string(),
    name: v.string(),
    topic: v.string(),
    content: v.string(),
    order: v.number(),
  }).index("by_slug", ["slug"]),

  worshipSets: defineTable({
    slug: v.string(),
    title: v.string(),
    dateLabel: v.string(),
    liturgicalColor: v.union(
      v.literal("green"),
      v.literal("white"),
      v.literal("red"),
      v.literal("purple")
    ),
    pin: v.string(),
    sections: v.array(worshipSectionValidator),
    activeSlide: v.number(),
    blanked: v.boolean(),
    theme: v.union(v.literal("sanctuary-dark"), v.literal("missal-ivory")),
    updatedAt: v.number(),
  }).index("by_slug", ["slug"]),
});
