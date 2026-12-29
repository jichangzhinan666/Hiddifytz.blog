import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SITE } from './lib/site';

// 文件路径即 URL：src/content/articles/guide/windows.md -> /guide/windows/
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string().min(10).max(60),
    h1: z.string().min(4).max(40),
    navLabel: z.string().max(24),
    description: z.string().min(50).max(150),
    section: z.enum(['guide', 'config', 'troubleshooting']),
    order: z.number(),
    primaryKeyword: z.string(),
    searchIntent: z.string(),
    /** 搜索别名：同义说法、报错原文 */
    aliases: z.array(z.string()).default([]),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
    verifiedAt: z.coerce.date(),
    author: z.string().default(SITE.author),
    platforms: z.array(z.string()).min(1),
    appVersions: z.string(),
    /** source-checked=核对过官方资料；hands-on=本站实机操作过；pending=待核实 */
    verification: z.enum(['source-checked', 'hands-on', 'pending']),
    /** 文首简短结论 */
    answer: z.string().min(30),
    /** note 写明这个来源支撑了正文里的什么 */
    sources: z.array(z.object({ url: z.url(), title: z.string(), checkedAt: z.coerce.date(), note: z.string().min(4) })).min(1),
    relatedSlugs: z.array(z.string()).min(2).max(4),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    draft: z.boolean().default(false),
  }).refine((d) => d.draft || d.verification !== 'pending', { error: '待核实的文章必须保持 draft: true' })
    .refine((d) => d.updatedAt >= d.publishedAt, { error: '修改日期早于发布日期' }),
});

export const collections = { articles };
