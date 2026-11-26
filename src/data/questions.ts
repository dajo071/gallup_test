import type { Question, QuestionType } from './types';

/**
 * QUESTION BANK (84 items)
 *
 * Design (every talent gets exactly 7 opportunities in the test):
 *  - 28 pairs WITHIN a domain   (each talent 2×) – fine discrimination between related talents
 *  - 14 pairs ACROSS domains    (each talent 1×)
 *  - 14 situational questions, one option from every domain (each talent 2×)
 *  - 14 natural-energy questions, 2 + 2 talents from two domains (each talent 2×)
 *  - 14 spare pairs (form: 'reserve', each talent 1×) – not part of the test
 *
 * To add a question just add an item below. The balance of the bank is checked by
 * `npm run qa` (src/lib/questionQuality.ts).
 */

type Opt = [text: string, talent: string];

function make(id: string, type: QuestionType, form: Question['form'], prompt: string, opts: Opt[]): Question {
  return {
    id,
    type,
    form,
    prompt,
    options: opts.map(([text, talent], i) => ({ id: `${id}-${'abcd'[i]}`, text, talent })),
  };
}

const pair = (id: string, prompt: string, a: Opt, b: Opt, form: Question['form'] = 'core') =>
  make(id, 'pair', form, prompt, [a, b]);
const situation = (id: string, prompt: string, ...opts: Opt[]) => make(id, 'situation', 'core', prompt, opts);
const energy = (id: string, prompt: string, ...opts: Opt[]) => make(id, 'energy', 'core', prompt, opts);

/* ------------------------------------------------------------------ */
/* 1. Pairs within a domain                                            */
/* ------------------------------------------------------------------ */

