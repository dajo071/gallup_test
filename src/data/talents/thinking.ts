import type { Talent } from '../types';

export const THINKING: Talent[] = [
  {
    id: 'analyst',
    name: 'Analyst',
    domain: 'thinking',
    tagline: 'You need to understand why things work the way they do.',
    essence: 'break things into parts and look for the real causes',
    contribution: 'the ability to break a problem into parts and find its cause',
    description:
      'A surface-level answer is never enough for you. When something does not add up, you naturally start taking it apart: what it is made of, what connects to what, and where the real cause lies. You trust what can be verified, and you need to be able to justify your decisions.',
    daily: [
      'Before a big purchase you compare specifications and reviews until you are sure.',
      'When you hear a surprising claim, you ask what it is based on.',
      'You notice when the numbers or facts in a story do not match.',
      'After a mistake you care less about who is to blame than about how exactly it happened.',
    ],
    work: [
      'Before proposing a solution, you work out what the problem actually is.',
      'Colleagues come to you when something needs to be traced to its root.',
      'Your conclusions rest on data and can be checked after the fact.',
    ],
    activities: ['Data analysis', 'Finding root causes of problems', 'Research and verification', 'Process optimization', 'Evaluating results'],
    advantages: [
      'When a mistake keeps recurring and nobody knows why.',
      'When a decision with major consequences has to be made.',
      'When a team is deciding on gut feeling and lacks facts.',
    ],
    risks: [
      'You analyze for so long that decisions are needlessly postponed.',
      'Your constant "but why?" can come across as doubting other people’s ideas.',
      'You can turn a simple matter into a complicated problem.',
    ],
    develop: [
      'Decide in advance how much time and information a question deserves.',
      'End every analysis with one sentence: "So I recommend…"',
      'Practice deciding with incomplete information – start with small things.',
    ],
    examples: [
      'Offer to write up what worked, what did not and why after a project ends.',
      'When a team argues over opinions, suggest which data would settle the dispute, and get it.',
      'Keep a simple overview of your own spending or time and draw one change from it every month.',
    ],
  },
  {
    id: 'strategist',
    name: 'Strategist',
    domain: 'thinking',
    tagline: 'You see several paths to a goal and can pick the one that makes the most sense.',
    essence: 'see several paths to a goal and pick the most workable one',
    contribution: 'the ability to weigh options and choose the best route',
    description:
      'Before you move, you think a few steps ahead. You naturally ask "what if?" – what if conditions change, what if the first plan fails. That is why you quickly tell what is essential from what merely distracts.',
    daily: [
      'When planning a trip, you have a backup route in mind as well.',
      'You enjoy chess, strategy games or any game where it pays to think ahead.',
      'Before an important decision you picture where each option would lead.',
      'You quickly sense what a whole matter stands or falls on.',
    ],
    work: [
      'With a new assignment you first ask what the goal is, and only then what needs to be done.',
      'You can say what not to work on, so that energy is left for what matters.',
      'You treat an obstacle as a reason to change the route, not the goal.',
    ],
    activities: ['Building strategies', 'Setting priorities', 'Scenario planning', 'Choosing between options', 'Preparing for negotiations'],
    advantages: [
      'When there are too many tasks and you must pick the ones that matter.',
      'When a plan collapses and another route has to be found fast.',
      'When a team works hard but it is unclear where it is heading.',
    ],
    risks: [
      'Your reasoning is three steps ahead and others cannot follow how you reached a conclusion.',
      'Thinking about options can replace actually starting.',
      'You may underestimate the details on which a plan fails in practice.',
    ],
    develop: [
      'Say your reasoning aloud or draw it – people need to see the path, not just the conclusion.',
      'Add the first concrete step for tomorrow to every strategy.',
      'Team up with someone who is strong in details and delivery.',
    ],
    examples: [
      'Before a bigger decision, write down three options and, for each, what would have to be true for it to work.',
      'Suggest a short "what will we stop doing" meeting to your team.',
      'For a personal goal, prepare plan B before you need it.',
    ],
  },
  {
    id: 'explorer',
    name: 'Explorer',
    domain: 'thinking',
    tagline: 'Learning and discovering new things energizes you all by itself.',
    essence: 'keep learning and dive into new topics',
    contribution: 'the appetite to master new topics quickly',
    description:
      'You enjoy the process of getting to know something – that moment when you do not understand yet and things gradually start to click. New topics attract you even when you have no immediate use for them. You enter unfamiliar territory with curiosity, not fear.',
    daily: [
      'One web search easily turns into an hour of reading about something completely different.',
      'You have several books, courses or podcasts in progress at once.',
      'In conversation you ask people about their work or hobbies because you are genuinely interested.',
      'On holiday you want to know how a place works, not just what it looks like.',
    ],
    work: [
      'You get up to speed in a new tool or field faster than others.',
      'You volunteer for tasks where you will learn something.',
      'You bring the team knowledge from areas that seem unrelated to the job.',
    ],
    activities: ['Research and literature review', 'Getting up to speed in new fields', 'Testing new tools', 'Study and self-education', 'Collecting insights and trends'],
    advantages: [
      'When a field is changing and you need to reorient quickly.',
      'When a team needs someone to study an unfamiliar topic.',
      'When routine solutions stop being enough.',
    ],
    risks: [
      'You begin many things and stay with none of them long enough.',
      'Collecting knowledge becomes the goal and nothing comes of it.',
      'Routine work bores you quickly and you start putting it off.',
    ],
    develop: [
      'With every new topic, say what exactly you want to use it for.',
      'Pick one area where you will go deep for at least a year.',
      'Within a week, explain or try out what you have learned.',
    ],
    examples: [
      'Offer to research a new topic for your team and summarize it on one page.',
      'Set up a weekly "learning hour" with a clear question you are trying to answer.',
      'Record what you have learned so that you can see progress even where there are no grades.',
    ],
  },
  {
    id: 'innovator',
    name: 'Innovator',
    domain: 'thinking',
    tagline: 'Where others see an established procedure, you see how it could be done differently.',
    essence: 'come up with ideas for doing things differently',
    contribution: 'the ability to come up with an unexpected, original solution',
    description:
      'Ideas come to you easily and often. Established procedures provoke you to ask whether things could be simpler, more beautiful or done completely differently. You love beginnings – the blank page on which anything can still appear.',
    daily: [
      'You remodel and tweak things at home to suit yourself.',
      'You treat a recipe or manual as inspiration rather than a rule.',
      'Ideas arrive in the shower, on a walk, even in the middle of a conversation.',
      'You get bored quickly of doing something the same way every time.',
    ],
    work: [
      'In meetings you bring proposals nobody else thought of.',
      'When someone says "we have always done it this way," your ears prick up.',
      'You have the most energy in the phase when a project is still being invented.',
    ],
    activities: ['Generating ideas', 'Designing new solutions', 'Experiments and prototypes', 'Creative work', 'Improving established procedures'],
    advantages: [
      'When a team is stuck and existing solutions do not work.',
      'When you need to come up with something that sets you apart.',
      'When there is room to try things and mistakes are cheap.',
    ],
    risks: [
      'A new idea lures you away before you finish the previous one.',
      'You change even things that work well.',
      'You may take criticism of an idea personally.',
    ],
    develop: [
      'Keep ideas in one place and move one of them forward every week.',
      'For each idea, immediately think of the smallest possible experiment that would test it.',
      'Look for collaborators who enjoy finishing things.',
    ],
    examples: [
      'Propose a small pilot: "Let’s try it differently for two weeks and compare the result."',
      'During a routine task, ask which step could be dropped entirely.',
      'Take someone else’s problem and bring them three different directions for a solution, not just one.',
    ],
  },
  {
    id: 'synthesizer',
    name: 'Synthesizer',
    domain: 'thinking',
    tagline: 'You see patterns in the particulars and assemble fragments into a whole.',
    essence: 'connect seemingly unrelated things into an understandable whole',
    contribution: 'the ability to see connections and the big picture',
    description:
      'Your mind naturally looks for what things have in common. Where others see ten separate facts, you see one principle that explains them. You enjoy thinking in concepts, models and metaphors, and you need time to think on your own.',
    daily: [
      'You often say "that reminds me of…" and link two distant fields.',
      'In a film or a book, you care about the idea behind the story.',
      'To explain something, you reach for a comparison or a sketch.',
      'A long walk with your own thoughts is rest for you, not boredom.',
    ],
    work: [
      'From a long discussion you can pull out what it is really about.',
      'You notice that two teams are solving the same problem under different names.',
      'You can condense a complex topic into a simple diagram.',
    ],
    activities: ['Building concepts and models', 'Summarizing complex topics', 'Designing systems', 'Connecting knowledge across fields', 'Writing essays and reflective texts'],
    advantages: [
      'When there is too much information and nobody sees the whole.',
      'When a complicated matter has to be explained to people outside the field.',
      'When the effect is visible but the cause lies in another part of the system.',
    ],
    risks: [
      'You stay at the abstract level and others do not know what to do with it in practice.',
      'You see connections even where there is only coincidence.',
      'Thinking absorbs you so much that you drift away from everyday duties.',
    ],
    develop: [
      'Add a concrete real-world example to every idea.',
      'Check your "patterns" against facts or with someone who knows the details.',
      'Set aside fixed time for thinking so that it does not crowd out everything else.',
    ],
    examples: [
      'After a long meeting, send everyone three sentences: what we found, what follows from it, what next.',
      'Draw a map of how the parts of a project relate to each other and show it to the team.',
      'Keep notes in which you link ideas from different books and fields.',
    ],
  },
  {
    id: 'visionary',
    name: 'Visionary',
    domain: 'thinking',
    tagline: 'You also live in what does not exist yet – and can picture it vividly.',
    essence: 'think about what could be a few years from now',
    contribution: 'the ability to imagine the future and give things direction',
    description:
      'For you the present is a starting point, not a boundary. You naturally imagine how things could look in a year, in five or in ten, and this picture pulls you forward. You notice the first signs of change before they become obvious.',
    daily: [
      'You would rather talk about plans and possibilities than about what has been.',
      'You have a clear picture of where you want to be in a few years.',
      'You follow where technology, society or your field is heading.',
      'When something is going badly, it helps you to think about what it all leads to.',
    ],
    work: [
      'You ask whether today’s decision will still make sense in three years.',
      'You can describe to people what the finished result will look like.',
      'You point out a trend that others are not yet taking seriously.',
    ],
    activities: ['Creating a vision and long-term goals', 'Tracking trends', 'Development planning', 'Designing new directions', 'Inspiring a team with a goal'],
    advantages: [
      'When an organization or a person stands at a crossroads.',
      'When daily work is losing its meaning and someone must remind everyone where it leads.',
      'When a change is coming that can be prepared for in advance.',
    ],
    risks: [
      'You neglect present duties in favour of future dreams.',
      'Your visions may sound unrealistic to others if the path to them is missing.',
      'You are impatient when reality moves more slowly than your picture of it.',
    ],
    develop: [
      'Split the vision into stages and name what should happen within three months.',
      'Describe the future concretely – what people will see, do, and what will change.',
      'Regularly compare which of your predictions came true and which did not.',
    ],
    examples: [
      'Write on one page what your ordinary day should look like in three years, and derive a first step from it.',
      'At the start of a project, describe to the team "the day after we succeed."',
      'Once a quarter, note three changes in your field and what they mean for you.',
    ],
  },
  {
    id: 'evaluator',
    name: 'Evaluator',
    domain: 'thinking',
    tagline: 'You keep a cool head and judge things by facts, not by mood.',
    essence: 'weigh the facts soberly and do not get swept away by impressions',
    contribution: 'sober, impartial judgement and a sense for risk',
    description:
      'When others are enthusiastic or panicking, you keep your distance. You naturally separate facts from impressions and wishes, weigh pros and cons, and do not rush to judgement. People rely on your judgement because they know it is not coloured by sympathies.',
    daily: [
      'In a dispute you hear out both sides before forming an opinion.',
      'You take advertising promises and "guaranteed" news with a grain of salt.',
      'You sleep on an important decision.',
      'Friends ask for your opinion when they want to hear the truth, not comfort.',
    ],
    work: [
      'You find the weak spot in a proposal before it does damage.',
      'You assess work by criteria, not by who submitted it.',
      'In tense situations you bring the discussion back to what we actually know.',
    ],
    activities: ['Assessing proposals and risks', 'Evaluation and feedback', 'Review and audit', 'Choosing among several offers', 'Deciding disputed cases'],
    advantages: [
      'When a team is too enthusiastic and does not see the risks.',
      'When a fair decision has to be made between people or proposals.',
      'When emotions overshadow the facts.',
    ],
    risks: [
      'Your reserve may come across as cold or uninterested.',
      'By looking for weaknesses you can cool a good idea too early.',
      'Caution can hold you back at an opportunity that calls for courage.',
    ],
    develop: [
      'When giving an assessment, say what is good about the thing first, and the risks after.',
      'Alongside the facts, also ask how people feel about the decision.',
      'Tell apart when it is time to judge and when to let an idea grow first.',
    ],
    examples: [
      'Offer to be the "opponent" of an important proposal – find three risks and a countermeasure for each.',
      'When choosing between options, set the criteria before you see the offers.',
      'When an acquaintance is deciding emotionally, help them write down what is fact and what is assumption.',
    ],
  },
];
