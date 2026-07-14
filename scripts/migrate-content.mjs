// One-shot migration: legacy JS arrays -> content-collection JSON.
// Mechanical, not retyped — retyping is how information gets lost. Spec: specs/002-content-collections.md
import { writeFileSync } from 'node:fs';
import { professionalProjects, academicProjects } from '../legacy-spa/data/projects.js';
import { professionalExperiences, academicExperiences } from '../legacy-spa/data/experience.js';

const slugify = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '')
   .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const seen = new Set();
const uniqueSlug = (base) => {
  let s = base, n = 2;
  while (seen.has(s)) s = `${base}-${n++}`;
  seen.add(s);
  return s;
};

const projects = [
  ...professionalProjects.map(({ id, ...p }) => ({
    kind: 'professional',
    slug: uniqueSlug(slugify(`${p.title}-${p.company}`)),
    ...p,
  })),
  ...academicProjects.map(({ id, ...p }) => ({
    kind: 'academic',
    slug: uniqueSlug(slugify(`${p.title}`)),
    ...p,
  })),
];

seen.clear();
const experience = [
  ...professionalExperiences.map(({ id, ...e }) => ({
    kind: 'professional',
    slug: uniqueSlug(slugify(`${e.role ?? e.title}-${e.company}`)),
    ...e,
  })),
  ...academicExperiences.map(({ id, ...e }) => ({
    kind: 'academic',
    slug: uniqueSlug(slugify(`${e.title}-${e.company}`)),
    ...e,
  })),
];

writeFileSync('src/content/projects.json', JSON.stringify(projects, null, 2) + '\n');
writeFileSync('src/content/experience.json', JSON.stringify(experience, null, 2) + '\n');

console.log('projects:  ', projects.length, `(professional ${professionalProjects.length}, academic ${academicProjects.length})`);
console.log('experience:', experience.length, `(professional ${professionalExperiences.length}, academic ${academicExperiences.length})`);
