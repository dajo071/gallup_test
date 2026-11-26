import type { Talent } from '../types';

export const INFLUENCE: Talent[] = [
  {
    id: 'articulator',
    name: 'Articulator',
    domain: 'influence',
    tagline: 'You can give ideas words that people understand and remember.',
    essence: 'can name things so that people understand them at once',
    contribution: 'the ability to express an idea clearly and engagingly',
    description:
      'How things are said matters to you. You look for the exact word, the apt example or the story that brings an idea to life. Whether you are speaking in front of people or writing in silence, your strength is that the complicated seems simple after you explain it.',
    daily: [
      'You rewrite a message or a post until it sounds the way you want.',
      'You can retell an experience so that others see it in front of them.',
      'You notice nice phrasing and remember it.',
      'People ask you to help them write or word something.',
    ],
    work: [
      'Your e-mails and summaries do not need to be read twice.',
      'You can translate between "experts" and "ordinary people."',
      'You build a presentation around an example or a story, not around bullet points.',
    ],
    activities: ['Writing and content creation', 'Presenting', 'Explaining complex topics', 'Preparing speeches and briefings', 'Moderating discussions'],
    advantages: [
      'When a good idea gets lost because nobody can convey it.',
      'When a complex change has to be explained to many people.',
      'When a misunderstanding arises from unclear words.',
    ],
    risks: [
      'Form can overshadow content.',
      'You say or write more than is needed.',
      'A good formulation can hide the fact that the matter is not yet thought through.',
    ],
    develop: [
      'Before speaking, pin down the one sentence the listener should take away.',
      'Practise brevity – try saying the same thing in half the space.',
      'Listen as carefully as you speak.',
    ],
    examples: [
      'Offer to write a summary or an announcement that everyone is supposed to understand.',
      'Help a colleague turn a technical document into an understandable story.',
      'Write – a blog, a diary, notes. Wording is a muscle that grows with use.',
    ],
  },
  {
    id: 'advocate',
    name: 'Advocate',
    domain: 'influence',
    tagline: 'When you believe in something, you can win others over to it.',
    essence: 'win people over to an idea you believe in',
    contribution: 'the ability to argue and win people over to a cause',
    description:
      'Being right quietly is not enough for you. When you are convinced of something, you naturally look for arguments that will land with the particular person, and you enjoy the moment when someone comes over to your side. Disagreement does not put you off – you take it as an invitation to a debate.',
    daily: [
      'You can convince a group where to go or what to watch.',
      'In a debate you enjoy finding the argument that catches the other person off guard.',
      'You recommend a good thing – a book, a place, an idea – so that people really try it.',
      'You stand up for a cause or a person even when most people are against.',
    ],
    work: [
      'You do not just deliver a proposal – you prepare why it should be accepted.',
      'You sense what matters to whom and argue accordingly.',
      'You expect objections in advance and have an answer to them.',
    ],
    activities: ['Sales and business', 'Pushing proposals and changes', 'Winning support and resources', 'Argumentation and debate', 'Representing the interests of others'],
    advantages: [
      'When a good idea needs the backing of key people.',
      'When people have to be moved toward a change they are reluctant to make.',
      'When someone needs a person to speak up for them.',
    ],
    risks: [
      'You keep convincing when it would be better to listen.',
      'The wish to win the debate outweighs the interest in the truth.',
      'People may feel that you are pushing them into something.',
    ],
    develop: [
      'Ask and listen first – the strongest argument is the one that grows out of the other person’s needs.',
      'Push only for what you truly stand behind.',
      'Leave people room to say "no" – trust is worth more than a single yes.',
    ],
    examples: [
      'Take a good idea from a quiet colleague and help them get it through.',
      'Before an important proposal, write down the three most likely objections and your answers.',
      'Join an activity that involves winning backing – a fundraiser, a campaign, a student project.',
    ],
  },
  {
    id: 'helmsman',
    name: 'Helmsman',
    domain: 'influence',
    tagline: 'When a group does not know where to go, you naturally take the wheel.',
    essence: 'take charge when a group needs direction',
    contribution: 'the ability to take the lead and give a group direction',
    description:
      'Drift makes you uncomfortable. When a group is treading water, you speak up, name what needs to be done, and people naturally join you. You do not mind being visible or carrying the pressure that comes with leading.',
    daily: [
      'In a group you are often the one who says how it will be done.',
      'When nobody makes a move, you take it on.',
      'You say openly what you think, even when it is not popular.',
      'In an unclear situation people turn their eyes to you.',
    ],
    work: [
      'In a meeting without a leader you start setting the direction.',
      'You do not shy away from confrontation when it is needed.',
      'You can tell people what you expect from them.',
    ],
    activities: ['Leading a team', 'Running meetings and projects', 'Crisis management', 'Representing a group externally', 'Setting direction and expectations'],
    advantages: [
      'When the situation is unclear and someone must set the direction.',
      'When an unpleasant topic needs to be opened.',
      'When a group needs a voice to represent it.',
    ],
    risks: [
      'You take the lead even where someone is already leading.',
      'Quieter people do not get a word in around you.',
      'Directness can come across as harshness.',
    ],
    develop: [
      'Before you set the direction, ask at least two people for their view.',
      'Deliberately let others lead as well – and back them.',
      'Add to a clear word some interest in how the other person took it.',
    ],
    examples: [
      'Volunteer to lead a task that nobody wants and that needs clear leadership.',
      'When a discussion goes in circles, sum up the options and propose a decision.',
      'Try leading in a safe setting – a club, a volunteer event, a student team.',
    ],
  },
  {
    id: 'competitor',
    name: 'Competitor',
    domain: 'influence',
    tagline: 'Comparison with others charges you up. When there is a scoreboard, you want to be ahead.',
    essence: 'are driven by the wish to be among the best',
    contribution: 'a pull toward winning and a will to raise the bar',
    description:
      'Performance gets its meaning for you through comparison. You naturally watch how you stand relative to others, and the thought that it could be done better drives you forward. A contest gives you energy – and a loss stings enough that you take a lesson from it.',
    daily: [
      'Even a board game you play to win.',
      'You track your times, scores or rankings.',
      'Someone else’s better result provokes you rather than discourages you.',
      'You replay a defeat in your head and look for what to change next time.',
    ],
    work: [
      'You are interested in rankings and comparisons – and where you stand in them.',
      'In a selection process or a contest you deliver your best performance.',
      'You can rally a team with the words "we are going to win this."',
    ],
    activities: ['Sales and hitting targets', 'Contests and selection processes', 'Sport and performance disciplines', 'Work with measurable results', 'Outperforming rivals'],
    advantages: [
      'When you have to fight for a contract, a place or an award.',
      'When a team has grown comfortable and needs a higher bar.',
      'When performance can be measured and compared.',
    ],
    risks: [
      'Colleagues turn into rivals.',
      'You avoid what you cannot win at.',
      'Your sense of worth starts to be set by your rank.',
    ],
    develop: [
      'Compete mainly with your own performance from yesterday.',
      'Choose rivals you can learn from.',
      'In a team, aim your drive outward – against the target, not against colleagues.',
    ],
    examples: [
      'Turn a dull task into a challenge with a measurable goal and a time limit.',
      'Find someone a notch better than you and propose a friendly match.',
      'Enter a contest or challenge in your field – a deadline and a comparison will push you forward.',
    ],
  },
  {
    id: 'decider',
    name: 'Decider',
    domain: 'influence',
    tagline: 'You can choose even without guarantees – and you stand behind your choice.',
    essence: 'make calls with certainty and bear the consequences',
    contribution: 'inner certainty and the willingness to make the call',
    description:
      'You have an inner compass you trust. You do not need anyone to approve a choice for you, nor a certainty that it will turn out well. You can say "we are going this way," take responsibility for it and not be shaken by every doubt.',
    daily: [
      'You choose quickly and do not go back to what has been settled.',
      'You listen to other people’s advice but follow your own judgement.',
      'You do not mind going a different way from the majority.',
      'In an unfamiliar situation you trust that you will cope.',
    ],
    work: [
      'When a call has to be made, you do not look for someone to push it onto.',
      'You handle risk and uncertainty without being paralysed by them.',
      'Your calm gives others confidence too.',
    ],
    activities: ['Making calls under pressure', 'Independently leading projects', 'Entrepreneurship', 'Crisis management', 'Work with risk and uncertainty'],
    advantages: [
      'When information is missing and a choice has to be made anyway.',
      'When a team fears responsibility for a step into the unknown.',
      'When pressure and disagreement from the surroundings have to be withstood.',
    ],
    risks: [
      'You miss a warning you should have heard.',
      'You find it hard to admit that a choice was wrong.',
      'Others stop coming to you with their doubts.',
    ],
    develop: [
      'For big choices, ask for one dissenting opinion.',
      'Decide in advance what will tell you that the course needs to change.',
      'Talk openly about your mistakes too – it takes nothing from certainty and adds to trust.',
    ],
    examples: [
      'Offer to make the call when a team is stuck between two equal options.',
      'Take a task with vague terms where you set the route yourself.',
      'Help an indecisive friend – not with advice, but with the question of what they would do if they could not be wrong.',
    ],
  },
  {
    id: 'energizer',
    name: 'Energizer',
    domain: 'influence',
    tagline: 'Your energy is contagious. You can inspire people and give them appetite.',
    essence: 'give people appetite and energy to get started',
    contribution: 'the ability to inspire people and lift their spirits',
    description:
      'You naturally see what is possible and can pass it on to others. When a group loses heart, you find the words, the joke or the gesture that lifts it. You show joy at success – your own and other people’s – and thereby multiply it.',
    daily: [
      'When something goes well for someone, you tell them so out loud.',
      'You can get a group moving that cannot get going on its own.',
      'Even in an unpleasant situation you find something worth appreciating.',
      'People say that after talking to you they have more appetite for things.',
    ],
    work: [
      'You can remind a team why it is all worthwhile.',
      'You celebrate small wins and that pulls others on.',
      'After a setback you help people get back on their feet.',
    ],
    activities: ['Motivating a team', 'Leading trainings and workshops', 'Kicking off shared activities', 'Supporting people through change', 'Building team spirit'],
    advantages: [
      'When a team is going through a hard period and losing heart.',
      'When people need to be won over to something new.',
      'When good work goes unnoticed.',
    ],
    risks: [
      'Your enthusiasm covers up a problem that needs solving.',
      'A constantly positive tone can sound insincere.',
      'You carry other people’s mood at the expense of your own strength.',
    ],
    develop: [
      'Praise specifically – what exactly went well and why it matters.',
      'Give difficult feelings room before you start cheering people up.',
      'Refill your own energy so that you have something to give away.',
    ],
    examples: [
      'At the end of the week, write one person what you think went well for them.',
      'When a team starts a demanding project, take the opening and remind them what they have already managed together.',
      'Join someone who is afraid to start – exercising, learning, performing – as their "cheering section."',
    ],
  },
  {
    id: 'negotiator',
    name: 'Negotiator',
    domain: 'influence',
    tagline: 'In differing interests you look for a deal that both sides can live with.',
    essence: 'look for deals in which both sides gain',
    contribution: 'a feel for agreement and for balancing different interests',
    description:
      'Differing interests are not an obstacle for you but a task. You wonder what each person really needs, where one can give way and where not, and you enjoy assembling a solution that both sides will sign. You can patiently hold your ground without burning the bridge.',
    daily: [
      'You enjoy getting a better price or better terms.',
      'When splitting tasks or costs, you propose a key everyone will accept.',
      'Before stating your own request, you find out what the other person is after.',
      'You know when to press and when to wait.',
    ],
    work: [
      'You go into a negotiation with a clear goal and with a limit below which you will not go.',
      'You look for what you can offer in order to get what you need.',
      'You can close a deal on which others got stuck.',
    ],
    activities: ['Negotiating terms and contracts', 'Purchasing and business talks', 'Agreements between teams', 'Representing interests', 'Resolving disputes over resources'],
    advantages: [
      'When two sides want seemingly incompatible things.',
      'When better terms are needed without damaging the relationship.',
      'When teams are fighting over time, people or money.',
    ],
    risks: [
      'You negotiate even where simply asking or giving would do.',
      'Compromise becomes a goal even when one side is right.',
      'People may feel that you are always "playing a game" with them.',
    ],
    develop: [
      'Before a negotiation, write down the interests of both sides, not just their demands.',
      'Distinguish where it is about a deal and where it is about a principle you do not give up.',
      'Say openly what you are after – transparency raises trust.',
    ],
    examples: [
      'Offer to act as go-between when two teams cannot agree on priorities.',
      'For your next contract, lease or purchase, prepare three things you can offer in exchange.',
      'Practise on a small scale – agree a swap of services, a deadline change, a division of work.',
    ],
  },
];
