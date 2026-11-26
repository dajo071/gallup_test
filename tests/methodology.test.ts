import { describe, expect, it } from 'vitest';
import { ACTIVITIES } from '../src/data/activities';
import { QUESTION_BANK, TEST_QUESTIONS } from '../src/data/questions';
import { TALENTS } from '../src/data/talents';
import { DOMAINS } from '../src/data/domains';
import { checkQuestions } from '../src/lib/questionQuality';
import { answerRandomly } from './personas';
import { scoreAnswers } from '../src/lib/scoring';

describe('talent database', () => {
  it('has 28 talents, 7 in each of the 4 domains, with unique ids and names', () => {
    expect(TALENTS).toHaveLength(28);
    for (const d of DOMAINS) expect(TALENTS.filter((t) => t.domain === d.id)).toHaveLength(7);
    expect(new Set(TALENTS.map((t) => t.id)).size).toBe(28);
    expect(new Set(TALENTS.map((t) => t.name)).size).toBe(28);
  });

  it('every talent has a complete interpretation', () => {
    for (const t of TALENTS) {
      for (const text of [t.tagline, t.essence, t.contribution, t.description]) expect(text.length, t.id).toBeGreaterThan(15);
      expect(t.daily.length, t.id).toBeGreaterThanOrEqual(4);
      expect(t.work.length, t.id).toBeGreaterThanOrEqual(3);
      expect(t.activities.length, t.id).toBeGreaterThanOrEqual(5);
      for (const k of ['advantages', 'risks', 'develop', 'examples'] as const) expect(t[k].length, `${t.id}.${k}`).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('question bank', () => {
  const report = checkQuestions(QUESTION_BANK, TEST_QUESTIONS);

  it('has the required size', () => {
    expect(QUESTION_BANK.length).toBeGreaterThanOrEqual(80);
    expect(TEST_QUESTIONS.length).toBeGreaterThanOrEqual(60);
    expect(TEST_QUESTIONS.length).toBeLessThanOrEqual(80);
    expect(TEST_QUESTIONS.every((q) => q.form === 'core')).toBe(true);
  });

  it('contains all three question types', () => {
    for (const type of ['pair', 'situation', 'energy']) expect(TEST_QUESTIONS.some((q) => q.type === type)).toBe(true);
  });

  it('has no structural errors and is perfectly balanced', () => {
    expect(report.errors).toEqual([]);
    const first = report.coverage[0];
    for (const c of report.coverage) {
      expect([c.pair, c.situation, c.energy, c.maxPoints]).toEqual([first.pair, first.situation, first.energy, first.maxPoints]);
    }
  });

  it('has no editorial warnings (similar, obvious, unbalanced items, overlap)', () => {
    expect(report.warnings).toEqual([]);
  });

  it('the quality check really catches a faulty item', () => {
    const bad = [
      ...QUESTION_BANK,
      { id: 'bad', type: 'pair' as const, form: 'reserve' as const, prompt: 'Trial', options: [
        { id: 'bad-a', text: 'I love to analyze everything.', talent: 'analyst' },
        { id: 'bad-b', text: 'A non-existent talent and a very, very, very long text for this one single option, which just keeps going on and on and on.', talent: 'nothing' },
      ] },
    ];
    const r = checkQuestions(bad, TEST_QUESTIONS);
    expect(r.errors.some((e) => e.includes('unknown talent'))).toBe(true);
    expect(r.warnings.some((w) => w.includes('Obvious item'))).toBe(true);
    expect(r.warnings.some((w) => w.includes('Unbalanced option length'))).toBe(true);
  });

  it('favours no talent: with random answers all talents reach the TOP 5 about equally often', () => {
    const N = 2000;
    const hits = new Map(TALENTS.map((t) => [t.id, 0]));
    for (let s = 1; s <= N; s++) for (const r of scoreAnswers(answerRandomly(s)).top5) hits.set(r.talentId, hits.get(r.talentId)! + 1);
    const expected = (5 / 28) * N;
    for (const [id, n] of hits) {
      expect(n, id).toBeGreaterThan(expected * 0.8);
      expect(n, id).toBeLessThan(expected * 1.2);
    }
  }, 30_000);
});

describe('activity database', () => {
  it('has 30 activities in 5 categories, each with talents, roles and steps', () => {
    expect(ACTIVITIES).toHaveLength(30);
    const ids = new Set(TALENTS.map((t) => t.id));
    for (const a of ACTIVITIES) {
      expect(Object.keys(a.talents).length, a.id).toBeGreaterThanOrEqual(4);
      for (const t of Object.keys(a.talents)) expect(ids.has(t), `${a.id}:${t}`).toBe(true);
      expect(a.roles.length, a.id).toBeGreaterThanOrEqual(3);
      expect(a.start.length, a.id).toBeGreaterThanOrEqual(3);
    }
  });

  it('every talent applies in at least two activities', () => {
    for (const t of TALENTS) expect(ACTIVITIES.filter((a) => t.id in a.talents).length, t.id).toBeGreaterThanOrEqual(2);
  });
});
