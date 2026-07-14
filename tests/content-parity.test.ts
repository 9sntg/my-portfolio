// Receipts for the migration (spec 002: AC-2, AC-4).
// "I migrated the data" is a claim. These compare the migrated JSON against the legacy arrays
// field by field, so nothing is trusted on assertion alone.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { professionalProjects, academicProjects } from '../legacy-spa/data/projects.js';
import { professionalExperiences, academicExperiences } from '../legacy-spa/data/experience.js';

/** Legacy entries are untyped JS objects — which is precisely why they are being migrated. */
type Entry = Record<string, unknown>;

const read = (path: string): Entry[] => JSON.parse(readFileSync(path, 'utf8')) as Entry[];

const projects = read('src/content/projects.json');
const experience = read('src/content/experience.json');

const byKind = (rows: Entry[], kind: string) => rows.filter((r) => r.kind === kind);

describe('AC-2: no entry was lost', () => {
  it('migrates every professional project', () => {
    expect(byKind(projects, 'professional')).toHaveLength(professionalProjects.length);
  });

  it('migrates every academic project', () => {
    expect(byKind(projects, 'academic')).toHaveLength(academicProjects.length);
  });

  it('migrates every experience entry', () => {
    expect(byKind(experience, 'professional')).toHaveLength(professionalExperiences.length);
    expect(byKind(experience, 'academic')).toHaveLength(academicExperiences.length);
  });
});

describe('AC-4: no field was dropped', () => {
  const parity = (legacy: Entry[], migrated: Entry[], label: string) => {
    it(`preserves every field of every ${label}`, () => {
      legacy.forEach((old, i) => {
        const now = migrated[i];
        expect(now, `${label}[${i}] missing entirely`).toBeDefined();

        Object.keys(old)
          .filter((k) => k !== 'id') // id is deliberately replaced by slug (FR-6)
          .forEach((k) => {
            const where = `${label}[${i}].${k} ("${String(old.title)}") was dropped`;
            expect(now[k], where).toEqual(old[k]);
          });
      });
    });
  };

  parity(professionalProjects, byKind(projects, 'professional'), 'professional project');
  parity(academicProjects, byKind(projects, 'academic'), 'academic project');
  parity(professionalExperiences, byKind(experience, 'professional'), 'professional experience');
  parity(academicExperiences, byKind(experience, 'academic'), 'academic experience');
});

describe('FR-2/FR-3: variant is explicit, never inferred', () => {
  it('every project carries an explicit kind', () => {
    projects.forEach((p) => expect(['professional', 'academic']).toContain(p.kind));
  });

  it('every experience entry carries an explicit kind', () => {
    experience.forEach((e) => expect(['professional', 'academic']).toContain(e.kind));
  });
});

describe('FR-6: slugs are stable, unique keys', () => {
  it('project slugs are unique and kebab-case', () => {
    const slugs = projects.map((p) => p.slug as string);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((s) => expect(s).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/));
  });

  it('experience slugs are unique', () => {
    const slugs = experience.map((e) => e.slug as string);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
