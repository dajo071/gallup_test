/**
 * Methodology quality report: `npm run qa`
 * Prints the question-bank check, the results of the model users
 * and a simulation of random answers (verifying that no talent is favoured).
 */
import { ACTIVITIES } from '../src/data/activities';
import { QUESTION_BANK, TEST_QUESTIONS } from '../src/data/questions';
import { TALENTS, TALENT_BY_ID } from '../src/data/talents';
import { checkQuestions } from '../src/lib/questionQuality';
import { scoreAnswers } from '../src/lib/scoring';
import { PERSONAS, answerAs, answerRandomly } from '../tests/personas';

const line = (s = '') => console.log(s);

line('=== 1. QUESTION BANK ===');
const types = { pair: 0, situation: 0, energy: 0 };
for (const q of TEST_QUESTIONS) types[q.type]++;
line(`Bank: ${QUESTION_BANK.length} items | Test: ${TEST_QUESTIONS.length} questions (pairs ${types.pair}, situational ${types.situation}, energy ${types.energy})`);
line(`Talents: ${TALENTS.length} | Activities: ${ACTIVITIES.length}`);

const report = checkQuestions(QUESTION_BANK, TEST_QUESTIONS);
const c = report.coverage[0];
line(`Coverage of every talent in the test: ${c.pair} pairs + ${c.situation} situational + ${c.energy} energy = ${c.pair + c.situation + c.energy} opportunities, max. ${c.maxPoints} points`);
line(`Highest number of meetings of the same pair of talents: ${report.maxCooccurrence}`);
line(`Errors: ${report.errors.length}`);
report.errors.forEach((e) => line('  ✗ ' + e));
line(`Warnings: ${report.warnings.length}`);
report.warnings.forEach((w) => line('  ! ' + w));

line();
line('=== 2. MODEL USERS ===');
let personasOk = true;
for (const p of PERSONAS) {
  const res = scoreAnswers(answerAs(p));
  const top = res.top5.map((r) => `${TALENT_BY_ID[r.talentId].name} ${r.percent}%`);
  const hits = p.expectedTop5.filter((id) => res.top5.some((r) => r.talentId === id)).length;
  const worst = Math.max(...p.expectedTop5.map((id) => res.ranking.find((r) => r.talentId === id)!.rank));
  const ok = hits >= 4 && worst <= 7 && res.top5[0].talentId === p.expectedTop5[0];
  personasOk &&= ok;
  line(`${ok ? '✓' : '✗'} ${p.label} – ${hits}/5 expected in the TOP 5, worst rank of an expected talent: ${worst}.`);
  line(`    TOP 5: ${top.join(', ')}  [${res.differentiation}]`);
}

{
  let bt = 0, raw = 0, n = 0;
  for (const p of PERSONAS)
    for (let seed = 1; seed <= 300; seed++) {
      const res = scoreAnswers(answerAs(p, TEST_QUESTIONS, seed));
      bt += p.expectedTop5.filter((id) => res.top5.some((r) => r.talentId === id)).length;
      const rawTop = [...res.ranking].sort((a, b) => b.rawShare - a.rawShare || a.rank - b.rank).slice(0, 5);
      raw += p.expectedTop5.filter((id) => rawTop.some((r) => r.talentId === id)).length;
      n++;
    }
  line(`Robustness (${n} simulated people): on average ${(bt / n).toFixed(2)} of 5 expected talents in the TOP 5 (plain sum of points without accounting for opponents: ${(raw / n).toFixed(2)})`);
}

line();
line('=== 3. SIMULATION OF RANDOM ANSWERS (5,000 runs) ===');
const N = 5000;
const inTop = new Map(TALENTS.map((t) => [t.id, 0]));
const mean = new Map(TALENTS.map((t) => [t.id, 0]));
const diff = { strong: 0, mild: 0, balanced: 0 };
for (let s = 1; s <= N; s++) {
  const res = scoreAnswers(answerRandomly(s));
  res.top5.forEach((r) => inTop.set(r.talentId, inTop.get(r.talentId)! + 1));
  res.ranking.forEach((r) => mean.set(r.talentId, mean.get(r.talentId)! + r.score / N));
  diff[res.differentiation]++;
}
const expected = (5 / TALENTS.length) * 100;
const shares = TALENTS.map((t) => ({ id: t.id, share: (inTop.get(t.id)! / N) * 100, mean: mean.get(t.id)! * 100 }));
shares.sort((a, b) => b.share - a.share);
line(`Expected share in the TOP 5 with random answers: ${expected.toFixed(1)}%`);
line(`Most frequent:  ${shares[0].id} ${shares[0].share.toFixed(1)}%`);
line(`Least frequent: ${shares.at(-1)!.id} ${shares.at(-1)!.share.toFixed(1)}%`);
const means = shares.map((s) => s.mean);
line(`Average talent score: ${Math.min(...means).toFixed(1)} – ${Math.max(...means).toFixed(1)}%`);
line(`Distinctness of random profiles: strong ${((diff.strong / N) * 100).toFixed(1)}%, mild ${((diff.mild / N) * 100).toFixed(1)}%, balanced ${((diff.balanced / N) * 100).toFixed(1)}%`);

if (report.errors.length > 0 || !personasOk) process.exit(1);
