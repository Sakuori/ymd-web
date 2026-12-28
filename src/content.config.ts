import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  // written by scripts/sync.mjs from ymd's CHANGELOG.md
  changelog: defineCollection({
    loader: glob({
      pattern: "*.md",
      base: "./src/generated/changelog",
      generateId: ({ entry }) => entry.replace(/\.md$/, ""),
    }),
    schema: z.object({
      version: z.string(),
      date: z.string(),
      highlights: z.array(z.string()),
    }),
  }),
};