export const WITHIN_PAIRS: Question[] = [
  // Thinking
  pair('w01', 'An acquaintance excitedly shows you an offer that looks too good to be true.',
    ['I start working out exactly how it functions and what the price is made of.', 'analyst'],
    ['I remind them of everything that could go wrong and advise them not to rush.', 'evaluator']),
  pair('w02', 'Before an important decision…',
    ['…I soberly write down what speaks for and what against.', 'evaluator'],
    ['…I think through several possible routes and where each one leads.', 'strategist']),
  pair('w03', 'When I think about what comes next…',
    ['…I look for the cleverest way to get to what I want.', 'strategist'],
    ['…I picture how my life or work could look in several years.', 'visionary']),
  pair('w04', 'I enjoy more…',
    ['…imagining where things will develop over time.', 'visionary'],
    ['…coming up with how something could be done in a completely different way right now.', 'innovator']),
  pair('w05', 'When I have a free afternoon just for myself…',
    ['…I would most like to tinker with something and make it my own way.', 'innovator'],
    ['…I would most like to immerse myself in a topic I do not know much about yet.', 'explorer']),
  pair('w06', 'In a good book or lecture, what I value most is…',
    ['…learning something completely new.', 'explorer'],
    ['…that it helps me understand how things fit together.', 'synthesizer']),
  pair('w07', 'When I try to understand something…',
    ['…I look for the big picture and the principle that explains it all.', 'synthesizer'],
    ['…I take it apart and examine each piece separately.', 'analyst']),

  // Execution
  pair('w08', 'What drives me most at work is…',
    ['…the feeling that I close something off every day.', 'driver'],
    ['…knowing that I will not let up, even if it takes a long time.', 'persister']),
  pair('w09', 'When I no longer feel like carrying on with something half done, I carry on mostly because…',
    ['…I do not want to give up on what I once took on.', 'persister'],
    ['…a promise is a promise.', 'dependable']),
  pair('w10', 'When I hand in work, what matters most to me is…',
    ['…that it is on time and exactly as we agreed.', 'dependable'],
    ['…that there is not a single mistake in it, even if nobody would notice.', 'precisionist']),
  pair('w11', 'In preparing a bigger event, I would most enjoy…',
    ['…fine-tuning the little things so that everything looks and works flawlessly.', 'precisionist'],
    ['…putting together the overall plan: what happens when and in what order.', 'organizer']),
  pair('w12', 'For a trip to an unfamiliar city…',
    ['…I go with a prepared programme and bookings.', 'organizer'],
    ['…I go without a plan and decide based on what catches my eye on the spot.', 'improviser']),
  pair('w13', 'I feel better when…',
    ['…I react on the fly to whatever the day brings.', 'improviser'],
    ['…I get something going from scratch on my own, something that was not there before.', 'starter']),
  pair('w14', 'What gives me more joy is…',
    ['…the moment a new thing finally gets off the ground.', 'starter'],
    ['…the moment a thing is done and I can close it.', 'driver']),

  // Influence
  pair('w15', 'When I tell someone about something that caught my interest, what I care about is…',
    ['…that they understand it well.', 'articulator'],
    ['…that they begin to see it the way I do.', 'advocate']),
  pair('w16', 'When someone has a different opinion from mine…',
    ['…I look for an argument that will bring them over to my side.', 'advocate'],
    ['…I look for a solution in which everyone finds something of their own.', 'negotiator']),
  pair('w17', 'When a group cannot agree on what to do next…',
    ['…I find out what each person needs and build a deal out of it.', 'negotiator'],
    ['…I say how we will do it and take charge.', 'helmsman']),
  pair('w18', 'In a situation where nobody knows what to do…',
    ['…I take the floor and begin steering people.', 'helmsman'],
    ['…I calmly make up my own mind and go my own way.', 'decider']),
  pair('w19', 'What describes me better…',
    ['…I do not need to measure myself against anybody, I trust my own judgement.', 'decider'],
    ['…I give my best performance when I have someone to match strength with.', 'competitor']),
  pair('w20', 'In a shared game or sport…',
    ['…what matters to me most is to win.', 'competitor'],
    ['…I am the one who cheers the others on and lifts their mood.', 'energizer']),
  pair('w21', 'When I want to help someone with a hard task…',
    ['…I give them the appetite and the belief that they can handle it.', 'energizer'],
    ['…I explain it to them so that they understand it.', 'articulator']),

  // Relationships
  pair('w22', 'When someone close to me has a hard day…',
    ['…I try to grasp what they are going through and I listen to them.', 'empath'],
    ['…I ask what needs to be done, and I do it.', 'supporter']),
  pair('w23', 'When someone cannot cope with a task…',
    ['…I help them with it so that they have it behind them.', 'supporter'],
    ['…I show them the method so that next time they can manage on their own.', 'guide']),
  pair('w24', 'In a group I am pleased more…',
    ['…when I see individuals getting better.', 'guide'],
    ['…when I feel that we are all pulling on the same rope.', 'teamplayer']),
  pair('w25', 'At a bigger event…',
    ['…I stick with my crowd and enjoy that we are together.', 'teamplayer'],
    ['…I gladly get to know people I have not met yet.', 'connector']),
  pair('w26', 'In relationships, what suits me better is…',
    ['…knowing many people from different circles.', 'connector'],
    ['…having a handful of people with whom I can say absolutely everything.', 'confidant']),
  pair('w27', 'When a friend does something that upsets me…',
    ['…I tell them openly; honesty is the foundation for me.', 'confidant'],
    ['…I would rather let it go; peace between us matters more than being right.', 'peacemaker']),
  pair('w28', 'When two people near me have a quarrel…',
    ['…I try to calm them and find what they agree on.', 'peacemaker'],
    ['…I notice mainly how each of them feels and what hurt them.', 'empath']),
];

/* ------------------------------------------------------------------ */
/* 2. Pairs across domains                                             */
/* ------------------------------------------------------------------ */

