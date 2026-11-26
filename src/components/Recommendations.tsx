import { ArrowLeft, Briefcase, Footprints, Heart, Printer, Sparkles, Wrench } from 'lucide-react';
import { DOMAIN_BY_ID } from '../data/domains';
import { TALENT_BY_ID } from '../data/talents';
import { LEVEL_LABEL, matchSelected, suggestOther, type ActivityMatch, type FitLevel } from '../lib/matching';
import type { ScoringResult } from '../lib/scoring';
import { Button, Card, Eyebrow } from './ui';

const LEVEL_STYLE: Record<FitLevel, { color: string; tint: string }> = {
  strong: { color: '#1a8a79', tint: '#e4f5f2' },
  partial: { color: '#b8741a', tint: '#fbf1e1' },
  low: { color: '#6b7080', tint: '#eeeef0' },
};

function TalentChip({ talentId, note }: { talentId: string; note?: string }) {
  const t = TALENT_BY_ID[talentId];
  const d = DOMAIN_BY_ID[t.domain];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold" style={{ background: d.tint, color: d.color }}>
      {t.name}
      {note && <span className="font-medium opacity-70">· {note}</span>}
    </span>
  );
}

export function MatchCard({ match, compact = false }: { match: ActivityMatch; compact?: boolean }) {
  const s = LEVEL_STYLE[match.level];
  return (
    <Card className="avoid-break p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="font-display text-2xl font-medium tracking-tight">{match.activity.name}</h3>
        <span className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold" style={{ background: s.tint, color: s.color }}>
          {LEVEL_LABEL[match.level]} · {match.fit}%
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-line" aria-hidden>
        <div className="h-full rounded-full" style={{ width: `${match.fit}%`, background: s.color }} />
      </div>

      {(match.matched.length > 0 || match.near.length > 0) && (
        <div className="mt-5">
          <p className="text-xs font-bold uppercase tracking-wider text-faint">Talents you will use here</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {match.matched.map((m) => (
              <TalentChip key={m.talentId} talentId={m.talentId} note={`#${m.rank} in TOP 5`} />
            ))}
            {match.near.map((m) => (
              <TalentChip key={m.talentId} talentId={m.talentId} note={`rank ${m.rank}`} />
            ))}
          </div>
        </div>
      )}

      <p className="mt-5 text-[15px] leading-[1.7] text-ink/90">{match.why}</p>

      {!compact && (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h4 className="flex items-center gap-2 text-sm font-bold">
              <Briefcase size={16} className="text-accent" aria-hidden /> Where you will meet it
            </h4>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {match.activity.roles.map((r) => (
                <li key={r} className="rounded-lg bg-paper px-2.5 py-1.5 text-sm text-ink/85">
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="flex items-center gap-2 text-sm font-bold">
              <Footprints size={16} className="text-accent" aria-hidden /> How to start
            </h4>
            <ol className="mt-2.5 space-y-2">
              {match.activity.start.map((st, i) => (
                <li key={st} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[11px] font-bold text-accent">
                    {i + 1}
                  </span>
                  {st}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </Card>
  );
}

/** Three things the app deliberately does not mix up. */
export function ThreeLenses() {
  const items = [
    { icon: Sparkles, title: 'Natural talent', text: 'What comes easily to you and gives you energy. This is what the test measured.' },
    { icon: Heart, title: 'Personal interest', text: 'What attracts you. This is what you marked by choosing activities.' },
    { icon: Wrench, title: 'Skills and experience', text: 'What you already know and have tried out. Only you can judge this.' },
  ];
  return (
    <Card className="avoid-break p-5 sm:p-7">
      <h3 className="text-base font-bold">How to read the recommendations</h3>
      <div className="mt-4 grid gap-5 sm:grid-cols-3">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title}>
            <p className="flex items-center gap-2 text-sm font-bold">
              <Icon size={16} className="text-accent" aria-hidden /> {title}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm leading-relaxed text-muted">
        Things go best where all three meet. The fit score below speaks only about the first of them – it is not a verdict
        on what work you should do. An activity with a low fit can also be learned; it will probably just cost you more energy.
      </p>
    </Card>
  );
}

/** List of recommendations – used on screen and in the printout. */
export function RecommendationList({ result, selected }: { result: ScoringResult; selected: string[] }) {
  const matches = matchSelected(selected, result);
  const others = suggestOther(selected, result);
  return (
    <div className="space-y-5">
      <ThreeLenses />
      {matches.map((m) => (
        <MatchCard key={m.activity.id} match={m} />
      ))}
      {others.length > 0 && (
        <div className="pt-6">
          <h3 className="font-display text-2xl font-medium tracking-tight">You may not have considered</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            You did not pick these activities, but they rely strongly on your talents. Only you can judge whether you also enjoy them.
          </p>
          <div className="mt-4 space-y-5">
            {others.map((m) => (
              <MatchCard key={m.activity.id} match={m} compact />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface Props {
  result: ScoringResult;
  selected: string[];
  onBack: () => void;
  onResults: () => void;
}

export function Recommendations({ result, selected, onBack, onResults }: Props) {
  return (
    <div className="mx-auto max-w-4xl animate-rise">
      <Eyebrow>Step 2 of 2 · Recommendations</Eyebrow>
      <h1 className="mt-3 font-display text-4xl font-medium tracking-tight sm:text-5xl">Where you can use your talents</h1>
      <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">
        We compared the activities you selected with your strongest talents. They are ordered from the highest fit.
      </p>

      <div className="mt-8">
        <RecommendationList result={result} selected={selected} />
      </div>

      <div className="no-print mt-10 flex flex-wrap items-center justify-between gap-3">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft size={18} aria-hidden /> Edit selected activities
        </Button>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={onResults}>
            Back to my talents
          </Button>
          <Button onClick={() => window.print()}>
            <Printer size={18} aria-hidden /> Print / save as PDF
          </Button>
        </div>
      </div>
    </div>
  );
}
