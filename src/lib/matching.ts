import { ACTIVITIES } from '../data/activities';
import { TALENT_BY_ID } from '../data/talents';
import type { Activity } from '../data/types';
import type { ScoringResult } from './scoring';

/**
 * MATCHING TALENTS AND ACTIVITIES
 *
 * Fit = weighted share of the talents the activity relies on that the user has
 * among their strongest:
 *
 *   fit = Σ (talent weight in the activity × user's talent strength) / Σ weights
 *
 *   strength = 1    talent is in the TOP 5
 *            = 0.5  talent is ranked 6th–10th (a close talent)
 *            = 0    otherwise
 *
 * The user's choice of an activity (interest) is NOT counted into the fit – interest
 * and talent are two different things and the app shows them separately.
 */

export const STRENGTH_TOP5 = 1;
export const STRENGTH_NEXT5 = 0.5;

export type FitLevel = 'strong' | 'partial' | 'low';

export interface ActivityMatch {
  activity: Activity;
  /** 0–100 */
  fit: number;
  level: FitLevel;
  /** TOP 5 talents that apply to the activity (ordered by weight). */
  matched: { talentId: string; weight: number; rank: number }[];
  /** Close talents (ranked 6th–10th) that apply to the activity. */
  near: { talentId: string; weight: number; rank: number }[];
  /** Key talents of the activity (weight ≥ 2) that the user does not have among their strongest. */
  missing: string[];
  why: string;
}

export const LEVEL_LABEL: Record<FitLevel, string> = {
  strong: 'Strong fit',
  partial: 'Partial fit',
  low: 'Low fit',
};

const list = (items: string[]) =>
  items.length <= 1
    ? items.join('')
    : items.length === 2
      ? `${items[0]} and ${items[1]}`
      : `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;

export function matchActivity(activity: Activity, result: ScoringResult): ActivityMatch {
  const rankOf = new Map(result.ranking.map((r) => [r.talentId, r.rank]));
  const entries = Object.entries(activity.talents).sort((a, b) => b[1] - a[1]);

  let sum = 0;
  let total = 0;
  const matched: ActivityMatch['matched'] = [];
  const near: ActivityMatch['near'] = [];
  const missing: string[] = [];

  for (const [talentId, weight] of entries) {
    const rank = rankOf.get(talentId) ?? Infinity;
    total += weight;
    if (rank <= 5) {
      sum += weight * STRENGTH_TOP5;
      matched.push({ talentId, weight, rank });
    } else if (rank <= 10) {
      sum += weight * STRENGTH_NEXT5;
      near.push({ talentId, weight, rank });
      if (weight >= 2) missing.push(talentId);
    } else if (weight >= 2) {
      missing.push(talentId);
    }
  }

  const fit = total > 0 ? Math.round((sum / total) * 100) : 0;
  const level: FitLevel = fit >= 55 ? 'strong' : fit >= 30 ? 'partial' : 'low';

  return { activity, fit, level, matched, near, missing, why: explain(level, matched, near, missing) };
}

function explain(
  level: FitLevel,
  matched: ActivityMatch['matched'],
  near: ActivityMatch['near'],
  missing: string[],
): string {
  const contributions = matched.map((m) => {
    const t = TALENT_BY_ID[m.talentId];
    return `${t.name} brings ${t.contribution}`;
  });
  const nearNames = near.map((n) => TALENT_BY_ID[n.talentId].name);
  const missingNames = missing.map((id) => TALENT_BY_ID[id].name);
  const nearText = nearNames.length
    ? ` Also helping: your close ${nearNames.length > 1 ? 'talents' : 'talent'} ${list(nearNames)} (ranked 6th–10th).`
    : '';

  if (level === 'strong') {
    return `This activity stands on what comes naturally to you. ${contributions.join('; ')}.${nearText} If it also appeals to you, it is a combination in which you can grow fast and with less effort.`;
  }
  if (level === 'partial') {
    const have = contributions.length
      ? `You have part of what this activity requires naturally: ${contributions.join('; ')}.`
      : `None of your five strongest talents is key here, but you can lean on your close talents.`;
    const gap = missingNames.length
      ? ` The activity also relies on the ${missingNames.length > 1 ? 'talents' : 'talent'} ${list(missingNames)}, which ${missingNames.length > 1 ? 'do' : 'does'} not belong to your TOP 5 – this part can be supplemented by practice or by cooperation.`
      : '';
    return `${have}${nearText}${gap}`;
  }
  const key = missingNames.length ? ` (mainly ${list(missingNames)})` : '';
  const some = contributions.length ? ` At least this helps: ${contributions.join('; ')}.` : '';
  return `This activity rests mainly on talents that are not among your most prominent${key}.${some}${nearText} Your interest is just as important a piece of information, though: if the activity attracts you, it can be learned – just expect it may cost you more energy. Try it on a small scale first.`;
}

/** Evaluates the selected activities, ordered from the highest fit (ties by order in the database). */
export function matchSelected(selectedIds: string[], result: ScoringResult): ActivityMatch[] {
  const selected = new Set(selectedIds);
  return ACTIVITIES.filter((a) => selected.has(a.id))
    .map((a) => matchActivity(a, result))
    .sort((a, b) => b.fit - a.fit);
}

/** Activities the user did not select but that fit their talents strongly. */
export function suggestOther(selectedIds: string[], result: ScoringResult, limit = 3): ActivityMatch[] {
  const selected = new Set(selectedIds);
  return ACTIVITIES.filter((a) => !selected.has(a.id))
    .map((a) => matchActivity(a, result))
    .filter((m) => m.level === 'strong')
    .sort((a, b) => b.fit - a.fit)
    .slice(0, limit);
}
