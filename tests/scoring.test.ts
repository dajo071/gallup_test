import { describe, expect, it } from 'vitest';
import { TEST_QUESTIONS } from '../src/data/questions';
import { TALENTS } from '../src/data/talents';
import type { Answers } from '../src/data/types';
import { buildProfile } from '../src/lib/profile';
import { scoreAnswers, WEIGHTS } from '../src/lib/scoring';
import { PERSONAS, answerAs, answerRandomly, rng } from './personas';

const rankOf = (res: ReturnType<typeof scoreAnswers>, id: string) => res.ranking.find((r) => r.talentId === id)!.rank;

describe('model users', () => {
  for (const p of PERSONAS) {
    // With 70 questions and 28 talents the line between 5th and 6th place is soft (see README),
    // so we do not demand an exact match of all five, but: at least 4 of 5 in the TOP 5, all in the TOP 7,
    // the two strongest preferences in the TOP 3 and the strongest one in 1st place.
    it(`${p.label}: the profile matches expectations`, () => {
      const res = scoreAnswers(answerAs(p));
      expect(res.complete).toBe(true);
      expect(res.top5).toHaveLength(5);
      const top = res.top5.map((r) => r.talentId);
      expect(p.expectedTop5.filter((id) => top.includes(id)).length).toBeGreaterThanOrEqual(4);
      for (const id of p.expectedTop5) expect(rankOf(res, id), id).toBeLessThanOrEqual(7);
      for (const id of p.expectedTop5.slice(0, 2)) expect(rankOf(res, id), id).toBeLessThanOrEqual(3);
      expect(res.top5[0].talentId).toBe(p.expectedTop5[0]);
      expect(res.differentiation).toBe('strong');
    });
  }

  it('robustness: across 600 simulated people the TOP 5 holds 4.5 of 5 expected talents on average, all stay in the TOP 10 and 99% of people have all of them in the TOP 8', () => {
    let hits = 0;
    let n = 0;
    let allInTop8 = 0;
    for (const p of PERSONAS)
      for (let seed = 1; seed <= 100; seed++) {
        const res = scoreAnswers(answerAs(p, TEST_QUESTIONS, seed));
        const ranks = p.expectedTop5.map((id) => rankOf(res, id));
        hits += ranks.filter((r) => r <= 5).length;
        if (ranks.every((r) => r <= 8)) allInTop8++;
        n++;
        for (const [i, r] of ranks.entries()) expect(r, `${p.id}/${seed}/${p.expectedTop5[i]}`).toBeLessThanOrEqual(10);
      }
    expect(hits / n).toBeGreaterThanOrEqual(4.5);
    expect(allInTop8 / n).toBeGreaterThanOrEqual(0.99);
  });

  it('different personas get different profiles', () => {
    const tops = PERSONAS.map((p) => scoreAnswers(answerAs(p)).top5.map((r) => r.talentId).join(','));
    expect(new Set(tops).size).toBe(PERSONAS.length);
  });
});

describe('properties of the algorithm', () => {
  const answers = answerAs(PERSONAS[0]);

  it('is deterministic', () => {
    expect(scoreAnswers(answers)).toEqual(scoreAnswers({ ...answers }));
  });

  it('does not depend on the order of questions or of answers', () => {
    const r = rng(42);
    const shuffled = [...TEST_QUESTIONS].sort(() => r() - 0.5);
    const reversedAnswers: Answers = Object.fromEntries(Object.entries(answers).reverse());
    expect(scoreAnswers(reversedAnswers, shuffled).ranking).toEqual(scoreAnswers(answers).ranking);
  });

  it('the ranking contains every talent exactly once with ranks 1…28', () => {
    const res = scoreAnswers(answerRandomly(7));
    expect(res.ranking.map((r) => r.rank)).toEqual(TALENTS.map((_, i) => i + 1));
    expect(new Set(res.ranking.map((r) => r.talentId)).size).toBe(TALENTS.length);
    for (let i = 1; i < res.ranking.length; i++) expect(res.ranking[i - 1].score).toBeGreaterThanOrEqual(res.ranking[i].score);
  });

  it('raw points: the chosen option adds its weight, an unchosen one takes nothing away', () => {
    const q = TEST_QUESTIONS.find((x) => x.type === 'situation')!;
    const res = scoreAnswers({ [q.id]: q.options[2].id });
    const total = res.ranking.reduce((s, r) => s + r.points, 0);
    expect(total).toBe(WEIGHTS.situation);
    expect(res.ranking.every((r) => r.points >= 0)).toBe(true);
    const winner = res.ranking.find((r) => r.talentId === q.options[2].talent)!;
    expect(winner.points).toBe(WEIGHTS.situation);
    expect(winner.rank).toBe(1);
    // the other three options had an opportunity but earned no points
    for (const o of q.options.filter((x) => x !== q.options[2])) {
      const r = res.ranking.find((x) => x.talentId === o.talent)!;
      expect([r.opportunities, r.points]).toEqual([1, 0]);
    }
  });

  it('in a complete test all talents have the same maximum and the sum of points is constant', () => {
    const a = scoreAnswers(answerRandomly(1));
    const b = scoreAnswers(answerAs(PERSONAS[3]));
    expect(new Set(a.ranking.map((r) => r.maxPoints)).size).toBe(1);
    const sum = (res: typeof a) => res.ranking.reduce((s, r) => s + r.points, 0);
    expect(sum(a)).toBe(sum(b));
    expect(a.domains.reduce((s, d) => s + d.topCount, 0)).toBe(5);
  });

  it('accounts for the strength of opponents: the order differs from a plain sum of points', () => {
    const res = scoreAnswers(answers);
    const top = res.top5[0];
    expect(top.score).toBeGreaterThan(0.9);
    // a talent with a lower raw share may rank higher if it lost only to strong ones
    const sorted = [...res.ranking].sort((x, y) => y.rawShare - x.rawShare);
    expect(sorted.map((r) => r.talentId)).not.toEqual(res.ranking.map((r) => r.talentId));
  });
});

