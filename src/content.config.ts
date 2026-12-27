import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  // Un archivo por proyecto y por idioma: src/content/projects/es/x.md y src/content/projects/en/x.md
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    short: z.string(),
    code: z.string(),
    area: z.enum(['dist', 'conc', 'sw', 'net', 'data']), // define el color, el dibujo y la música
    alsoArea: z.enum(['dist', 'conc', 'sw', 'net', 'data']).optional(), // segunda área: aparece también en ese filtro
    stars: z.number().min(1).max(3),
    when: z.string(),
    order: z.number(),
    course: z.string(),
    summary: z.string(),
    wins: z.array(z.string()),
    problem: z.string(),
    solution: z.string(),
    stack: z.array(z.string()),
    repo: z.string().optional(),
    // para proyectos con más de un repo: reemplaza a `repo`
    repos: z.array(z.object({ name: z.string(), url: z.string() })).optional(),
    team: z.array(z.string()).optional(),
  }),
});

export const collections = { projects };
