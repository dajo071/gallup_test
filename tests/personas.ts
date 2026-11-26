import { TEST_QUESTIONS } from '../src/data/questions';
import { TALENTS } from '../src/data/talents';
import type { Answers, Question } from '../src/data/types';

/**
 * MODEL USERS
 * They serve exclusively to verify the algorithm – they do not enter the app.
 * Every persona has an "inner" preference strength for selected talents. The other
 * talents get a small pseudo-random noise (0–1, fixed seed), so that on questions
 * outside its profile the persona behaves like a real person with weak preferences
 * rather than mechanically (e.g. always the first option). In every question it picks
 * the option with the highest preference.
 */

export interface Persona {
  id: string;
  label: string;
  prefs: Record<string, number>;
  /** Talents that should end up in the TOP 5. */
  expectedTop5: string[];
}

export const PERSONAS: Persona[] = [
  {
    id: 'analytical',
    label: 'Strongly analytical and strategic person',
    prefs: { analyst: 10, strategist: 9, evaluator: 8, synthesizer: 7, explorer: 6, visionary: 3, precisionist: 2 },
    expectedTop5: ['analyst', 'strategist', 'evaluator', 'synthesizer', 'explorer'],
  },
  {
    id: 'communicative',
    label: 'Communicative and sociable person',
    prefs: { connector: 10, articulator: 9, energizer: 8, advocate: 7, teamplayer: 6, helmsman: 3, starter: 2 },
    expectedTop5: ['connector', 'articulator', 'energizer', 'advocate', 'teamplayer'],
  },
  {
    id: 'organized',
    label: 'Organized and performance-oriented person',
    prefs: { organizer: 10, driver: 9, dependable: 8, precisionist: 7, persister: 6, competitor: 3, strategist: 2 },
    expectedTop5: ['organizer', 'driver', 'dependable', 'precisionist', 'persister'],
  },
  {
    id: 'empathic',
    label: 'Empathic, cooperation-oriented person',
    prefs: { empath: 10, supporter: 9, teamplayer: 8, peacemaker: 7, guide: 6, confidant: 3, dependable: 2 },
    expectedTop5: ['empath', 'supporter', 'teamplayer', 'peacemaker', 'guide'],
  },
  {
    id: 'creative',
    label: 'Creative and innovative person',
    prefs: { innovator: 10, visionary: 9, starter: 8, explorer: 7, improviser: 6, synthesizer: 3, articulator: 2 },
    expectedTop5: ['innovator', 'visionary', 'starter', 'explorer', 'improviser'],
  },
  {
    id: 'leader',
    label: 'Decisive leader across domains',
    prefs: { helmsman: 10, decider: 9, strategist: 8, driver: 7, guide: 6, advocate: 3, organizer: 2 },
    expectedTop5: ['helmsman', 'decider', 'strategist', 'driver', 'guide'],
  },
];

export function answerAs(persona: Persona, questions: Question[] = TEST_QUESTIONS, noiseSeed = 1): Answers {
  // noise for talents outside the profile – fixed for a given persona and seed, independent of question order
  const noise = rng(persona.id.split('').reduce((s, ch) => s * 31 + ch.charCodeAt(0), 7) + noiseSeed * 7919);
  const weak = new Map(TALENTS.map((t) => [t.id, noise()]));
  const pref = (talent: string) => persona.prefs[talent] ?? weak.get(talent) ?? 0;
  const answers: Answers = {};
  for (const q of questions) {
    let best = q.options[0];
    for (const o of q.options) if (pref(o.talent) > pref(best.talent)) best = o;
    answers[q.id] = best.id;
  }
  return answers;
}

/** Small deterministic generator (mulberry32) – simulation of random answers for QA. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function answerRandomly(seed: number, questions: Question[] = TEST_QUESTIONS): Answers {
  const r = rng(seed);
  const answers: Answers = {};
  for (const q of questions) answers[q.id] = q.options[Math.floor(r() * q.options.length)].id;
  return answers;
}
