import { ArrowRight, Clock, Compass, ListChecks, Lock, Sparkles } from 'lucide-react';
import { DOMAINS } from '../data/domains';
import { TEST_QUESTIONS } from '../data/questions';
import { TALENTS } from '../data/talents';
import { Button, Card, Disclaimer, DomainIcon, Eyebrow } from './ui';

interface Props {
  name: string;
  answered: number;
  onName: (name: string) => void;
  onStart: () => void;
  onRestart: () => void;
}

const GAINS = [
  { icon: Sparkles, title: 'Your TOP 5 talents', text: 'Your five most prominent talents in order, with a detailed description of each.' },
  { icon: Compass, title: 'Where to use them', text: 'Your talents matched with the activities that interest you, plus concrete first steps.' },
  { icon: ListChecks, title: 'Risks and growth', text: 'What can go wrong when you overdo a talent, and how to develop it further.' },
];

const STEPS = [
  'You choose, from two or four options, the one that is closer to you. There are no right or wrong answers.',
  'Answer according to who you really are – not who you would like to be or what is expected of you.',
  'Your progress is saved automatically. You can pause the test and continue later.',
];

export function Intro({ name, answered, onName, onStart, onRestart }: Props) {
  const total = TEST_QUESTIONS.length;
  const minutes = Math.round((total * 12) / 60);
  const inProgress = answered > 0 && answered < total;

  return (
    <div className="animate-rise">
      <section className="mx-auto max-w-3xl pt-6 text-center sm:pt-14">
        <Eyebrow>Natural talent test</Eyebrow>
        <h1 className="mt-4 font-display text-[40px] leading-[1.05] font-medium tracking-tight text-ink sm:text-6xl">
          Discover where you are <em className="text-accent">naturally</em> strong.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-muted">
          Each of us has a unique combination of abilities, ways of thinking and natural preferences. Some people excel at
          analysis, others at communication, organizing, creativity or building relationships.
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-[17px] leading-relaxed text-ink">
          Find out which talents are your strongest and how you can use them at work and in your personal life.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-ink">
          <span className="inline-flex items-center gap-2">
            <Clock size={16} className="text-accent" aria-hidden /> about {minutes} minutes
          </span>
          <span className="inline-flex items-center gap-2">
            <ListChecks size={16} className="text-accent" aria-hidden /> {total} questions
          </span>
          <span className="inline-flex items-center gap-2">
            <Lock size={16} className="text-accent" aria-hidden /> no sign-up
          </span>
        </div>

        <Card className="mx-auto mt-9 max-w-md p-5 text-left sm:p-6">
          <label htmlFor="name" className="text-sm font-semibold text-ink">
            What should we call you? <span className="font-normal text-faint">(optional)</span>
          </label>
          <input
            id="name"
            type="text"
            value={name}
            maxLength={40}
            autoComplete="off"
            placeholder="Name or nickname"
            onChange={(e) => onName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onStart()}
            className="mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3 text-base text-ink placeholder:text-faint focus:border-accent focus:outline-none"
          />
          <Button className="mt-4 w-full py-3.5 text-base" onClick={onStart}>
            {inProgress ? `Continue the test (${answered}/${total})` : 'Discover my talents'}
            <ArrowRight size={18} aria-hidden />
          </Button>
          {inProgress && (
            <button onClick={onRestart} className="mt-3 w-full text-center text-sm font-medium text-muted underline-offset-4 hover:underline">
              Start over
            </button>
          )}
          <p className="mt-3 text-center text-xs leading-relaxed text-faint">
            Your name and answers stay only in your browser. Nothing is sent anywhere.
          </p>
        </Card>
      </section>

      <section className="mt-16 grid gap-4 sm:grid-cols-3">
        {GAINS.map(({ icon: Icon, title, text }) => (
          <Card key={title} className="p-6">
            <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <Icon size={20} aria-hidden />
            </span>
            <h3 className="mt-4 text-base font-bold text-ink">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
          </Card>
        ))}
      </section>

      <section className="mt-16 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-medium tracking-tight">How the test works</h2>
          <ol className="mt-5 space-y-4">
            {STEPS.map((s, i) => (
              <li key={i} className="flex gap-4">
                <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">
                  {i + 1}
                </span>
                <p className="text-[15px] leading-relaxed text-muted">{s}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="font-display text-3xl font-medium tracking-tight">
            {TALENTS.length} talents in four domains
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {DOMAINS.map((d) => (
              <li key={d.id} className="rounded-2xl p-4" style={{ background: d.tint }}>
                <span className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: d.color }}>
                  <DomainIcon domain={d.id} size={16} /> {d.name}
                </span>
                <p className="mt-1 text-sm leading-relaxed text-ink/75">{d.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Disclaimer className="mx-auto mt-14 max-w-3xl text-center" />
    </div>
  );
}
