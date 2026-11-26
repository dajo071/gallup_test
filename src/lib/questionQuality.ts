import { TALENTS } from '../data/talents';
import type { Question, QuestionType } from '../data/types';
import { WEIGHTS } from './scoring';

/**
 * QUESTION QUALITY CHECKS
 *
 * Automatic checks that detect:
 *  - structural errors (non-existent talent, duplicate id, wrong number of options),
 *  - imbalance (talents do not have the same number of opportunities / the same maximum of points),
 *  - excessive overlap (two talents meet too often),
 *  - overly similar wording (word similarity between statements),
 *  - overly obvious items (a statement contains the root of the name of the measured talent),
 *  - unbalanced items (one option is much longer than the others).
 *
 * `errors` must be zero (a test guards this), `warnings` are prompts for editorial revision.
 */

export interface QualityReport {
  errors: string[];
  warnings: string[];
  coverage: { talentId: string; pair: number; situation: number; energy: number; maxPoints: number }[];
  maxCooccurrence: number;
}

/** Word roots that would directly give away the measured talent. */
const GIVEAWAY: Record<string, string[]> = {
  analyst: ['analy'],
  strategist: ['strateg'],
  explorer: ['explor'],
  innovator: ['innovat'],
  synthesizer: ['synthes'],
  visionary: ['vision'],
  evaluator: ['evaluat'],
  driver: ['driver'],
  organizer: ['organiz', 'organis'],
  dependable: ['dependab'],
  precisionist: ['precisio'],
  starter: ['starter'],
  persister: ['persist'],
  improviser: ['improvis'],
  articulator: ['articula'],
  advocate: ['advoca'],
  helmsman: ['helm'],
  competitor: ['competit'],
  decider: ['decider'],
  energizer: ['energiz', 'energis'],
  negotiator: ['negotia'],
  empath: ['empath'],
  teamplayer: ['teamplay'],
  guide: ['guide'],
  peacemaker: ['peacemak'],
  connector: ['connector'],
  supporter: ['supporter'],
  confidant: ['confidant'],
};

const STOP = new Set(
  'the and for you your with that this from have are was were not but all any can had her his him its our out she they them then there these those what when where which who will would about after also been before being both each into just more most much must only other over same some such than very while how why does did said say one two own way ways get got make made like want wants whom whose their theirs mine'.split(' '),
);

export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ');

function tokens(s: string): Set<string> {
  return new Set(
    normalize(s)
      .split(/\s+/)
      .filter((w) => w.length > 2 && !STOP.has(w))
      .map((w) => w.slice(0, 6)), // crude "stemming" – enough to detect paraphrases
  );
}

