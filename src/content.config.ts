// src/content.config.ts — the content contract. Spec: specs/002-content-collections.md
//
// Two things this file exists to prevent, both of which the old SPA shipped to production:
//   1. Variant inferred from a missing field (`isAcademic = project.course !== undefined`).
//      Here the variant is an explicit discriminant. The type system separates the shapes.
//   2. Placeholder text deploying silently (`MS in [Your Program] – Expected [Year]`).
//      Here it is a schema violation, so it fails the build instead of the reader.
import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';

/** Text that must never reach production. Checked on every string field. */
const PLACEHOLDER_PATTERNS = [
  /\[[^\]]*\]/, // [Your Program], [Year], [Company] — bracketed fill-ins
  /your-form-id/i,
  /example\.com/i,
  /lorem ipsum/i,
  /\bTBD\b|\bTODO\b|\bFIXME\b/,
  /\bXXX\b/,
];

/** A string that is present, trimmed, and free of placeholder text. */
const realText = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} must not be empty`)
    .refine(
      (v) => !PLACEHOLDER_PATTERNS.some((re) => re.test(v)),
      (v) => ({
        message: `${label} contains placeholder text and must not ship: ${JSON.stringify(v.slice(0, 60))}`,
      }),
    );

const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug must be lowercase kebab-case');

const githubLink = z.object({
  name: realText('github.name'),
  url: z.string().url(),
});

// --- projects -----------------------------------------------------------------

const projectBase = {
  slug,
  title: realText('title'),
  role: realText('role'),
  timeline: realText('timeline'),
  techStack: z.array(realText('techStack item')).min(1),
  tags: z.array(z.string()),
  description: realText('description'),
  image: z.string().startsWith('/'),
  detailImage: z.string().startsWith('/'),
};

const professionalProject = z.object({
  ...projectBase,
  kind: z.literal('professional'),
  company: realText('company'),
  location: realText('location'),
  industry: realText('industry'),
  problem: realText('problem'),
  solution: realText('solution'),
});

const academicProject = z.object({
  ...projectBase,
  kind: z.literal('academic'),
  course: realText('course'),
  institution: realText('institution'),
  goal: realText('goal'),
  outcome: realText('outcome'),
  github: z.array(githubLink).optional(),
});

const projects = defineCollection({
  loader: file('src/content/projects.json'),
  schema: z.discriminatedUnion('kind', [professionalProject, academicProject]),
});

// --- experience ---------------------------------------------------------------

const experienceBase = {
  slug,
  year: realText('year'),
  company: realText('company'),
  logo: z.string().startsWith('/'),
  duration: realText('duration'),
  description: realText('description'),
  technologies: z.array(realText('technology')),
  achievements: z.array(realText('achievement')),
};

const professionalExperience = z.object({
  ...experienceBase,
  kind: z.literal('professional'),
  role: realText('role'),
  industry: realText('industry').optional(),
});

const academicExperience = z.object({
  ...experienceBase,
  kind: z.literal('academic'),
  title: realText('title'),
});

const experience = defineCollection({
  loader: file('src/content/experience.json'),
  schema: z.discriminatedUnion('kind', [professionalExperience, academicExperience]),
});

// --- posts --------------------------------------------------------------------
// Schema only. The legacy blog held three lorem-ipsum posts; fake content is not information,
// so nothing was migrated. Real posts drop into src/content/posts/ as markdown.

const posts = defineCollection({
  loader: file('src/content/posts.json'),
  schema: z.object({
    slug,
    title: realText('title'),
    date: z.coerce.date(),
    excerpt: realText('excerpt'),
    body: realText('body'),
  }),
});

export const collections = { projects, experience, posts };