describe('edge cases', () => {
  it('no answers: nothing crashes, everything is zero and the order is canonical', () => {
    const res = scoreAnswers({});
    expect(res.answered).toBe(0);
    expect(res.complete).toBe(false);
    expect(res.sufficient).toBe(false);
    expect(res.ranking.map((r) => r.talentId)).toEqual(TALENTS.map((t) => t.id));
    expect(res.ranking.every((r) => r.points === 0 && r.score === 0.5)).toBe(true);
    expect(res.differentiation).toBe('balanced');
  });

  it('incomplete answers: normalized by the answered opportunities', () => {
    const full = answerAs(PERSONAS[2]);
    const partial: Answers = Object.fromEntries(Object.entries(full).slice(0, 60));
    const res = scoreAnswers(partial);
    expect(res.answered).toBe(60);
    expect(res.complete).toBe(false);
    expect(res.sufficient).toBe(true);
    for (const r of res.ranking) {
      expect(r.maxPoints).toBeLessThanOrEqual(11);
      expect(r.rawShare).toBeLessThanOrEqual(1);
    }
    // the persona's main talents stay at the top even with 60 of 70 questions
    const top = res.top5.map((r) => r.talentId);
    expect(PERSONAS[2].expectedTop5.filter((id) => top.includes(id)).length).toBeGreaterThanOrEqual(4);
  });

  it('invalid answers are ignored', () => {
    const res = scoreAnswers({ doesNotExist: 'x', [TEST_QUESTIONS[0].id]: 'bad-option' });
    expect(res.answered).toBe(0);
  });

  it('a tied result is resolved transparently and always the same way', () => {
    // every question → first option: lots of ties arise
    const answers: Answers = Object.fromEntries(TEST_QUESTIONS.map((q) => [q.id, q.options[0].id]));
    const a = scoreAnswers(answers);
    const b = scoreAnswers(answers);
    expect(a.ranking).toEqual(b.ranking);
    expect(a.top5).toHaveLength(5);
    const canonical = TALENTS.map((t) => t.id);
    for (let i = 1; i < a.ranking.length; i++) {
      const [x, y] = [a.ranking[i - 1], a.ranking[i]];
      if (x.score === y.score && x.rawShare === y.rawShare && x.formats === y.formats) {
        expect(canonical.indexOf(x.talentId)).toBeLessThan(canonical.indexOf(y.talentId));
      }
    }
    for (const r of a.tiedWithFifth) expect(r.score).toBe(a.top5[4].score);
  });

  it('even (random) answers are not labelled as a strong profile', () => {
    let strong = 0;
    for (let s = 1; s <= 300; s++) if (scoreAnswers(answerRandomly(s)).differentiation === 'strong') strong++;
    expect(strong).toBe(0);
  });
});

describe('personal profile', () => {
  it('is based on the real result: mentions all 5 talents and is deterministic', () => {
    for (const p of PERSONAS) {
      const res = scoreAnswers(answerAs(p));
      const profile = buildProfile(res);
      const text = profile.paragraphs.join(' ');
      for (const r of res.top5) {
        const name = TALENTS.find((t) => t.id === r.talentId)!.name;
        expect(text, `${p.id}: ${name}`).toContain(name);
      }
      expect(buildProfile(res)).toEqual(profile);
    }
  });

  it('different results give different profiles', () => {
    const texts = PERSONAS.map((p) => buildProfile(scoreAnswers(answerAs(p))).paragraphs.join(' '));
    expect(new Set(texts).size).toBe(PERSONAS.length);
  });
});