export const CROSS_PAIRS: Question[] = [
  pair('x01', 'When I get a new task…',
    ['…I first want to understand what exactly it consists of and why it came about.', 'analyst'],
    ['…I immediately think about how to bring it to completion as soon as possible.', 'driver']),
  pair('x02', 'In a shared project I enjoy more…',
    ['…working out which route is worth taking.', 'strategist'],
    ['…laying out who does what and by when.', 'organizer']),
  pair('x03', 'I am offered two tasks. I choose the one…',
    ['…where I will learn something new, even if I do not know how it will turn out.', 'explorer'],
    ['…that someone entrusted to me because they know I will not leave it half done.', 'dependable']),
  pair('x04', 'When I work on something of my own…',
    ['…I enjoy trying unusual methods, even at the cost of mistakes.', 'innovator'],
    ['…I enjoy polishing it so that no flaw can be found in it.', 'precisionist']),
  pair('x05', 'When an interesting idea appears…',
    ['…I first need to think it over in peace from every side.', 'synthesizer'],
    ['…I would most like to try it out in practice right away.', 'starter']),
  pair('x06', 'I am better at…',
    ['…seeing where things could get to.', 'visionary'],
    ['…holding out until they really do get there.', 'persister']),
  pair('x07', 'When circumstances suddenly change…',
    ['…I stop and weigh what the new situation really means.', 'evaluator'],
    ['…I adapt and carry on with what is available.', 'improviser']),
  pair('x08', 'After an important conversation I usually remember…',
    ['…the telling sentences and turns of phrase that came up in it.', 'articulator'],
    ['…how the other person felt during it.', 'empath']),
  pair('x09', 'When a group chooses among several proposals…',
    ['…I fight for the one I believe in.', 'advocate'],
    ['…I back the one on which the most people agree.', 'teamplayer']),
  pair('x10', 'When I look after a less experienced person…',
    ['…I tell them clearly what to do and what I expect.', 'helmsman'],
    ['…I let them try and help them work it out.', 'guide']),
  pair('x11', 'When a group begins to contest who is better…',
    ['…I come alive and want to show what is in me.', 'competitor'],
    ['…I try to calm it down so that nobody feels bad.', 'peacemaker']),
  pair('x12', 'When I face a hard choice…',
    ['…I rely on my own judgement.', 'decider'],
    ['…I phone around to people who have experience with it.', 'connector']),
  pair('x13', 'When I see that someone is falling behind…',
    ['…I say a few words that make the work feel lighter to them.', 'energizer'],
    ['…I take a piece of their work onto myself.', 'supporter']),
  pair('x14', 'When working with a new person…',
    ['…I first want to be clear about what each expects from the other.', 'negotiator'],
    ['…I first want to get to know them better.', 'confidant']),
];

/* ------------------------------------------------------------------ */
/* 3. Situational questions (one option from every domain)             */
/* ------------------------------------------------------------------ */

