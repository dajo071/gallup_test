/** Shared data-model types. The data is deliberately kept separate from both logic and UI. */

export type DomainId = 'thinking' | 'execution' | 'influence' | 'relationships';

export interface Domain {
  id: DomainId;
  name: string;
  short: string;
  description: string;
  /** Main colour of the domain (text, charts). */
  color: string;
  /** Soft background tint of the domain. */
  tint: string;
}

export interface Talent {
  id: string;
  name: string;
  domain: DomainId;
  /** Short characterisation (one sentence). */
  tagline: string;
  /** Bare verb phrase completing "you …" – used when composing the personal profile. */
  essence: string;
  /** Noun phrase – what the talent contributes to an activity (used in recommendations). */
  contribution: string;
  /** Detailed description. */
  description: string;
  /** Typical expressions in everyday life. */
  daily: string[];
  /** Expressions in the workplace. */
  work: string[];
  /** Activities where the talent applies best. */
  activities: string[];
  /** Situations in which the talent is an advantage. */
  advantages: string[];
  /** Risks of overusing the talent. */
  risks: string[];
  /** Development recommendations. */
  develop: string[];
  /** Concrete examples of how to use it. */
  examples: string[];
}

/** pair = forced choice between two statements, situation = situational question, energy = natural-energy question */
export type QuestionType = 'pair' | 'situation' | 'energy';

export interface QuestionOption {
  id: string;
  text: string;
  /** Talent that receives points for this answer. Never shown to the user. */
  talent: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  /** core = part of the test, reserve = spare item in the bank (e.g. for a parallel test form). */
  form: 'core' | 'reserve';
  prompt: string;
  options: QuestionOption[];
}

export type ActivityCategoryId = 'analytical' | 'creative' | 'organizational' | 'communication' | 'relational';

export interface ActivityCategory {
  id: ActivityCategoryId;
  name: string;
}

export interface Activity {
  id: string;
  name: string;
  category: ActivityCategoryId;
  /** Talents that apply to the activity, weighted 3 = key, 2 = strong, 1 = supporting. */
  talents: Record<string, 1 | 2 | 3>;
  /** Job roles or fields where the activity occurs. */
  roles: string[];
  /** Concrete first steps. */
  start: string[];
}

/** Answers: question id → id of the chosen option. */
export type Answers = Record<string, string>;
