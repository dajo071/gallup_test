import { DOMAIN_BY_ID } from '../data/domains';
import { TALENT_BY_ID } from '../data/talents';
import type { DomainId } from '../data/types';
import type { ScoringResult } from './scoring';

/**
 * INTERPRETATION OF RESULTS
 * The personal profile is composed exclusively from the real result: from the order of
 * the TOP 5, from the distribution across domains and from the combination of the two
 * strongest talents. The same result always produces the same text.
 */

const DOMAIN_STYLE: Record<DomainId, string> = {
  thinking: 'You enter situations head first – you need to understand things, see the connections and have it thought through where you are heading.',
  execution: 'You are a person of action – you feel best when things move, have order and get carried through to the end.',
  influence: 'Your natural strength is acting on others – you can speak up, push an idea forward and get people moving.',
  relationships: 'You see the world through people – trust, understanding and doing things together matter to you.',
};

/** What a combination of two domains means (key = alphabetically sorted pair). */
const COMBO: Record<string, string> = {
  'thinking+thinking': 'Both of your strongest talents are about thinking: you bring the most value where things need to be thought through well before anyone acts.',
  'execution+thinking': 'The combination of thinking and execution means your ideas do not stay on paper – you can turn them into concrete work.',
  'influence+thinking': 'The combination of thinking and influence means you can not only arrive at a good idea but also win others over to it.',
  'relationships+thinking': 'The combination of thinking and relationships means you approach problems with deliberation and, at the same time, with a feel for the people they affect.',
  'execution+execution': 'Both of your strongest talents are about execution: you are the one who can be relied on when something really has to get done.',
  'execution+influence': 'The combination of execution and influence means you can pull not only the work but also the people around it.',
  'execution+relationships': 'The combination of execution and relationships means you achieve results in a way that wins people rather than losing them.',
  'influence+influence': 'Both of your strongest talents are about influence: your element is situations in which someone has to speak up, decide or carry others along.',
  'influence+relationships': 'The combination of influence and relationships means you can lead people and understand them at the same time – you come across as convincing and yet human.',
  'relationships+relationships': 'Both of your strongest talents are about relationships: your greatest value is what you can create between people.',
};

const list = (items: string[]) =>
  items.length <= 1
    ? items.join('')
    : items.length === 2
      ? `${items[0]} and ${items[1]}`
      : `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;

export interface Profile {
  headline: string;
  paragraphs: string[];
}

export function buildProfile(result: ScoringResult): Profile {
  const top = result.top5.map((r) => TALENT_BY_ID[r.talentId]);
  const [t1, t2, ...rest] = top;

  const byDomain = [...result.domains].sort((a, b) => b.topCount - a.topCount || b.points - a.points);
  const lead = byDomain[0];
  const present = byDomain.filter((d) => d.topCount > 0);
  const missing = byDomain.filter((d) => d.topCount === 0);
  const leadName = DOMAIN_BY_ID[lead.domain].name;

  let headline: string;
  let shape: string;
  if (lead.topCount >= 4) {
    headline = `Focused profile: ${leadName}`;
    shape = `Your profile is strongly focused – ${lead.topCount === 5 ? 'all five' : 'four of your five'} strongest talents belong to the ${leadName} domain. ${DOMAIN_STYLE[lead.domain]}`;
  } else if (lead.topCount === 3) {
    const others = present.slice(1).map((d) => DOMAIN_BY_ID[d.domain].name);
    headline = `Centre of gravity: ${leadName}`;
    shape = `The centre of gravity of your profile lies in the ${leadName} domain (three of the five talents), complemented by the ${list(others)} ${others.length > 1 ? 'domains' : 'domain'}. ${DOMAIN_STYLE[lead.domain]}`;
  } else {
    const names = present.map((d) => DOMAIN_BY_ID[d.domain].name);
    headline = present.length === 4 ? 'Versatile profile' : 'Varied profile';
    shape = `Your profile is varied – your five strongest talents are spread across ${present.length === 4 ? 'all four domains' : `the ${list(names)} domains`}. You can therefore move in several types of situations, most naturally in the one set by your first two talents.`;
  }

  const leadPair = `At the head of your profile stands ${t1.name}: you ${t1.essence}. Right behind it comes ${t2.name} – you ${t2.essence}. ${COMBO[[t1.domain, t2.domain].sort().join('+')]}`;

  const restText = `Your profile is rounded out by ${list(rest.map((t) => `${t.name} (you ${t.essence})`))}.`;

  const paragraphs = [shape, leadPair, restText];

  if (missing.length > 0 && lead.topCount < 5) {
    const names = missing.map((d) => DOMAIN_BY_ID[d.domain].name);
    paragraphs.push(
      `${names.length > 1 ? 'The domains' : 'The domain'} ${list(names)} did not appear among your five strongest talents. That is no weakness or inability – only a sign that activities of this kind probably cost you more energy than they give. For tasks like these it pays to rely on people to whom they come naturally.`,
    );
  } else if (lead.topCount === 5) {
    paragraphs.push(
      'A profile this concentrated is a great strength, but also a reason to look for collaborators with talents from the other domains – they supply what does not come naturally to you.',
    );
  }

  if (result.differentiation === 'balanced') {
    paragraphs.push(
      'Your answers were fairly even – the differences between talents are small, so treat the ranking with more reserve. It may mean versatility, but also that you hesitated on several questions.',
    );
  }

  return { headline, paragraphs };
}
