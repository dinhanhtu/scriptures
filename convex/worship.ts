import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { buildSampleSundayMass } from "../lib/worship-sample";

const sectionValidator = v.object({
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

export const list = query({
  handler: async (ctx) => {
    const docs = await ctx.db.query("worshipSets").order("desc").collect();
    return docs.map(({ pin, ...rest }) => ({
      ...rest,
      hasPin: pin.length > 0,
    }));
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const doc = await ctx.db
      .query("worshipSets")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();
    if (!doc) return null;
    const { pin, ...rest } = doc;
    return { ...rest, hasPin: pin.length > 0 };
  },
});

export const verifyPin = mutation({
  args: { slug: v.string(), pin: v.string() },
  handler: async (ctx, args) => {
    const doc = await ctx.db
      .query("worshipSets")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();
    if (!doc) return false;
    return doc.pin === "" || doc.pin === args.pin.trim();
  },
});

export const save = mutation({
  args: {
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
    currentPin: v.optional(v.string()),
    sections: v.array(sectionValidator),
  },
  handler: async (ctx, args) => {
    const slug = args.slug.trim().toLowerCase();
    const existing = await ctx.db
      .query("worshipSets")
      .withIndex("by_slug", (q) => q.eq("slug", slug))
      .unique();

    if (existing) {
      if (existing.pin !== "" && existing.pin !== (args.currentPin ?? "").trim()) {
        throw new ConvexError("Mã PIN điều khiển không đúng.");
      }
      await ctx.db.patch(existing._id, {
        title: args.title.trim(),
        dateLabel: args.dateLabel.trim(),
        liturgicalColor: args.liturgicalColor,
        pin: args.pin.trim() || existing.pin,
        sections: args.sections,
        updatedAt: Date.now(),
      });
      return slug;
    }

    await ctx.db.insert("worshipSets", {
      slug,
      title: args.title.trim(),
      dateLabel: args.dateLabel.trim(),
      liturgicalColor: args.liturgicalColor,
      pin: args.pin.trim() || "1234",
      sections: args.sections,
      activeSlide: 0,
      blanked: false,
      theme: "sanctuary-dark",
      updatedAt: Date.now(),
    });
    return slug;
  },
});

export const setLiveState = mutation({
  args: {
    slug: v.string(),
    pin: v.string(),
    activeSlide: v.optional(v.number()),
    blanked: v.optional(v.boolean()),
    theme: v.optional(v.union(v.literal("sanctuary-dark"), v.literal("missal-ivory"))),
  },
  handler: async (ctx, args) => {
    const doc = await ctx.db
      .query("worshipSets")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();
    if (!doc) throw new ConvexError("Không tìm thấy bộ lễ.");
    if (doc.pin !== "" && doc.pin !== args.pin.trim()) {
      throw new ConvexError("Mã PIN điều khiển không đúng.");
    }
    await ctx.db.patch(doc._id, {
      activeSlide: args.activeSlide ?? doc.activeSlide,
      blanked: args.blanked ?? doc.blanked,
      theme: args.theme ?? doc.theme,
      updatedAt: Date.now(),
    });
  },
});

export const ensureSample = mutation({
  handler: async (ctx) => {
    const sample = buildSampleSundayMass();
    const existing = await ctx.db
      .query("worshipSets")
      .withIndex("by_slug", (q) => q.eq("slug", sample.slug))
      .unique();
    if (existing) return existing.slug;
    await ctx.db.insert("worshipSets", {
      ...sample,
      activeSlide: 0,
      blanked: false,
      theme: "sanctuary-dark",
      updatedAt: Date.now(),
    });
    return sample.slug;
  },
});
