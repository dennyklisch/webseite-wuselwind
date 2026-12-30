import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    period: z.string().min(1),
    year: z.number().int(),
    status: z.enum(['umgesetzt', 'in-planung', 'idee']),
    featured: z.boolean().default(false),
    // Geldbeträge in Cent; erst nach Vorstandsgenehmigung setzen.
    amountCents: z.number().int().nonnegative().optional(),
    source: z.string().min(1),
    order: z.number().int().default(0),
    theme: z.enum(['spring', 'circus', 'lantern']).optional(),
    releaseApproved: z.boolean().default(false),
  }),
});
export const collections = { projects };
