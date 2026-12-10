import { describe, expect, it } from 'vitest';
import { en, pt } from './content';
import { langFromLocales } from './i18n';

describe('langFromLocales', () => {
  it('picks Portuguese for pt-BR and pt-PT', () => {
    expect(langFromLocales(['pt-BR', 'en'])).toBe('pt');
    expect(langFromLocales(['pt-PT'])).toBe('pt');
  });
  it('uses the first supported language in the list', () => {
    expect(langFromLocales(['fr', 'pt-BR'])).toBe('pt');
    expect(langFromLocales(['fr', 'en-GB', 'pt'])).toBe('en');
  });
  it('defaults to English', () => {
    expect(langFromLocales(['de'])).toBe('en');
    expect(langFromLocales([])).toBe('en');
  });
});

describe('content parity', () => {
  it('has the same projects and cases in both languages', () => {
    expect(pt.projects.map((p) => p.id)).toEqual(en.projects.map((p) => p.id));
    expect(Object.keys(pt.cases)).toEqual(Object.keys(en.cases));
  });
  it('has a case study for every project that links to one', () => {
    for (const p of en.projects.filter((x) => x.hasCase)) {
      expect(en.cases[p.id], p.id).toBeDefined();
      expect(pt.cases[p.id], p.id).toBeDefined();
    }
  });
  it('has the same number of sections per case', () => {
    for (const id of Object.keys(en.cases)) {
      expect(pt.cases[id].sections.length).toBe(en.cases[id].sections.length);
      expect(pt.cases[id].facts.length).toBe(en.cases[id].facts.length);
    }
  });
  it('references screenshots in every case that exist in its project', () => {
    for (const id of Object.keys(en.cases)) {
      const project = en.projects.find((p) => p.id === id)!;
      const names = project.shots.map((s) => s.src.split('/').pop()!.replace('.webp', ''));
      for (const sid of en.cases[id].shotIds) expect(names).toContain(sid);
    }
  });
});
