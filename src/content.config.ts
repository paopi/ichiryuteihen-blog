import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { categoryLabels } from './categories';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.date(),
    // 内容を直した日。書いた記事だけに「更新」が出る。並び順は date のまま
    updated: z.date().optional(),
    category: z.enum(categoryLabels as [string, ...string[]]),
    description: z.string(),
    tags: z.array(z.string()).optional().default([]),
    thumbnail: image().optional(),
    thumb: z.object({
      motif: z.string(),
    }).optional(),
    // 記事の中で動く道具。濁点の記事のコピーのボタンと変換の箱
    tool: z.enum(['dakuten']).optional(),
    // 記事の最後の「書いた人」の枠。書かなければ枠は出ない
    writer: z.object({
      say: z.string(),
      face: image(),
    }).optional(),
  }),
});

export const collections = { posts };