export const SITUATIONS: Question[] = [
  situation('s01', 'Your class, group of friends or team is to prepare a bigger shared event within a month, and nothing is happening yet. What do you do first?',
    ['I find out what the budget is, how many people will come and what must be arranged.', 'analyst'],
    ['I write a list of tasks and propose who takes what.', 'organizer'],
    ['I call people together, say that we need to get going, and take charge.', 'helmsman'],
    ['I reach out to acquaintances who can help with a venue, music or food.', 'connector']),
  situation('s02', 'You join a team contest (a quiz, a tournament, a hackathon). What role do you naturally find?',
    ['I think about tactics – what to focus on and what to leave out.', 'strategist'],
    ['I take a specific part and make sure it is completed to the dot.', 'dependable'],
    ['I watch the score and rally everyone to beat the opponents.', 'competitor'],
    ['I do whatever is needed – fetching, carrying, filling in.', 'supporter']),
  situation('s03', 'You begin in a new place (school, job, course). What is typical for you in the first weeks?',
    ['I soak up everything new and ask how things work here.', 'explorer'],
    ['I make sure my first tasks are free of a single mistake.', 'precisionist'],
    ['I quickly form my own view and do things my own way.', 'decider'],
    ['I look for one or two people I will really click with.', 'confidant']),
  situation('s04', 'The group is bored and nobody knows what to do. How do you react?',
    ['I come up with something we have never tried before.', 'innovator'],
    ['I say "let’s go" and we just set off – the programme will turn up.', 'starter'],
    ['I stir up the mood so that people get an appetite for doing something.', 'energizer'],
    ['I notice who feels like what and who is tired, and suggest accordingly.', 'empath']),
  situation('s05', 'A group project has stalled – people are tired and cannot agree. What do you do?',
    ['I step back and name what we are actually after.', 'synthesizer'],
    ['I keep working on my part – I do not want to stop.', 'persister'],
    ['I look for a compromise between what the different sides want.', 'negotiator'],
    ['I suggest that we sit down and finish it together.', 'teamplayer']),
  situation('s06', 'At the last minute you are asked to tell newcomers or younger students about what you do. How do you approach it?',
    ['I talk about where this field is heading and what will one day be possible in it.', 'visionary'],
    ['I do not need preparation – I will react to what interests them.', 'improviser'],
    ['I come up with a good story and examples so that it is understandable.', 'articulator'],
    ['I find out what they already know and help them take a first step of their own.', 'guide']),
  situation('s07', 'A meeting has been going on for a long time about a disputed proposal and time is running. What is your natural reaction?',
    ['I summarize factually what speaks for and what against.', 'evaluator'],
    ['I push for us to conclude and move on.', 'driver'],
    ['I stand up for the variant I consider right and keep persuading.', 'advocate'],
    ['I calm the heated debate so that people listen to each other again.', 'peacemaker']),
  situation('s08', 'In shared work a serious error turns up just before the deadline. What do you do?',
    ['I look for where exactly the error arose and what caused it.', 'analyst'],
    ['I take it on myself – I stay until it is put right.', 'dependable'],
    ['I decide whether we hand in with the error or ask for an extension.', 'decider'],
    ['I call everyone together so that we sort it out jointly.', 'teamplayer']),
  situation('s09', 'A younger sibling or acquaintance is preparing for an important exam and asks for your help. How do you help?',
    ['I advise on what to focus on and what to safely skip.', 'strategist'],
    ['I go through the exercises with them and point out every error.', 'precisionist'],
    ['I give them self-belief and a taste for learning.', 'energizer'],
    ['I find out what they do not understand and patiently teach it.', 'guide']),
  situation('s10', 'A neighbour has been making noise for a long time that bothers the whole building. What do you do?',
    ['I look up what rules apply and what options we have.', 'explorer'],
    ['I ring their bell today and tell them.', 'starter'],
    ['I propose an arrangement – when yes and when no.', 'negotiator'],
    ['I mainly make sure the quarrel does not turn into war between neighbours.', 'peacemaker']),
  situation('s11', 'You and your friends want to raise money for a good cause. What do you most gladly contribute?',
    ['I think up an unusual way to run the collection.', 'innovator'],
    ['I go from person to person and keep going after the tenth refusal.', 'persister'],
    ['I write an appeal that speaks to people.', 'articulator'],
    ['I cast a net among acquaintances and bring in more people.', 'connector']),
  situation('s12', 'At an event where you help out, the main item of the programme falls through. What do you do?',
    ['I think about how to put the rest of the programme together so that it still makes sense.', 'synthesizer'],
    ['I come up with a replacement on the spot from what we have to hand.', 'improviser'],
    ['I talk one of those present into taking the stage.', 'advocate'],
    ['I ask the host what they need and do it.', 'supporter']),
  situation('s13', 'You get the chance to lead a year-long project. What attracts you most about it?',
    ['The picture of what it may grow into in several years.', 'visionary'],
    ['That at the end there will be a clear, finished result.', 'driver'],
    ['That I will lead people and set the direction.', 'helmsman'],
    ['That I will spend a year of intensive cooperation with a few people.', 'confidant']),
  situation('s14', 'Together with others you are to choose the winner of a contest (for example the best project). What is closest to you?',
    ['I stick to the criteria and judge impartially.', 'evaluator'],
    ['I propose a judging procedure so that it is clear and quick.', 'organizer'],
    ['I enjoy that tension – I would most like to take part in it myself.', 'competitor'],
    ['I also think about how those who do not win will take the result.', 'empath']),
];

/* ------------------------------------------------------------------ */
/* 4. Natural-energy questions (2 + 2 talents from two domains)        */
/* ------------------------------------------------------------------ */

