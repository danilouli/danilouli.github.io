import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const postSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  date: z.string(),
  draft: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
  alsoOn: z
    .array(
      z.object({
        label: z.string(),
        url: z.string(),
      }),
    )
    .default([]),
})

export default defineContentConfig({
  collections: {
    postsEn: defineCollection({
      type: 'page',
      source: 'en/posts/*.md',
      schema: postSchema,
    }),
    postsFr: defineCollection({
      type: 'page',
      source: 'fr/posts/*.md',
      schema: postSchema,
    }),
  },
})
