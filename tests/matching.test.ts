import { beforeEach, describe, expect, it } from 'vitest';
import { ACTIVITIES, ACTIVITY_BY_ID } from '../src/data/activities';
import { TEST_QUESTIONS } from '../src/data/questions';
import { matchActivity, matchSelected, suggestOther } from '../src/lib/matching';
import { scoreAnswers } from '../src/lib/scoring';
import { clearState, initialState, loadState, saveState } from '../src/lib/storage';
import { PERSONAS, answerAs } from './personas';

const resultOf = (id: string) => scoreAnswers(answerAs(PERSONAS.find((p) => p.id === id)!));

describe('matching talents and activities', () => {
  it('analytical person: data analysis has a strong fit, motivating a team a low one', () => {
    const res = resultOf('analytical');
    const data = matchActivity(ACTIVITY_BY_ID['data-analysis'], res);
    const motiv = matchActivity(ACTIVITY_BY_ID['motivating'], res);
    expect(data.level).toBe('strong');
    expect(data.matched.map((m) => m.talentId)).toContain('analyst');
    expect(motiv.level).toBe('low');
    expect(data.fit).toBeGreaterThan(motiv.fit);
  });

  it('every persona has its best match in its "own" category', () => {
    const expected: Record<string, string[]> = {
      analytical: ['analytical'],
      communicative: ['communication', 'relational'],
      organized: ['organizational'],
      empathic: ['relational'],
      creative: ['creative'],
    };
    for (const [id, cats] of Object.entries(expected)) {
      const res = resultOf(id);
      const best = matchSelected(ACTIVITIES.map((a) => a.id), res)[0];
      expect(cats, `${id} → ${best.activity.id}`).toContain(best.activity.category);
    }
  });

  it('fit is 0–100, the computation follows the definition and is deterministic', () => {
    const res = resultOf('organized');
    const rank = new Map(res.ranking.map((r) => [r.talentId, r.rank]));
    for (const a of ACTIVITIES) {
      const m = matchActivity(a, res);
      let sum = 0;
      let total = 0;
      for (const [t, w] of Object.entries(a.talents)) {
        total += w;
        const r = rank.get(t)!;
        sum += w * (r <= 5 ? 1 : r <= 10 ? 0.5 : 0);
      }
      expect(m.fit).toBe(Math.round((sum / total) * 100));
      expect(m.fit).toBeGreaterThanOrEqual(0);
      expect(m.fit).toBeLessThanOrEqual(100);
      expect(m.why.length).toBeGreaterThan(40);
      expect(m.why).not.toMatch(/undefined|NaN|\s{2,}|\.\./);
      expect(matchActivity(a, res)).toEqual(m);
    }
  });

  it('evaluates only the selected activities, ordered by fit', () => {
    const res = resultOf('creative');
    const sel = ['sales', 'innovation', 'quality-control', 'does-not-exist'];
    const out = matchSelected(sel, res);
    expect(out.map((m) => m.activity.id).sort()).toEqual(['innovation', 'quality-control', 'sales']);
    expect(out[0].activity.id).toBe('innovation');
    for (let i = 1; i < out.length; i++) expect(out[i - 1].fit).toBeGreaterThanOrEqual(out[i].fit);
  });

  it('interest does not influence the fit', () => {
    const res = resultOf('empathic');
    const alone = matchSelected(['coaching'], res)[0].fit;
    const withOthers = matchSelected(['coaching', 'sales', 'data-analysis'], res).find((m) => m.activity.id === 'coaching')!.fit;
    expect(alone).toBe(withOthers);
  });

  it('suggests unselected activities with a strong fit', () => {
    const res = resultOf('empathic');
    const others = suggestOther(['sales'], res);
    expect(others.length).toBeGreaterThan(0);
    expect(others.length).toBeLessThanOrEqual(3);
    for (const m of others) {
      expect(m.level).toBe('strong');
      expect(m.activity.id).not.toBe('sales');
    }
  });
});

describe('storage', () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    (globalThis as { localStorage?: unknown }).localStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
      removeItem: (k: string) => void store.delete(k),
    };
  });

  it('saves and restores a test in progress and the results', () => {
    const answers = answerAs(PERSONAS[0]);
    saveState({ ...initialState(), view: 'recommendations', name: 'Jane', answers, index: 12, selectedActivities: ['sales'], completedAt: '2026-01-01T00:00:00.000Z' });
    const s = loadState();
    expect(s.name).toBe('Jane');
    expect(Object.keys(s.answers)).toHaveLength(TEST_QUESTIONS.length);
    expect(s.view).toBe('recommendations');
    expect(s.selectedActivities).toEqual(['sales']);
    expect(scoreAnswers(s.answers).ranking).toEqual(scoreAnswers(answers).ranking);
  });

  it('discards corrupted data and invalid answers', () => {
    localStorage.setItem('talent-discovery:v1', '{not json');
    expect(loadState()).toEqual(initialState());
    localStorage.setItem('talent-discovery:v1', JSON.stringify({ version: 1, view: 'hack', answers: { w01: 'w01-a', w02: 'foreign', xx: 'y' }, selectedActivities: ['sales', 'bad', 5], index: -3 }));
    const s = loadState();
    expect(s.answers).toEqual({ w01: 'w01-a' });
    expect(s.view).toBe('intro');
    expect(s.selectedActivities).toEqual(['sales']);
    expect(s.index).toBe(0);
  });

  it('clearing returns the initial state', () => {
    saveState({ ...initialState(), name: 'X' });
    clearState();
    expect(loadState()).toEqual(initialState());
  });
});
