import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  scriptures: defineTable({
    slug: v.string(),
    next: v.string(),
    name: v.string(),
    topic: v.string(),
    content: v.string(),
    order: v.number(),
  }).index("by_slug", ["slug"]),
});
