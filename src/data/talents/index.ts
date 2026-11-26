import type { Talent } from '../types';
import { EXECUTION } from './execution';
import { INFLUENCE } from './influence';
import { RELATIONSHIPS } from './relationships';
import { THINKING } from './thinking';

/**
 * Talent database (28 talents, 7 in each of the 4 domains).
 * The order in this array is also the "canonical order" – the last, purely
 * technical criterion for a complete tie (see src/lib/scoring.ts).
 */
export const TALENTS: Talent[] = [...THINKING, ...EXECUTION, ...INFLUENCE, ...RELATIONSHIPS];

export const TALENT_BY_ID: Record<string, Talent> = Object.fromEntries(TALENTS.map((t) => [t.id, t]));
