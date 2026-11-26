import type { Activity, ActivityCategory } from './types';

/**
 * Activity database. Every activity has talents assigned to it that apply there:
 * 3 = key, 2 = strong, 1 = supporting. The fit score is computed from these weights
 * (src/lib/matching.ts).
 */

export const ACTIVITY_CATEGORIES: ActivityCategory[] = [
  { id: 'analytical', name: 'Analytical and strategic activities' },
  { id: 'creative', name: 'Creative activities' },
  { id: 'organizational', name: 'Organizational and delivery activities' },
  { id: 'communication', name: 'Communication and influence activities' },
  { id: 'relational', name: 'Relational and helping activities' },
];

export const ACTIVITIES: Activity[] = [
  /* ---------------- Analytical and strategic ---------------- */
  {
    id: 'data-analysis',
    name: 'Analyzing data',
    category: 'analytical',
    talents: { analyst: 3, evaluator: 2, precisionist: 2, synthesizer: 1, explorer: 1 },
    roles: ['Data analyst', 'Controlling and reporting', 'Market research', 'Analyst in sport, healthcare or public administration'],
    start: [
      'Take your own data (spending, time, workouts) and find three insights in it.',
      'Learn spreadsheet basics – pivot tables and charts go a long way.',
      'Try freely available data, for example from a statistical office, and answer one question of your own.',
    ],
  },
  {
    id: 'complex-problems',
    name: 'Solving complex problems',
    category: 'analytical',
    talents: { analyst: 3, synthesizer: 2, strategist: 2, persister: 2, innovator: 1 },
    roles: ['Consultant', 'Engineer and technologist', 'Software developer', 'Process specialist'],
    start: [
      'Pick a problem in your surroundings that nobody has solved for a long time and sketch out its causes.',
      'Practise on case studies, logic puzzles or competitions.',
      'Write down how you proceeded with each solution – you are building your own method.',
    ],
  },
  {
    id: 'strategy',
    name: 'Building strategies',
    category: 'analytical',
    talents: { strategist: 3, visionary: 2, synthesizer: 2, evaluator: 1, decider: 1 },
    roles: ['Strategic planning', 'Business development', 'Product manager', 'Leading an organization or a non-profit'],
    start: [
      'Write a one-page strategy for something of your own – a club, a project, a personal goal.',
      'For companies you know, try to name what they build on and what they gave up.',
      'Offer to prepare options for the next decision in your team.',
    ],
  },
  {
    id: 'research',
    name: 'Research and gathering information',
    category: 'analytical',
    talents: { explorer: 3, analyst: 2, persister: 1, precisionist: 1, synthesizer: 1 },
    roles: ['Researcher', 'Journalist and fact-finder', 'Market analyst', 'User researcher'],
    start: [
      'Choose a question that interests you and write an overview of it from five quality sources.',
      'Learn to verify sources and to tell fact from opinion.',
      'Hold three short interviews with people who know the topic and sum up what you learned.',
    ],
  },
  {
    id: 'future-planning',
    name: 'Planning for the future',
    category: 'analytical',
    talents: { visionary: 3, strategist: 2, organizer: 1, evaluator: 1 },
    roles: ['Organizational development', 'Urban and regional planning', 'Financial planning', 'Career counselling'],
    start: [
      'Describe what your field should look like in five years and what has to happen this year.',
      'Follow two or three sources on trends in your field.',
      'Try scenarios: the best, the worst and the most likely development of one thing.',
    ],
  },
  {
    id: 'process-optimization',
    name: 'Optimizing processes',
    category: 'analytical',
    talents: { organizer: 3, analyst: 2, precisionist: 2, innovator: 1, driver: 1 },
    roles: ['Process manager', 'Logistics and manufacturing', 'Operations', 'Automation and digitalization'],
    start: [
      'Map one repeated procedure step by step and find where time is lost.',
      'Measure the state before and after a change, so you know whether it helped.',
      'Get acquainted with the basics of lean methods or of automating routine tasks.',
    ],
  },

  /* ---------------- Creative ---------------- */
  {
    id: 'ideas',
    name: 'Generating new ideas',
    category: 'creative',
    talents: { innovator: 3, synthesizer: 1, explorer: 1, energizer: 1, visionary: 1 },
    roles: ['Advertising creative', 'Product design', 'New service development', 'Programme dramaturgy and creation'],
    start: [
      'Keep a notebook of ideas and develop one of them every week.',
      'Try techniques such as brainstorming with constraints or "how would someone else do it?"',
      'Offer to join a team that is inventing something new – an event, a product, a campaign.',
    ],
  },
  {
    id: 'project-design',
    name: 'Designing projects',
    category: 'creative',
    talents: { strategist: 2, innovator: 2, organizer: 2, visionary: 2, starter: 1 },
    roles: ['Project designer', 'Grant writing', 'Product and service development', 'Founder of an initiative'],
    start: [
      'Write a one-page project proposal: goal, for whom, steps, what you need.',
      'Look at calls for small grants or student projects and submit one proposal.',
      'Give the proposal to someone critical to read before launching.',
    ],
  },
  {
    id: 'graphic-design',
    name: 'Graphic design',
    category: 'creative',
    talents: { innovator: 3, precisionist: 3, empath: 1, articulator: 1 },
    roles: ['Graphic designer', 'Web and app design', 'Illustration', 'Visual brand communication'],
    start: [
      'Learn the basics of typography, colour and composition.',
      'Design a poster or a visual for a real event in your surroundings.',
      'Build a portfolio – even three good pieces are a beginning.',
    ],
  },
  {
    id: 'content',
    name: 'Creating content',
    category: 'creative',
    talents: { articulator: 3, innovator: 2, explorer: 1, persister: 1, empath: 1 },
    roles: ['Copywriter', 'Editor', 'Video or podcast creator', 'Social media management'],
    start: [
      'Choose a topic and a format and publish regularly for at least two months.',
      'Watch what people respond to and adjust accordingly.',
      'Offer to create content for an organization or a club you know.',
    ],
  },
  {
    id: 'innovation',
    name: 'Innovation',
    category: 'creative',
    talents: { innovator: 3, starter: 2, visionary: 2, advocate: 1, persister: 1 },
    roles: ['Innovation manager', 'Startup', 'Research and development', 'Service improvement'],
    start: [
      'Find a thing that complicates life for the people around you and design a better version of it.',
      'Build the simplest prototype and show it to five people.',
      'Join an innovation contest or a hackathon.',
    ],
  },
  {
    id: 'experimenting',
    name: 'Experimenting',
    category: 'creative',
    talents: { explorer: 2, innovator: 2, starter: 2, analyst: 2, improviser: 1 },
    roles: ['Laboratory and development work', 'Product testing', 'Marketing tests', 'Gastronomy and craft'],
    start: [
      'Formulate an assumption and design a small experiment that confirms or refutes it.',
      'Change only one thing at a time so that you know what worked.',
      'Record experiments, the failed ones too – they are just as valuable.',
    ],
  },

  /* ---------------- Organizational and delivery ---------------- */
  {
    id: 'project-management',
    name: 'Managing projects',
    category: 'organizational',
    talents: { organizer: 3, driver: 2, dependable: 2, helmsman: 1, strategist: 1 },
    roles: ['Project manager', 'Coordinator', 'Site manager', 'Production'],
    start: [
      'Take charge of a small project with a clear deadline and people.',
      'Learn the basics: goal, scope, schedule, risks, responsibilities.',
      'Try a simple task-tracking tool and use it consistently.',
    ],
  },
  {
    id: 'events',
    name: 'Organizing events',
    category: 'organizational',
    talents: { organizer: 3, improviser: 2, connector: 2, precisionist: 1, supporter: 1 },
    roles: ['Event manager', 'Cultural event production', 'Conference organizer', 'Tourism'],
    start: [
      'Organize a small event – a meet-up, a tournament, a trip – from the invitation to the clean-up.',
      'Join a bigger event as a volunteer and watch the backstage.',
      'After the event, write down what worked and what to do differently next time.',
    ],
  },
  {
    id: 'team-coordination',
    name: 'Coordinating a team',
    category: 'organizational',
    talents: { teamplayer: 3, organizer: 2, helmsman: 1, peacemaker: 1, dependable: 1 },
    roles: ['Team coordinator', 'Change lead', 'Scrum master', 'Volunteer coordinator'],
    start: [
      'Offer to keep an overview of who is working on what.',
      'Introduce a short regular meeting with three questions: what is done, what is next, what is blocking.',
      'Ask people what is missing in your cooperation and change one thing.',
    ],
  },
  {
    id: 'task-planning',
    name: 'Planning tasks',
    category: 'organizational',
    talents: { organizer: 3, driver: 2, strategist: 1, precisionist: 1 },
    roles: ['Production or shift planner', 'Assistant and office manager', 'Dispatcher', 'Project support'],
    start: [
      'Plan your week in advance and compare the plan with reality on Friday.',
      'Learn to estimate time – write down the estimate and the reality for every task.',
      'Help plan for someone who gets lost among their tasks.',
    ],
  },
  {
    id: 'quality-control',
    name: 'Quality control',
    category: 'organizational',
    talents: { precisionist: 3, evaluator: 2, dependable: 2, analyst: 1 },
    roles: ['Quality inspector', 'Software tester', 'Proofreader', 'Audit and compliance'],
    start: [
      'Build a checklist for a type of work you know well.',
      'Offer to do the final check of important outputs.',
      'Learn to name a mistake factually and to propose how to prevent it.',
    ],
  },
  {
    id: 'implementation',
    name: 'Implementing solutions',
    category: 'organizational',
    talents: { driver: 3, persister: 2, starter: 2, improviser: 1, dependable: 1 },
    roles: ['Implementation specialist', 'Technician and craftsperson', 'Developer', 'Rolling out changes in operations'],
    start: [
      'Pick one agreed-upon but unrealized idea and carry it through.',
      'Divide the work into stages with a visible result.',
      'Record obstacles and how you got around them – it will save you time next time.',
    ],
  },

  /* ---------------- Communication and influence ---------------- */
  {
    id: 'presenting',
    name: 'Presenting',
    category: 'communication',
    talents: { articulator: 3, advocate: 2, energizer: 1, decider: 1 },
    roles: ['Lecturer and speaker', 'Sales representative', 'Spokesperson', 'Guide and moderator'],
    start: [
      'Prepare a five-minute talk on a topic you like and record yourself.',
      'Look for chances to speak in front of a small group.',
      'After every talk, ask for one thing to improve.',
    ],
  },
  {
    id: 'negotiating',
    name: 'Negotiating',
    category: 'communication',
    talents: { negotiator: 3, advocate: 2, strategist: 1, empath: 1, evaluator: 1 },
    roles: ['Buyer', 'Salesperson', 'Lawyer and mediator', 'Diplomacy and trade unions'],
    start: [
      'Before every deal, write down your goal, your limit and what you can offer.',
      'Practise on small things – price, deadline, dividing the work.',
      'Read something about negotiating based on interests, not positions.',
    ],
  },
  {
    id: 'sales',
    name: 'Selling',
    category: 'communication',
    talents: { advocate: 3, connector: 2, competitor: 2, negotiator: 1, persister: 1 },
    roles: ['Sales representative', 'Account manager', 'Real-estate agent', 'Fundraiser'],
    start: [
      'Try selling something of your own – a product, a service, tickets to an event.',
      'Learn to ask about needs first and to offer only afterwards.',
      'Expect rejection – track the ratio of approaches to successes.',
    ],
  },
  {
    id: 'leading',
    name: 'Leading people',
    category: 'communication',
    talents: { helmsman: 3, decider: 2, guide: 2, energizer: 1, dependable: 1 },
    roles: ['Team leader', 'Manager', 'Coach and captain', 'Leader of a youth group or a club'],
    start: [
      'Take charge of a small group on a specific task.',
      'Learn to give clear assignments and regular feedback.',
      'Ask the people you lead what helps them about you and what does not.',
    ],
  },
  {
    id: 'motivating',
    name: 'Motivating a team',
    category: 'communication',
    talents: { energizer: 3, empath: 1, articulator: 1, guide: 1, competitor: 1 },
    roles: ['Coach', 'Team lead', 'Animator and trainer', 'HR specialist for engagement'],
    start: [
      'Notice what drives each person – it is something different for everyone.',
      'Make it a habit to recognize specific achievements, even small ones.',
      'On the next demanding task, take the opening and say why it is worth it.',
    ],
  },
  {
    id: 'networking',
    name: 'Networking',
    category: 'communication',
    talents: { connector: 3, articulator: 1, starter: 1, confidant: 1 },
    roles: ['Business development', 'Public relations', 'Recruiter', 'Community manager'],
    start: [
      'Go to a professional event with the aim of meeting three new people.',
      'After a meeting, get in touch within two days with something useful.',
      'Once a month, introduce two people who can help each other.',
    ],
  },

  /* ---------------- Relational and helping ---------------- */
  {
    id: 'mentoring',
    name: 'Mentoring',
    category: 'relational',
    talents: { guide: 3, confidant: 2, empath: 1, evaluator: 1 },
    roles: ['Mentor of newcomers', 'Trainer', 'Internship supervisor', 'Mentor in a volunteer programme'],
    start: [
      'Offer yourself to someone a step behind you – a newcomer, a younger student.',
      'Agree on a goal and regular meetings.',
      'Ask more than you advise.',
    ],
  },
  {
    id: 'teaching',
    name: 'Teaching',
    category: 'relational',
    talents: { articulator: 3, guide: 2, explorer: 1, energizer: 1 },
    roles: ['Teacher', 'Course instructor', 'Creator of learning materials', 'Tutoring'],
    start: [
      'Prepare a short workshop or a how-to on something you know well.',
      'Try tutoring or running a club.',
      'Watch what helps people understand – and what merely overloads them.',
    ],
  },
  {
    id: 'coaching',
    name: 'Coaching',
    category: 'relational',
    talents: { empath: 3, guide: 2, confidant: 2, energizer: 1 },
    roles: ['Coach', 'Career counsellor', 'HR specialist for development', 'Counselling and helping professions'],
    start: [
      'Practise active listening – repeat in your own words what you heard.',
      'Learn to ask open questions instead of giving advice.',
      'Look at an introductory course in coaching or counselling skills.',
    ],
  },
  {
    id: 'teamwork',
    name: 'Teamwork',
    category: 'relational',
    talents: { teamplayer: 3, supporter: 2, peacemaker: 1, dependable: 1 },
    roles: ['Member of a project team', 'Healthcare and rescue teams', 'Hospitality and services', 'Sports squads'],
    start: [
      'Join a shared project where the result depends on several people.',
      'Ask colleagues what they need from you to make their work easier.',
      'Offer your team what comes naturally to you and say openly what does not.',
    ],
  },
  {
    id: 'colleague-support',
    name: 'Helping colleagues',
    category: 'relational',
    talents: { supporter: 3, empath: 2, teamplayer: 1, dependable: 1 },
    roles: ['Assistant', 'Technical and customer care', 'Human resources', 'Social and health care'],
    start: [
      'Notice who is overloaded and offer concrete help.',
      'Write down answers to the most common questions people come to you with.',
      'Guard your own capacity – help should be sustainable.',
    ],
  },
  {
    id: 'community',
    name: 'Building a community',
    category: 'relational',
    talents: { connector: 2, teamplayer: 2, energizer: 2, starter: 1, supporter: 1, organizer: 1 },
    roles: ['Community manager', 'Volunteer coordinator', 'Youth work', 'Civic and neighbourhood initiatives'],
    start: [
      'Call a first informal meeting of people who share one topic.',
      'Create a place where they can speak up – a group, a notice board, a regular date.',
      'Involve others in organizing so that the community does not stand on you alone.',
    ],
  },
];

export const ACTIVITY_BY_ID: Record<string, Activity> = Object.fromEntries(ACTIVITIES.map((a) => [a.id, a]));