function jaccard(a: Set<string>, b: Set<string>): number {
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

export const SIMILARITY_LIMIT = 0.6;
export const LENGTH_RATIO_LIMIT = 3;
export const COOCCURRENCE_LIMIT = 2;

export function checkQuestions(bank: Question[], test: Question[]): QualityReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  const talentIds = new Set(TALENTS.map((t) => t.id));

  // --- structure -----------------------------------------------------
  const seenQ = new Set<string>();
  const seenO = new Set<string>();
  for (const q of bank) {
    if (seenQ.has(q.id)) errors.push(`Duplicate question id: ${q.id}`);
    seenQ.add(q.id);
    const expected = q.type === 'pair' ? 2 : 4;
    if (q.options.length !== expected) errors.push(`${q.id}: expected ${expected} options, found ${q.options.length}`);
    const inQ = new Set<string>();
    for (const o of q.options) {
      if (seenO.has(o.id)) errors.push(`Duplicate option id: ${o.id}`);
      seenO.add(o.id);
      if (!talentIds.has(o.talent)) errors.push(`${o.id}: unknown talent "${o.talent}"`);
      if (inQ.has(o.talent)) errors.push(`${q.id}: talent "${o.talent}" appears twice in the question`);
      inQ.add(o.talent);
      if (!o.text.trim()) errors.push(`${o.id}: empty text`);
    }
  }
  for (const q of test) if (!seenQ.has(q.id)) errors.push(`${q.id}: test question is missing from the bank`);
  if (new Set(test.map((q) => q.id)).size !== test.length) errors.push('The test contains the same question more than once');

  // --- balance of the test ------------------------------------------
  const cov = new Map(TALENTS.map((t) => [t.id, { pair: 0, situation: 0, energy: 0, maxPoints: 0 }]));
  for (const q of test) {
    for (const o of q.options) {
      const c = cov.get(o.talent);
      if (!c) continue;
      c[q.type as QuestionType]++;
      c.maxPoints += WEIGHTS[q.type];
    }
  }
  const coverage = TALENTS.map((t) => ({ talentId: t.id, ...cov.get(t.id)! }));
  const first = coverage[0];
  for (const c of coverage) {
    if (c.pair !== first.pair || c.situation !== first.situation || c.energy !== first.energy) {
      errors.push(
        `Unbalanced coverage: ${c.talentId} has ${c.pair}/${c.situation}/${c.energy} (pair/situation/energy), ${first.talentId} has ${first.pair}/${first.situation}/${first.energy}`,
      );
    }
    if (c.pair + c.situation + c.energy < 4) errors.push(`${c.talentId}: fewer than 4 independent questions`);
  }

  // --- overlap of talents -------------------------------------------
  const co = new Map<string, number>();
  for (const q of test) {
    const ts = q.options.map((o) => o.talent).sort();
    for (let i = 0; i < ts.length; i++)
      for (let j = i + 1; j < ts.length; j++) co.set(`${ts[i]}×${ts[j]}`, (co.get(`${ts[i]}×${ts[j]}`) ?? 0) + 1);
  }
  let maxCooccurrence = 0;
  for (const [k, n] of co) {
    maxCooccurrence = Math.max(maxCooccurrence, n);
    if (n > COOCCURRENCE_LIMIT) warnings.push(`Overlap: the pair ${k} meets ${n}× (limit ${COOCCURRENCE_LIMIT})`);
  }

  // --- similarity of wording ----------------------------------------
  const all = bank.flatMap((q) => q.options.map((o) => ({ ...o, tok: tokens(o.text) })));
  for (let i = 0; i < all.length; i++) {
    for (let j = i + 1; j < all.length; j++) {
      const sim = jaccard(all[i].tok, all[j].tok);
      if (sim >= SIMILARITY_LIMIT) {
        warnings.push(`Similar statements (${sim.toFixed(2)}): ${all[i].id} "${all[i].text}" ↔ ${all[j].id} "${all[j].text}"`);
      }
    }
  }
  const prompts = bank.map((q) => ({ id: q.id, tok: tokens(q.prompt) }));
  for (let i = 0; i < prompts.length; i++)
    for (let j = i + 1; j < prompts.length; j++)
      if (prompts[i].tok.size >= 3 && jaccard(prompts[i].tok, prompts[j].tok) >= SIMILARITY_LIMIT)
        warnings.push(`Similar prompts: ${prompts[i].id} ↔ ${prompts[j].id}`);

  // --- obviousness and length ---------------------------------------
  for (const q of bank) {
    for (const o of q.options) {
      const words = normalize(o.text).split(/\s+/);
      const stems = GIVEAWAY[o.talent] ?? [];
      const hit = stems.find((s) => words.some((w) => w.startsWith(s)));
      if (hit) warnings.push(`Obvious item: ${o.id} contains the root "${hit}" of the measured talent (${o.talent})`);
    }
    const lens = q.options.map((o) => o.text.length);
    const ratio = Math.max(...lens) / Math.min(...lens);
    if (ratio > LENGTH_RATIO_LIMIT) warnings.push(`Unbalanced option length: ${q.id} (ratio ${ratio.toFixed(1)})`);
  }

  return { errors, warnings, coverage, maxCooccurrence };
}
