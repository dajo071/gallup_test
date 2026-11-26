import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { DOMAINS, DOMAIN_BY_ID } from '../data/domains';
import { TALENT_BY_ID } from '../data/talents';
import type { ScoringResult } from '../lib/scoring';
import { Card, DomainIcon } from './ui';

/** Graphic of the four domains: share of the chosen answers + number of talents in the TOP 5. */
export function DomainChart({ result }: { result: ScoringResult }) {
  const max = Math.max(...result.domains.map((d) => d.share), 1);
  return (
    <Card className="avoid-break p-5 sm:p-7">
      <h3 className="font-display text-2xl font-medium tracking-tight">Your four domains</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">
        How your answers were distributed across the domains. Random answers would give each domain 25%.
      </p>

      {/* Stacked bar – the whole is 100% */}
      <div className="mt-6 flex h-4 gap-0.5 overflow-hidden rounded-full" role="img" aria-label="Distribution of answers across domains">
        {result.domains.map((d) => (
          <div key={d.domain} style={{ width: `${d.share}%`, background: DOMAIN_BY_ID[d.domain].color }} title={`${DOMAIN_BY_ID[d.domain].name}: ${d.share}%`} />
        ))}
      </div>

      <ul className="mt-6 space-y-4">
        {result.domains.map((d) => {
          const meta = DOMAIN_BY_ID[d.domain];
          return (
            <li key={d.domain}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[15px] font-bold" style={{ color: meta.color }}>
                  <DomainIcon domain={d.domain} size={16} />
                  {meta.name}
                </span>
                <span className="text-sm text-muted">
                  {d.topCount > 0 && (
                    <span className="mr-2 font-semibold text-ink">
                      {d.topCount} {d.topCount === 1 ? 'talent' : 'talents'} in the TOP 5
                    </span>
                  )}
                  <span className="font-bold tabular-nums text-ink">{d.share}%</span>
                </span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full" style={{ background: meta.tint }}>
                <div className="h-full rounded-full transition-[width] duration-700" style={{ width: `${(d.share / max) * 100}%`, background: meta.color }} />
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

/** Ranking of all talents – relative strength. */
export function FullRanking({ result }: { result: ScoringResult }) {
  const [open, setOpen] = useState(false);
  return (
    <Card className="overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="no-print flex w-full items-center justify-between gap-4 p-5 text-left sm:p-7"
      >
        <span>
          <span className="block font-display text-2xl font-medium tracking-tight">Ranking of all {result.ranking.length} talents</span>
          <span className="mt-1 block text-sm text-muted">The relative strength of every talent based on your answers.</span>
        </span>
        <ChevronDown size={20} className={`shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      <div className="collapsible border-t border-line p-5 sm:p-7" style={{ display: open ? 'block' : 'none' }}>
        <h3 className="print-only mb-4 font-display text-2xl font-medium">Ranking of all talents</h3>
        <ol className="grid gap-x-10 gap-y-2.5 md:grid-cols-2">
          {result.ranking.map((r) => {
            const t = TALENT_BY_ID[r.talentId];
            const d = DOMAIN_BY_ID[t.domain];
            return (
              <li key={r.talentId} className="flex items-center gap-3 text-sm">
                <span className="w-6 text-right font-semibold tabular-nums text-faint">{r.rank}.</span>
                <span className={`w-32 shrink-0 truncate ${r.rank <= 5 ? 'font-bold text-ink' : 'text-ink/80'}`}>{t.name}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-line">
                  <span className="block h-full rounded-full" style={{ width: `${r.percent}%`, background: d.color, opacity: r.rank <= 5 ? 1 : 0.55 }} />
                </span>
                <span className="w-10 text-right tabular-nums text-muted">{r.percent}%</span>
              </li>
            );
          })}
        </ol>
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
          {DOMAINS.map((d) => (
            <span key={d.id} className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full" style={{ background: d.color }} /> {d.name}
            </span>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-faint">
          Relative strength expresses how often the talent would "beat" an average talent, taking into account which
          talents it was compared with in the questions (50% = average). Talents at the end of the ranking are not
          weaknesses – they simply come less naturally to you than those at the top.
        </p>
      </div>
    </Card>
  );
}