export const ENERGY: Question[] = [
  energy('e01', 'Which part of preparing something bigger (a trip, a project, a party) do you enjoy most?',
    ['Finding out and comparing information.', 'analyst'],
    ['Choosing between ways to approach the whole thing.', 'strategist'],
    ['Knowing that others can rely on my part.', 'dependable'],
    ['Putting together the schedule and the lists.', 'organizer']),
  energy('e02', 'What do you lose track of time doing most easily?',
    ['Inventing something new.', 'innovator'],
    ['Thinking about how things relate to each other.', 'synthesizer'],
    ['Bringing order and a system to things.', 'organizer'],
    ['Getting something going from zero.', 'starter']),
  energy('e03', 'Which day would charge you up the most?',
    ['A day when I dream and plan what could be.', 'visionary'],
    ['A day when I learn something completely new.', 'explorer'],
    ['A day when I refine something to perfection.', 'precisionist'],
    ['A day full of unexpected situations that I handle.', 'improviser']),
  energy('e04', 'What gives you the greatest satisfaction when solving problems?',
    ['When I find a clever route that others did not see.', 'strategist'],
    ['When I come up with an idea nobody had before.', 'innovator'],
    ['When I reach a deal that everyone is happy with.', 'negotiator'],
    ['When I make a tough call and it turns out right.', 'decider']),
  energy('e05', 'What can "kick-start" you the most?',
    ['When it turns out that my sober estimate was correct.', 'evaluator'],
    ['When I picture the big thing this could one day become.', 'visionary'],
    ['When I am trusted with leading something.', 'helmsman'],
    ['When I have a chance to win.', 'competitor']),
  energy('e06', 'Which conversation fulfils you most?',
    ['A conversation about ideas in which things fall into place.', 'synthesizer'],
    ['A conversation in which I help someone make a sober decision.', 'evaluator'],
    ['A conversation in which someone opens up to me and feels understood.', 'empath'],
    ['A conversation after which the other person knows how to move forward.', 'guide']),
  energy('e07', 'What would your ideal free evening look like?',
    ['A documentary, a book or a course about something I do not know yet.', 'explorer'],
    ['A puzzle, a logic game or a problem I will get to the bottom of.', 'analyst'],
    ['A shared activity with my crowd – a game, a sport, cooking.', 'teamplayer'],
    ['A long talk with one close person.', 'confidant']),
  energy('e08', 'What gives you the greatest joy in relation to people?',
    ['When I explain something to someone and they say: "Aha, now I get it."', 'articulator'],
    ['When I manage to agree on terms that suit both sides.', 'negotiator'],
    ['When I introduce two people and they hit it off.', 'connector'],
    ['When people talk to each other again after a quarrel, thanks to me.', 'peacemaker']),
  energy('e09', 'In a hard moment for the group, what do you have the most energy for?',
    ['Saying the clear word on what will be done.', 'decider'],
    ['Lifting people’s mood and belief.', 'energizer'],
    ['Quieting disputes and keeping people together.', 'peacemaker'],
    ['Quietly doing what is needed right then.', 'supporter']),
  energy('e10', 'What do you enjoy most about working with people?',
    ['Seeing how my words give them appetite.', 'energizer'],
    ['Winning them over to an idea I believe in.', 'advocate'],
    ['Watching them gradually improve.', 'guide'],
    ['Meeting ever new ones.', 'connector']),
  energy('e11', 'After which kind of day do you fall asleep most content?',
    ['When a chunk of finished work is behind me.', 'driver'],
    ['When I have kept all my promises and commitments.', 'dependable'],
    ['When I know that someone had an easier day thanks to me.', 'supporter'],
    ['When we, as a crowd, achieved something together.', 'teamplayer']),
  energy('e12', 'What do you quietly value most in yourself?',
    ['That I hold out where others give up.', 'persister'],
    ['That my work can withstand a strict inspection.', 'precisionist'],
    ['That people entrust me with things they would not say elsewhere.', 'confidant'],
    ['That I sense what people need.', 'empath']),
  energy('e13', 'When do you feel most in your element?',
    ['When something is just beginning and everything is open.', 'starter'],
    ['When things get tough and you have to grit your teeth.', 'persister'],
    ['When I am winning someone over to my view.', 'advocate'],
    ['When I hold the reins and people count on me.', 'helmsman']),
  energy('e14', 'Which moment gives you the most energy?',
    ['When I handle a situation that could not be prepared for.', 'improviser'],
    ['When I tick off the last item on the list.', 'driver'],
    ['When I win at something.', 'competitor'],
    ['When I find exactly the right words.', 'articulator']),
];

