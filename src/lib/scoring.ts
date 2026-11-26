import { DOMAINS } from '../data/domains';
import { TEST_QUESTIONS } from '../data/questions';
import { TALENTS } from '../data/talents';
import type { Answers, DomainId, Question, QuestionType } from '../data/types';

/**
 * SCORING ALGORITHM
 *
 * Deterministic, independent of the UI and of the order of the questions.
 *
 * STEP 1 – raw points (transparent bookkeeping)
 *   Every option belongs to exactly one talent. The chosen option awards its talent
 *   points according to the question type (WEIGHTS: a choice among four is a stronger
 *   signal than a choice between two). An option that is not chosen takes NOTHING
 *   away – choosing one statement does not mean the other talent is missing. The share
 *   of points out of the maximum (normalization by the number of answered
 *   opportunities) is shown as "chosen in X of Y questions".
 *
 * STEP 2 – talent strength taking opponents into account (determines the ranking)
 *   A plain sum of points has a known weakness with forced choice: a talent that
 *   happened to face only weak talents would overtake a talent that repeatedly "lost"
 *   to the very strongest ones. The ranking is therefore computed with a paired-comparison
 *   model (Bradley–Terry / Plackett–Luce):
 *     - every talent has a strength γ > 0,
 *     - the probability that talent i wins a question is γ_i / Σ γ of the options,
 *     - strengths are estimated iteratively (MM algorithm, fixed number of steps, start γ = 1),
 *     - every talent additionally gets one "virtual" comparison with the average
 *       talent (half a win, half a loss) – a weak regularization that prevents
 *       extremes when there are few questions. It is not a bonus: it is the same for everyone.
 *   Resulting score = γ / (γ + 1), i.e. the probability that the talent "beats" the
 *   average talent (0–1; 0.5 = average).
 *
 * STEP 3 – ranking
 *   score ↓; on a tie (to 6 decimal places): raw points ↓, then consistency (in how many
 *   question types the talent came through) ↓, finally the fixed order of talents in the
 *   database (a purely technical safeguard).
 *   No randomness, no artificial points.
 */

export const WEIGHTS: Record<QuestionType, number> = { pair: 1, situation: 2, energy: 2 };

/** Minimum share of answered questions at which showing a result makes sense. */
export const MIN_COVERAGE = 0.8;

export interface TalentScore {
  talentId: string;
  domain: DomainId;
  points: number;
  maxPoints: number;
  /** Number of answered questions in which the talent was one of the options. */
  opportunities: number;
  /** How many times the talent was chosen. */
  chosen: number;
  /** Talent strength 0–1 taking opponents into account (determines the ranking). 0.5 = average. */
  score: number;
  /** Strength in percent (rounded, for display only). */
  percent: number;
  /** Share of raw points earned out of the maximum (0–1). */
  rawShare: number;
  /** In how many of the 3 question types the talent was chosen at least once (consistency). */
  formats: number;
  /** Number of paired comparisons won. */
  pairWins: number;
  rank: number;
}

export interface DomainScore {
  domain: DomainId;
  points: number;
  maxPoints: number;
  /** Average strength of the domain's talents, 0–1. */
  score: number;
  percent: number;
  /** Share of the domain in all points earned (sums to 100). */
  share: number;
  /** Number of the domain's talents in the TOP 5. */
  topCount: number;
}

export const DIFF_STRONG = 0.9;
export const DIFF_MILD = 0.82;

export type Differentiation = 'strong' | 'mild' | 'balanced';

export interface ScoringResult {
  ranking: TalentScore[];
  top5: TalentScore[];
  /** Talents ranked 6th–10th. */
  next5: TalentScore[];
  /** Talents outside the TOP 5 with the same score as the fifth talent (a secondary criterion decided). */
  tiedWithFifth: TalentScore[];
  domains: DomainScore[];
  answered: number;
  total: number;
  complete: boolean;
  /** Have enough questions been answered for a meaningful result? */
  sufficient: boolean;
  differentiation: Differentiation;
}

/** Number of iterations of the strength estimate. Fixed, so the computation is reproducible. */
export const BT_ITERATIONS = 400;
/** Weight of the virtual comparison with the average talent (regularization). */
export const BT_PRIOR = 1;

/**
 * Estimation of talent strengths (Bradley–Terry / Plackett–Luce, MM algorithm).
 * `items` = answered questions: the set of talents and the winner.
 */
