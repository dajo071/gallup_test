import type { Domain, DomainId } from './types';

export const DOMAINS: Domain[] = [
  {
    id: 'thinking',
    name: 'Strategic Thinking',
    short: 'Thinking',
    description: 'How you work with information, ideas and the future.',
    color: '#5457cd',
    tint: '#eeeefb',
  },
  {
    id: 'execution',
    name: 'Execution',
    short: 'Execution',
    description: 'How you turn intentions into finished results.',
    color: '#b8741a',
    tint: '#fbf1e1',
  },
  {
    id: 'influence',
    name: 'Influence',
    short: 'Influence',
    description: 'How you communicate, push ideas forward and move people.',
    color: '#c8456b',
    tint: '#fbebf0',
  },
  {
    id: 'relationships',
    name: 'Relationships',
    short: 'Relationships',
    description: 'How you understand people, cooperate and build trust.',
    color: '#1a8a79',
    tint: '#e4f5f2',
  },
];

export const DOMAIN_BY_ID = Object.fromEntries(DOMAINS.map((d) => [d.id, d])) as Record<DomainId, Domain>;
