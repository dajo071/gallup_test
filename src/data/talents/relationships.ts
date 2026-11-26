import type { Talent } from '../types';

export const RELATIONSHIPS: Talent[] = [
  {
    id: 'empath',
    name: 'Empath',
    domain: 'relationships',
    tagline: 'You sense what people are going through, even when they do not say it aloud.',
    essence: 'sense what people are going through, even without words',
    contribution: 'a feel for what people experience and need',
    description:
      'You read other people’s moods and feelings as naturally as others read text. You notice a change of tone, a hesitation, a smile that does not fit. People feel understood around you because you can name what they had not yet managed to put into words.',
    daily: [
      'On entering a room you sense what mood is in it.',
      'You notice that something is bothering someone, although they say they are fine.',
      'A powerful film or story affects you more than it does others.',
      'You know when to ask and when to just quietly be nearby.',
    ],
    work: [
      'You gauge how a message will be received by the person it is meant for.',
      'You pick up tension in a team before it grows into a conflict.',
      'You understand what a customer needs, even when they put it differently.',
    ],
    activities: ['Work with people and clients', 'Counselling and care', 'Finding out user needs', 'Conducting sensitive conversations', 'Helping professions'],
    advantages: [
      'When bad news has to be delivered with care.',
      'When someone needs to be listened to, not lectured.',
      'When you need to understand what people really want.',
    ],
    risks: [
      'You carry other people’s emotions as your own and they drain you.',
      'Out of compassion you avoid an unpleasant but necessary truth.',
      'You decide by feelings where facts would also be needed.',
    ],
    develop: [
      'Learn to tell what is your feeling and what you have taken over from others.',
      'Check your impressions with a question – "it seems to me that…, is that so?"',
      'Give yourself regular time alone to "air out."',
    ],
    examples: [
      'Before an important announcement, advise your team how people will probably take it and what they will need to hear.',
      'When someone is unusually quiet in a meeting, quietly reach out to them afterwards.',
      'Get involved where understanding people is needed – user interviews, volunteering, welcoming newcomers.',
    ],
  },
  {
    id: 'teamplayer',
    name: 'Team Player',
    domain: 'relationships',
    tagline: 'You work best together. "We" is stronger than "I" for you.',
    essence: 'prefer to achieve things together with others',
    contribution: 'the wish to cooperate and pull on the same rope',
    description:
      'A shared achievement pleases you more than a solo success. You naturally ask who else should be part of it, you share information and credit, and you make sure nobody is left on the sidelines. In a good team you perform better than alone.',
    daily: [
      'You would rather invite one person too many than leave someone out.',
      'Sports and games entertain you most in a squad.',
      'You share good tips and contacts without hesitation.',
      'Your group’s success pleases you as much as your own.',
    ],
    work: [
      'You say "we managed it," not "I managed it."',
      'You notice who did not get a word in during a discussion and bring them in.',
      'You readily adjust your part of the work to the needs of the whole.',
    ],
    activities: ['Teamwork', 'Joint projects', 'Bringing new people in', 'Work in mixed teams', 'Community and volunteer activities'],
    advantages: [
      'When a task exceeds the strength of one person.',
      'When cliques form in a team and someone is left out.',
      'When people with different abilities have to be joined up.',
    ],
    risks: [
      'For the sake of group harmony you suppress your own opinion.',
      'You find it hard to work and decide alone.',
      'Responsibility easily dissolves into "we."',
    ],
    develop: [
      'In shared work, always name who is responsible for what.',
      'Practise voicing disagreement – it helps a good team.',
      'Set aside time for focused solo work as well.',
    ],
    examples: [
      'At the start of a shared task, propose a short round: who knows what and what would they like to do.',
      'Take a new team member under your wing and introduce them to the others.',
      'When someone achieves a success alone, remember those who helped them.',
    ],
  },
  {
    id: 'guide',
    name: 'Guide',
    domain: 'relationships',
    tagline: 'You see in people what they can become, and you enjoy helping them grow.',
    essence: 'help people grow and take pleasure in their progress',
    contribution: 'the ability to develop others and see their potential',
    description:
      'In every person you see a work in progress. You notice small advances that others overlook, and you can name them so that the person wants to carry on. Your greatest joy is when someone manages what they did not dare to try – and you stood beside them.',
    daily: [
      'You patiently explain the same thing a third time if you see effort.',
      'You remember what each person has improved at and tell them.',
      'People come to you for advice on how to learn something.',
      'You would rather show how it is done than do it for someone else.',
    ],
    work: [
      'You train newcomers and enjoy it.',
      'You entrust people with tasks that let them grow a little.',
      'You give feedback in a way that can be learned from.',
    ],
    activities: ['Mentoring', 'Teaching and lecturing', 'Coaching', 'Onboarding new people', 'Training and running clubs'],
    advantages: [
      'When someone is just starting out and needs patient direction.',
      'When a team has talent that is not yet developed.',
      'When a person has lost faith in their own abilities.',
    ],
    risks: [
      'You invest in people who do not care about growth.',
      'While developing others you neglect your own development.',
      'Out of a wish to protect, you put off critical feedback.',
    ],
    develop: [
      'Ask people where they want to grow – not where you see them.',
      'Learn to give demanding feedback clearly and respectfully.',
      'Have a mentor of your own and a development goal of your own.',
    ],
    examples: [
      'Offer yourself as a guide to a newcomer – at work, at school or in a club.',
      'Once a month, tell someone specifically how they have moved forward since last time.',
      'Prepare a short how-to or training on something you know well.',
    ],
  },
  {
    id: 'peacemaker',
    name: 'Peacemaker',
    domain: 'relationships',
    tagline: 'In tension you look for what unites people and help them find a common language.',
    essence: 'calm tension and look for what unites people',
    contribution: 'the ability to ease tension and find common ground',
    description:
      'A conflict is not a fight to be won for you but a knot to be untied. Even in a sharp exchange you hear where the sides agree, and you can name it. Your presence lowers the temperature in the room and helps people return to the matter at hand.',
    daily: [
      'In a family or friends’ quarrel you are the one who helps smooth it over.',
      'You can acknowledge that everyone is partly right.',
      'You avoid pointless disputes – you would rather put the energy elsewhere.',
      'A loud exchange of views is unpleasant for you and you try to quiet it down.',
    ],
    work: [
      'In a dispute between two colleagues you can talk to both.',
      'You steer the discussion from personal attacks back to the shared goal.',
      'You propose practical solutions that everyone can live with.',
    ],
    activities: ['Resolving conflicts', 'Mediation and facilitation', 'Leading sensitive discussions', 'Handling complaints', 'Building a calm team atmosphere'],
    advantages: [
      'When a dispute has escalated and the sides have stopped listening to each other.',
      'When people who did not click have to work together.',
      'When emotions stand in the way of an agreement that is within reach.',
    ],
    risks: [
      'You avoid a conflict that should be opened.',
      'For the sake of peace you give way even where you should not.',
      'You smooth over the tension, but the cause remains.',
    ],
    develop: [
      'Tell a dispute that does harm apart from a disagreement that moves the matter forward.',
      'Practise stating your own opinion even when it ruffles the surface.',
      'After things calm down, return to the cause and help resolve it.',
    ],
    examples: [
      'When a discussion heats up, sum up aloud: "We agree on this, we differ on that."',
      'Offer two people in a dispute to hear each of them separately.',
      'Propose ground rules for discussion to your team before they are needed.',
    ],
  },
  {
    id: 'connector',
    name: 'Connector',
    domain: 'relationships',
    tagline: 'You strike up contacts easily and enjoy bringing together people who have something to say to each other.',
    essence: 'easily make contacts and bring people together',
    contribution: 'the ability to make contacts and link people',
    description:
      'A stranger is an opportunity for you, not an obstacle. You naturally start a conversation, remember what each person does and is looking for, and when two needs meet, it occurs to you at once: "You two should meet." Your network of acquaintances is alive and grows by itself.',
    daily: [
      'You chat with people on a train, in a queue or at an event.',
      'You remember who is into what and what would suit them.',
      'You often say: "I know someone who can help you with that."',
      'You go to a new place or a new group with appetite.',
    ],
    work: [
      'You know whom to turn to, even outside your own team.',
      'You link up departments that did not know about each other.',
      'You can quickly win over and involve new people.',
    ],
    activities: ['Networking', 'Building partnerships', 'Recruiting and reaching out to people', 'Building a community', 'Relations with the public and clients'],
    advantages: [
      'When a project needs people, contacts or allies.',
      'When a team is stuck in its own bubble.',
      'When you need to find quickly someone who "knows how."',
    ],
    risks: [
      'You have many acquaintances, but they stay on the surface.',
      'You spread yourself among people and work stands still.',
      'You promise an introduction or help and forget.',
    ],
    develop: [
      'Keep notes about people and the promises you have made them.',
      'Pick a few relationships that you will deliberately deepen.',
      'After every introduction, ask later how it turned out.',
    ],
    examples: [
      'Once a week, introduce two people who may be useful to each other.',
      'Take on the task of finding guests, partners or volunteers for an event.',
      'Organize an informal get-together of people from different circles who share one topic.',
    ],
  },
  {
    id: 'supporter',
    name: 'Supporter',
    domain: 'relationships',
    tagline: 'When someone needs a hand, you are there – and you do it without big words.',
    essence: 'willingly help wherever someone needs it',
    contribution: 'the willingness to lend a hand wherever it is needed',
    description:
      'Helping is a natural way for you to be useful. You notice who is falling behind or does not know what to do, and you offer before being asked. You do not need applause for it – it is enough to know that you made somebody’s day easier.',
    daily: [
      'You help with moving, a ride or minding things, even when it is inconvenient for you.',
      'You notice who needs a door held or a bag carried.',
      'At a party you help in the kitchen while the others sit.',
      'You remember what each person needed and get in touch when you come across it.',
    ],
    work: [
      'You cover for a colleague who is falling behind.',
      'You do even the unobtrusive work behind the scenes without which things would not run.',
      'You gladly answer questions and share what you know.',
    ],
    activities: ['Helping colleagues and clients', 'Assistance and service', 'Caring for and serving people', 'Volunteering', 'Behind-the-scenes work for a team'],
    advantages: [
      'When someone is overloaded and ashamed to ask for help.',
      'When success depends on lots of small, unobtrusive work.',
      'When a team lacks the willingness to do something extra.',
    ],
    risks: [
      'You help at the expense of your own work and strength.',
      'People get used to your help and stop making an effort.',
      'Your contribution stays invisible and unappreciated.',
    ],
    develop: [
      'Before offering help, check that the other person wants it and that you have the capacity.',
      'Help in a way that lets the person manage without you next time.',
      'Learn to ask for help yourself – and to talk about what you have done.',
    ],
    examples: [
      'When you see an overloaded colleague, offer one specific thing: "I’ll take these two tasks off you."',
      'Join a service that gives you a sense of meaning – tutoring, helping seniors, fundraisers.',
      'Once a week, set aside an hour during which you are "available" to others.',
    ],
  },
  {
    id: 'confidant',
    name: 'Confidant',
    domain: 'relationships',
    tagline: 'You build on deep, firm relationships in which anything can be said.',
    essence: 'build deep relationships founded on trust',
    contribution: 'the ability to build deep and lasting trust',
    description:
      'You would rather have a few people really close than many from a distance. A relationship grows for you with time, honesty and by surviving hard moments. People confide in you things they would not say elsewhere, because they know these stay safe with you.',
    daily: [
      'You have friendships that have lasted for years and decades.',
      'A secret with you remains a secret.',
      'You prefer a conversation for two to a big crowd.',
      'You tell a friend even an unpleasant truth, because they matter to you.',
    ],
    work: [
      'You work best with people you know well.',
      'Colleagues confide in you things they would not tell the boss.',
      'You build relationships with clients or partners that last for years.',
    ],
    activities: ['Long-term work with clients', 'One-to-one counselling', 'Work in a small stable team', 'Confidential and sensitive agendas', 'Building partnerships for years'],
    advantages: [
      'When sensitive matters have to be discussed.',
      'When the relationship with a customer or partner decides everything.',
      'When a team needs an environment in which a mistake can be admitted.',
    ],
    risks: [
      'You close yourself into a narrow circle and let new people in slowly.',
      'You favour those close to you and lose perspective.',
      'A betrayal of trust hits you hard and for a long time.',
    ],
    develop: [
      'Deliberately spend time with people outside your closest circle too.',
      'At work, tell loyalty to a person apart from fairness to others.',
      'Tell people you value them – do not rely on them knowing it.',
    ],
    examples: [
      'Take on a client or partner where a long-term relationship is at stake.',
      'Invite a colleague you know only superficially to coffee, just the two of you.',
      'Be the one in the team who first says openly "I messed this up" – it opens the door for others.',
    ],
  },
];