export function estimateStrengths(talentIds: string[], items: { set: string[]; winner: string }[]): Map<string, number> {
  const n = talentIds.length;
  const idx = new Map(talentIds.map((id, i) => [id, i]));
  const sets = items.map((it) => it.set.map((id) => idx.get(id)!));
  const wins = new Array<number>(n).fill(BT_PRIOR / 2);
  for (const it of items) wins[idx.get(it.winner)!] += 1;

  let gamma = new Array<number>(n).fill(1);
  for (let iter = 0; iter < BT_ITERATIONS; iter++) {
    const denom = gamma.map((g) => BT_PRIOR / (g + 1));
    for (const set of sets) {
      let sum = 0;
      for (const i of set) sum += gamma[i];
      for (const i of set) denom[i] += 1 / sum;
    }
    gamma = wins.map((w, i) => w / denom[i]);
  }
  return new Map(talentIds.map((id, i) => [id, gamma[i]]));
}

export function scoreAnswers(answers: Answers, questions: Question[] = TEST_QUESTIONS): ScoringResult {
  const canonical = new Map(TALENTS.map((t, i) => [t.id, i]));
  const acc = new Map(
    TALENTS.map((t) => [
      t.id,
      {
        points: 0,
        maxPoints: 0,
        opportunities: 0,
        chosen: 0,
        pairWins: 0,
        formats: new Set<QuestionType>(),
      },
    ]),
  );

  let answered = 0;
  const items: { set: string[]; winner: string }[] = [];
  // Questions are processed in alphabetical order of id – so the result does not depend on the order in the test.
  for (const q of [...questions].sort((a, b) => a.id.localeCompare(b.id))) {
    const chosen = q.options.find((o) => o.id === answers[q.id]);
    if (!chosen) continue; // an unanswered or invalid answer is not counted
    answered++;
    const w = WEIGHTS[q.type];
    for (const o of q.options) {
      const a = acc.get(o.talent);
      if (!a) continue;
      a.opportunities++;
      a.maxPoints += w;
    }
    const a = acc.get(chosen.talent);
    if (a) {
      a.points += w;
      a.chosen++;
      a.formats.add(q.type);
      if (q.type === 'pair') a.pairWins++;
      items.push({ set: q.options.map((o) => o.talent), winner: chosen.talent });
    }
  }

  const gamma = estimateStrengths(
    TALENTS.map((t) => t.id),
    items,
  );
  const round6 = (x: number) => Math.round(x * 1e6) / 1e6;

  const ranking: TalentScore[] = TALENTS.map((t) => {
    const a = acc.get(t.id)!;
    const g = gamma.get(t.id)!;
    const score = round6(g / (g + 1));
    return {
      talentId: t.id,
      domain: t.domain,
      points: a.points,
      maxPoints: a.maxPoints,
      opportunities: a.opportunities,
      chosen: a.chosen,
      score,
      percent: Math.round(score * 100),
      rawShare: a.maxPoints > 0 ? a.points / a.maxPoints : 0,
      formats: a.formats.size,
      pairWins: a.pairWins,
      rank: 0,
    };
  });

  const sameScore = (x: TalentScore, y: TalentScore) => x.score === y.score;

  ranking.sort(
    (x, y) =>
      y.score - x.score ||
      y.rawShare - x.rawShare ||
      y.formats - x.formats ||
      canonical.get(x.talentId)! - canonical.get(y.talentId)!,
  );
  ranking.forEach((r, i) => (r.rank = i + 1));

  const top5 = ranking.slice(0, 5);
  const next5 = ranking.slice(5, 10);
  const fifth = top5[4];
  const tiedWithFifth = ranking.slice(5).filter((r) => sameScore(r, fifth));

  const totalPoints = ranking.reduce((s, r) => s + r.points, 0);
  const domains: DomainScore[] = DOMAINS.map((d) => {
    const members = ranking.filter((r) => r.domain === d.id);
    const points = members.reduce((s, r) => s + r.points, 0);
    const maxPoints = members.reduce((s, r) => s + r.maxPoints, 0);
    const score = members.reduce((s, r) => s + r.score, 0) / Math.max(members.length, 1);
    return {
      domain: d.id,
      points,
      maxPoints,
      score,
      percent: Math.round(score * 100),
      share: totalPoints > 0 ? Math.round((points / totalPoints) * 100) : 0,
      topCount: top5.filter((r) => r.domain === d.id).length,
    };
  });

  // How strongly the TOP 5 stands out. Thresholds are calibrated by simulation (`npm run qa`):
  // with purely random answers the TOP 5 mean has a median of 0.75 and a 95th percentile of 0.82;
  // random answers never reached 0.90 in the simulation.
  const topMean = top5.reduce((s, r) => s + r.score, 0) / 5;
  const differentiation: Differentiation =
    topMean >= DIFF_STRONG ? 'strong' : topMean >= DIFF_MILD ? 'mild' : 'balanced';

  return {
    ranking,
    top5,
    next5,
    tiedWithFifth,
    domains,
    answered,
    total: questions.length,
    complete: answered === questions.length,
    sufficient: answered / questions.length >= MIN_COVERAGE,
    differentiation,
  };
}
