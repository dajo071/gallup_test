# Talent Discovery

An interactive test for identifying natural talents and strengths. The user answers 70 questions and gets their **TOP 5 talents** with a detailed interpretation, a personal profile, a ranking of all 28 talents and – after choosing the activities they are interested in – personalized recommendations on where and how to use their talents.

> **Disclaimer.** This is an original methodology inspired by the general principle of working with strengths. **It is not a psychometrically validated test or a clinical diagnostic tool.** The results are an indicative self-assessment; reliability and validity must still be verified through pilot testing and psychometric analysis (see [Limitations](#limitations-and-what-still-needs-validating)). The app is not affiliated with Gallup or the CliftonStrengths assessment and does not use its questions, theme names, texts or algorithms.

## What the app does

- intro screen (time, number of questions, how it works, optional name/nickname),
- a test of 70 questions of three types, progress indicator, back navigation, keyboard control,
- automatic saving – a test in progress and the results survive a page reload,
- evaluation: TOP 5 talents, talents ranked 6th–10th, a chart of the four domains, a ranking of all talents,
- for every talent: characterisation, description, expressions in life and at work, where it applies, advantages, risks, development, concrete examples,
- a personal profile composed from the real result (order of the TOP 5 + distribution across domains),
- a choice from 30 activities in 5 categories and their matching with talents (fit score, applied talents, rationale, roles, first steps),
- print / export to PDF (expands all details and appends the recommendations),
- retake the test.

No sign-up and no server: your name and answers stay in the browser's `localStorage`.

## Technology

| Layer | Choice |
| --- | --- |
| UI | React 19 + TypeScript |
| Build | Vite 8 |
| Styles | Tailwind CSS 4 |
| Icons, fonts | lucide-react, Manrope + Fraunces (bundled, no external requests) |
| Tests | Vitest |

The repository was empty, so the stack was chosen from scratch. The app is purely client-side (static files), so no backend or database is needed.

## Installation and running

Requires Node.js 20 or newer.

```bash
npm install
```

```bash
npm run dev
```

The app runs at the address Vite prints (by default http://localhost:5173).

Other commands:

```bash
npm run build
```

```bash
npm run preview
```

```bash
npm test
```

```bash
npm run qa
```

`npm run build` produces a static version in `dist/` (it can be uploaded to any hosting), `npm test` runs the 40 automated tests and `npm run qa` prints a methodology quality report.

## Project structure

```
src/
  data/                     DATA (no logic)
    types.ts                  data-model types
    domains.ts                4 domains
    talents/                  28 talents (one file per domain) + index
    questions.ts              bank of 84 questions + assembly of the test
    activities.ts             30 activities and their link to talents
  lib/                      LOGIC (no UI, testable on its own)
    scoring.ts                scoring algorithm
    profile.ts                interpretation – personal profile
    matching.ts               matching talents and activities
    questionQuality.ts        question quality checks
    storage.ts                local storage and state validation
    useAppState.ts            app state
  components/               INTERFACE
    Intro, Quiz, Results, TalentCard, DomainChart,
    Activities, Recommendations, ui
tests/                      tests + model users (personas.ts)
scripts/qa-report.ts        methodology quality report
```

## Methodology

### Talents

28 talents, 7 in each of the four domains:

| Strategic Thinking | Execution | Influence | Relationships |
| --- | --- | --- | --- |
| Analyst | Driver | Articulator | Empath |
| Strategist | Organizer | Advocate | Team Player |
| Explorer | Dependable | Helmsman | Guide |
| Innovator | Precisionist | Competitor | Peacemaker |
| Synthesizer | Starter | Decider | Connector |
| Visionary | Persister | Energizer | Supporter |
| Evaluator | Improviser | Negotiator | Confidant |

### Questions

The bank has 84 items, of which the test uses 70. Every answer option belongs to exactly one talent; the user never sees this link.

| Type | Count in the test | Composition | Appearances of each talent |
| --- | --- | --- | --- |
| Forced choice – pair within a domain | 28 | two related talents | 2× |
| Forced choice – pair across domains | 14 | two talents from different domains | 1× |
| Situational question | 14 | one option from every domain | 2× |
| Natural-energy question | 14 | 2 + 2 talents from two domains | 2× |

Every talent therefore has **exactly 7 opportunities** in three different formats, and no pair of talents meets more than twice. The remaining 14 pairs are spare items (e.g. for a parallel form of the test).

The within-domain pairs are deliberate: without them, a person with a strong domain would get all seven of its talents at the same level and the ranking would be decided by chance.

The order of the questions is fixed and alternates types and domains. Situations are chosen so that they are understandable to students and working people alike.

### Question quality checks

`src/lib/questionQuality.ts` automatically verifies:

- structure (existing talents, unique ids, correct number of options),
- balance (the same number of opportunities and the same maximum of points for every talent),
- overlap (how often the same pair of talents meets),
- overly similar wording (word similarity across all statements and prompts),
- overly obvious items (a statement contains the root of the measured talent's name),
- unbalanced option length within a question.

Current state: 0 errors, 0 warnings. The test `tests/methodology.test.ts` fails if that changes.

## Scoring algorithm

Implementation: `src/lib/scoring.ts`. It is deterministic, uses no randomness and does not depend on the order of the questions.

**1. Raw points.** A chosen option awards its talent 1 point (pair) or 2 points (a choice among four – a stronger signal). An option that is not chosen takes nothing away: choosing one statement does not mean the other talent is missing. Points are normalized by the maximum of the questions the user answered.

**2. Talent strength accounting for opponents.** A plain sum has a weakness with forced choice: a talent that happened to face only weak talents overtakes a talent that repeatedly "lost" to the very strongest. The ranking is therefore determined by a paired-comparison model (Bradley–Terry / Plackett–Luce):

- every talent has a strength γ; the probability that it wins a question is γ divided by the sum of γ of all options,
- strengths are estimated iteratively (a fixed 400 steps, start γ = 1),
- every talent gets one virtual comparison with the average talent (half a win, half a loss) – the same weak regularization for everyone, not a bonus,
- the displayed "relative strength" = γ / (γ + 1); 50% means average.

**3. Ranking.** By strength; on a tie raw points decide, then consistency (in how many question types the talent came through) and finally the fixed order in the database. If a talent outside the TOP 5 has the same strength as the fifth, the app tells the user.

**4. Distinctness of the profile.** Based on the mean strength of the TOP 5, a profile is labelled strong, mild or balanced; for a balanced profile the app warns that the ranking should be treated with more reserve. The thresholds are calibrated by simulation of random answers.

The score is computed only after the test is finished and is never shown while the test is being filled in.

### Matching with activities

`src/lib/matching.ts`. Every activity has talents assigned with a weight of 3 (key), 2 (strong) or 1 (supporting).

```
fit = Σ (weight × talent strength) / Σ weights      strength: 1 for the TOP 5, 0.5 for ranks 6–10, otherwise 0
```

From 55% the fit is strong, from 30% partial, below that low. The user's choice of an activity (interest) is not counted into the fit – the app deliberately keeps talent, interest and acquired skills apart and does not present a low fit as a prohibition.

## Verification results

| Check | Result |
| --- | --- |
| Automated tests (`npm test`) | 40 / 40 |
| Question bank check | 0 errors, 0 warnings |
| 6 model users | five of six have all 5 expected talents in the TOP 5; one has 4 of 5 (the fifth is ranked 6th) |
| 1,800 simulated people | on average 4.74 of 5 expected talents in the TOP 5 (plain sum of points: 4.55) |
| 5,000 random fills | every talent in the TOP 5 in 16.6–18.8% of cases (17.9% expected); no profile labelled strong |
| Walk-through in a browser | desktop 1280 px and mobile (iPhone 13): all steps incl. page reload, going back, choosing activities, PDF and retaking the test |

The model users (`tests/personas.ts`) serve only to check the algorithm and do not enter the app.

## Limitations and what still needs validating

- **No data from real people.** All checks are simulations. There is no pilot testing, no reliability estimate (e.g. test–retest), no item analysis and no validation against an external criterion.
- **The line between the 5th and 6th talent is soft.** With 70 questions and 28 talents every talent has 7 opportunities; in simulation, the fifth "true" talent is swapped with one of the following ones in roughly a quarter of cases. The app therefore also shows ranks 6–10.
- **The results are ipsative** – they say something about the order of talents within one person, not about whether the person is better at something than other people. They are not suitable for comparing people or for selecting employees.
- **The links of questions to talents and of activities to talents are expert estimates**, not empirically derived relationships.
- **Self-assessment** is subject to social desirability and current mood.

## Extending

- **New question:** add an item to `src/data/questions.ts`; `npm run qa` shows whether the bank stayed balanced.
- **New talent:** add it to the matching file in `src/data/talents/` and add questions so that it has the same number of opportunities.
- **New activity:** add it to `src/data/activities.ts` with talent weights.
- a parallel test form from the spare items, adaptive extra questions for close results,
- collecting anonymized answers (with consent) for psychometric analysis,
- more languages, shareable result links, a team overview.