/* ------------------------------------------------------------------ */
/* 5. Spare pairs (not part of the test)                               */
/* ------------------------------------------------------------------ */

const r = (id: string, prompt: string, a: Opt, b: Opt) => pair(id, prompt, a, b, 'reserve');

export const RESERVE_PAIRS: Question[] = [
  r('r01', 'When my opinion differs from the others’…',
    ['…I first check the facts to see whether I am mistaken.', 'analyst'],
    ['…I set about persuading.', 'advocate']),
  r('r02', 'In a new team I contribute most when…',
    ['…I can think about the approach.', 'strategist'],
    ['…I can take the front seat and hand out the tasks.', 'helmsman']),
  r('r03', 'I join a new course or club mainly because…',
    ['…the field attracts me and I want to understand it.', 'explorer'],
    ['…I want to be among the best in it.', 'competitor']),
  r('r04', 'When a problem needs solving…',
    ['…I come up with several unconventional ideas.', 'innovator'],
    ['…I quickly pick one solution and stand behind it.', 'decider']),
  r('r05', 'After a long and tiring meeting I tend to…',
    ['…sum up what follows from it all.', 'synthesizer'],
    ['…lighten the atmosphere and give people appetite to continue.', 'energizer']),
  r('r06', 'When planning something shared (housing, a trip, a project)…',
    ['…I mostly talk about how it could look one day.', 'visionary'],
    ['…I look for how to reconcile what each of us wants.', 'negotiator']),
  r('r07', 'When someone shows me their text or proposal…',
    ['…I judge whether the content holds up.', 'evaluator'],
    ['…I advise how to say it more clearly and engagingly.', 'articulator']),
  r('r08', 'When I work with someone slower…',
    ['…I pull the tempo so that we make it in time.', 'driver'],
    ['…I slow down and help them improve.', 'guide']),
  r('r09', 'When confusion and nervousness break out in a group…',
    ['…I bring order to who is supposed to do what.', 'organizer'],
    ['…I calm people so that they stop blaming each other.', 'peacemaker']),
  r('r10', 'When someone needs to sort out something I have no experience with…',
    ['…I promise to look into it, and I see it through.', 'dependable'],
    ['…I put them in touch with someone who knows it.', 'connector']),
  r('r11', 'When someone shows me their work just before handing it in…',
    ['…I point out the mistakes I see in it.', 'precisionist'],
    ['…I ask what else I can help with.', 'supporter']),
  r('r12', 'With a new acquaintance…',
    ['…I immediately think of what we could do together.', 'starter'],
    ['…I would rather take time before I really get to know them.', 'confidant']),
  r('r13', 'When someone in a group wants to quit in the middle of a demanding task…',
    ['…I set an example and keep going.', 'persister'],
    ['…I wonder what is going on inside them.', 'empath']),
  r('r14', 'When a shared plan changes at the last moment…',
    ['…I immediately come up with a replacement solution.', 'improviser'],
    ['…I first find out what the others think.', 'teamplayer']),
];

/** The whole question bank. */
export const QUESTION_BANK: Question[] = [...WITHIN_PAIRS, ...CROSS_PAIRS, ...SITUATIONS, ...ENERGY, ...RESERVE_PAIRS];

/**
 * Order of questions in the test. It is fixed (not random) and alternates the types
 * and domains so that the test does not feel monotonous. The order has no effect on
 * the result – the score is a sum.
 */
function buildTestOrder(): Question[] {
  // interleave the within-domain pairs by domain: T, E, I, R, T, E, …
  const within: Question[] = [];
  for (let i = 0; i < 7; i++) for (let d = 0; d < 4; d++) within.push(WITHIN_PAIRS[d * 7 + i]);

  const order: Question[] = [];
  for (let k = 0; k < 14; k++) {
    order.push(within[2 * k], SITUATIONS[k], CROSS_PAIRS[k], within[2 * k + 1], ENERGY[k]);
  }
  return order;
}

export const TEST_QUESTIONS: Question[] = buildTestOrder();
export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(QUESTION_BANK.map((q) => [q.id, q]));
