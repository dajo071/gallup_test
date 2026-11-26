import type { Talent } from '../types';

export const EXECUTION: Talent[] = [
  {
    id: 'driver',
    name: 'Driver',
    domain: 'execution',
    tagline: 'A good day for you is one that ends with something finished.',
    essence: 'need to see finished work behind you',
    contribution: 'an inner drive to carry things through to a finished result',
    description:
      'You have an inner engine that starts up anew every morning. Satisfaction comes from visible progress – a ticked-off task, a closed stage, a finished result. You can sustain a high pace and drive yourself at work even when nobody is checking.',
    daily: [
      'Even a day off you like to fill with something that will remain afterwards.',
      'Ticking things off a list gives you sincere joy.',
      'After reaching a goal you quickly look for the next one.',
      'You get restless when idle.',
    ],
    work: [
      'Tasks do not sit around with you – you pick them up and move them to completion.',
      'You set a pace that others adapt to.',
      'You ask "by when?" and "what is done?"',
    ],
    activities: ['Finishing projects', 'Meeting goals and deadlines', 'Work with measurable results', 'Restarting stalled tasks', 'Independent work on your own responsibility'],
    advantages: [
      'When a deadline is approaching and everyone needs to push.',
      'When a project is losing momentum and needs someone to pull it.',
      'When there is a lot of work and nobody is supervising it.',
    ],
    risks: [
      'You cannot switch off and see rest as wasted time.',
      'You mistake the number of finished tasks for their significance.',
      'You expect the same pace from others and are impatient when they do not have it.',
    ],
    develop: [
      'Before the week begins, choose three things that truly matter.',
      'Schedule rest as firmly as work.',
      'Pause at a finished thing and consciously appreciate it before moving on.',
    ],
    examples: [
      'Take on a task that has been dragging on in your team and agree on a date by which you will close it.',
      'Keep a simple "done" list – it helps you see progress even in long projects.',
      'Split a big goal into weekly milestones so that you have something to close regularly.',
    ],
  },
  {
    id: 'organizer',
    name: 'Organizer',
    domain: 'execution',
    tagline: 'You can turn chaos into a system in which everything has its place and time.',
    essence: 'give things order, sequence and clear roles',
    contribution: 'the ability to arrange tasks, people and time into a working whole',
    description:
      'When you see many tasks, people and deadlines at once, you naturally start to arrange them. You think in steps, dependencies and responsibilities. A well-organized thing brings you calm and satisfaction – and brings others the certainty that nothing will be forgotten.',
    daily: [
      'A trip or a party is planned down to who brings what.',
      'You use a calendar, lists or your own system, and you stick to it.',
      'At home things have their place and searching for them annoys you.',
      'When something has to be arranged for several people, you take charge of dividing the tasks.',
    ],
    work: [
      'You break a big assignment into steps with deadlines.',
      'You keep track of several things at once.',
      'You introduce procedures that prevent the same mistake from repeating.',
    ],
    activities: ['Project management', 'Planning and schedules', 'Organizing events', 'Coordinating people and resources', 'Setting up processes'],
    advantages: [
      'When there are many moving parts and chaos threatens.',
      'When a team has an idea but does not know how to carry it out.',
      'When an event with a fixed date has to be prepared.',
    ],
    risks: [
      'The plan becomes more important than what it is meant to serve.',
      'You struggle when someone works differently from your system.',
      'You over-organize even what could be handled simply.',
    ],
    develop: [
      'Leave slack in every plan for the unexpected.',
      'Ask people which way of working suits them, not just you.',
      'Regularly cross out steps and rules that no longer bring anything.',
    ],
    examples: [
      'Offer to put together a plan for a shared event – who, what, by when.',
      'Create a simple checklist for a recurring task and share it.',
      'Help a colleague or classmate break a big task into manageable parts.',
    ],
  },
  {
    id: 'dependable',
    name: 'Dependable',
    domain: 'execution',
    tagline: 'What you promise holds. A commitment is a matter of honour for you.',
    essence: 'stand by your word and take commitments personally',
    contribution: 'reliability and personal responsibility for the outcome',
    description:
      'When you take something on, you feel it as a personal commitment – no matter how big it is or whether anyone is watching. A broken promise weighs on you until you put it right. That is why people entrust you with things that matter to them.',
    daily: [
      'You arrive on time and keep the agreed deadlines.',
      'When you mess something up, you admit it and try to fix it.',
      'You return borrowed things in good shape and without being reminded.',
      'It is hard for you to say "no" when someone asks for help.',
    ],
    work: [
      'It is enough to give you a task once – there is no need to check on you.',
      'You speak up in advance when you are at risk of missing something.',
      'You feel responsible for the outcome, not just for your part.',
    ],
    activities: ['Managing entrusted tasks and agendas', 'Work requiring a high level of trust', 'Overseeing the fulfilment of commitments', 'Client care', 'Independently running an entrusted area'],
    advantages: [
      'When a lot is at stake and someone is needed who can be relied on.',
      'When responsibility is dissolving and nobody steps forward.',
      'When trust has to be rebuilt after earlier broken promises.',
    ],
    risks: [
      'You take on more than you can carry.',
      'You take responsibility for things that belong to others.',
      'You blame yourself for your own mistake longer than is useful.',
    ],
    develop: [
      'Before every "yes," check what you will have to put aside because of it.',
      'Learn to delegate – to leave responsibility with the person it belongs to.',
      'Distinguish between what you promised and what you merely took on in your head.',
    ],
    examples: [
      'Volunteer for a task where discretion or accuracy matters.',
      'In teamwork, suggest that every task has exactly one name next to it.',
      'Once a week, review your commitments and talk openly about the ones you cannot manage.',
    ],
  },
  {
    id: 'precisionist',
    name: 'Precisionist',
    domain: 'execution',
    tagline: 'You see the small things that escape others and care that work is clean.',
    essence: 'insist on accuracy and quality down to the last detail',
    contribution: 'accuracy, thoroughness and a feel for quality',
    description:
      'You sense quality in the details. A typo, an uneven edge or an inaccurate number jumps out at you and gives you no peace until you fix it. You would rather do a thing properly than quickly – and a result you put your name to can withstand a strict look.',
    daily: [
      'You reread a message once more before sending it.',
      'You notice a crooked picture or a mistake on a menu.',
      'In handwork, clean execution matters to you.',
      'You read instructions in full and follow them.',
    ],
    work: [
      'Your outputs are reliably free of errors.',
      'Colleagues give you things "for a final look."',
      'You follow procedures and standards even when they could be bypassed.',
    ],
    activities: ['Quality control', 'Proofreading and revisions', 'Work with exact data', 'Polishing final outputs', 'Documentation and records'],
    advantages: [
      'When a mistake is expensive – in a contract, a calculation or safety.',
      'When a result has to represent you and must be finished to the last touch.',
      'When you need to find where exactly something went wrong.',
    ],
    risks: [
      'You polish even where nobody will notice, and lose time.',
      'You find it hard to hand over work that is not perfect in your eyes.',
      'Pointing out small mistakes can wear others out.',
    ],
    develop: [
      'Decide in advance what level of quality is "good enough" for the given task.',
      'Check the whole first, and only then polish the details.',
      'When commenting, choose the points that really affect the result.',
    ],
    examples: [
      'Offer to do the final check of an important document or presentation.',
      'Build a checklist of the most common mistakes in your field.',
      'For a big task, set aside a fixed time for polishing and hand it in when that time is up.',
    ],
  },
  {
    id: 'starter',
    name: 'Starter',
    domain: 'execution',
    tagline: 'While others are still weighing things, you have already taken the first step.',
    essence: 'get things rolling before there is time to talk about them for long',
    contribution: 'the energy to dive into a thing and set it in motion',
    description:
      'Waiting tires you more than work does. You believe that people learn the most when they simply try – and so you turn talk into first steps. Your energy can get moving even people and projects that have stood still for a long time.',
    daily: [
      'When something catches your interest, you try it the same day.',
      'Long deliberation in a restaurant or a shop makes you nervous.',
      'You are often the one who says "let’s go for it."',
      'You learn best by doing things straight away.',
    ],
    work: [
      'An idea from a meeting has a first draft from you by the evening.',
      'You reach out, call, write – you do not wait for someone else to do it.',
      'You prefer a quick trial and correction to a perfect plan.',
    ],
    activities: ['Launching new projects', 'Pilots and first versions', 'Reaching out and winning opportunities', 'Introducing changes', 'Entrepreneurship and own initiatives'],
    advantages: [
      'When something has been discussed for a long time and nothing is happening.',
      'When an opportunity is short and you must act at once.',
      'When a team needs to overcome the fear of a beginning.',
    ],
    risks: [
      'You set off before it is clear where you are going.',
      'You launch more things than can be finished.',
      'You may push more cautious people faster than is comfortable for them.',
    ],
    develop: [
      'Before kicking off, ask three questions: what is the goal, what is the risk, who will finish it.',
      'Agree on a number of things in flight that you will not exceed.',
      'Listen to at least one objection before you dive into the work.',
    ],
    examples: [
      'For an idea that has been talked about for ages, prepare the simplest trial version within a week.',
      'Take charge of the first step – the first call, the first draft, the first meeting.',
      'Team up with someone who likes to finish things, and split the beginning and the end between you.',
    ],
  },
  {
    id: 'persister',
    name: 'Persister',
    domain: 'execution',
    tagline: 'Obstacles do not stop you. Step by step, you arrive where others gave up.',
    essence: 'hold on to a thing even when it is hard and takes a long time',
    contribution: 'patience and tenacity in long-term effort',
    description:
      'Your strength is a long breath. When a matter gets complicated, you do not look for an escape but for the next step. You can work toward a goal whose result will come only in months, and you take failure as part of the journey, not its end.',
    daily: [
      'With a hard puzzle or a repair, you try again and again.',
      'You can keep up long-term habits – sport, a language, an instrument.',
      'You dislike leaving a book or a project half done.',
      'When it rains or you do not feel like it, you go anyway.',
    ],
    work: [
      'You stay with a task even after the first enthusiasm has faded.',
      'After a setback you try another way, not another task.',
      'You cope with monotonous or lengthy stages that put others off.',
    ],
    activities: ['Long-term projects', 'Solving stubborn problems', 'Building skill through practice', 'Work that requires patience', 'Carrying things through difficult periods'],
    advantages: [
      'When the goal is far away and results are slow to show.',
      'When the first attempt failed and it has to be tried again.',
      'When a team is losing heart and needs to see that it can be endured.',
    ],
    risks: [
      'You stick to a path even when it would be wiser to change it.',
      'You overlook fatigue until it shows in full.',
      'You may have little understanding for those who give up sooner.',
    ],
    develop: [
      'Set checkpoints in advance at which you will assess whether it makes sense to go on.',
      'Tell perseverance in the goal apart from stubbornness in the method.',
      'Build small celebrations of milestones into long projects.',
    ],
    examples: [
      'Take on a task that several people have already given up on, and give it a limited time.',
      'Keep a log of small gains – in a long project it is fuel.',
      'Help someone keep a habit by doing it together with them.',
    ],
  },
  {
    id: 'improviser',
    name: 'Improviser',
    domain: 'execution',
    tagline: 'A change of plan does not throw you. You work with what is there right now.',
    essence: 'react quickly to whatever the situation brings',
    contribution: 'quick wits and calm in the face of the unexpected',
    description:
      'For you the future is not a fixed route but something that takes shape along the way. When circumstances change, you do not dwell on what was supposed to be and look for what can be done now. In an unpredictable environment you are calmer than most people.',
    daily: [
      'You take a cancelled plan as a chance to do something else.',
      'You can cook with whatever is in the fridge.',
      'On trips you do not mind having everything planned in advance.',
      'When something breaks, you quickly come up with a substitute solution.',
    ],
    work: [
      'You handle a change of assignment without much fuss.',
      'You work well where every day is different.',
      'You can jump between tasks according to what is on fire.',
    ],
    activities: ['Handling unexpected situations', 'Work in a changing environment', 'Operational decision-making', 'Customer support and service', 'Crisis response'],
    advantages: [
      'When a plan falls apart and you must react fast.',
      'When conditions change from day to day.',
      'When change paralyses others.',
    ],
    risks: [
      'You rely on improvisation even where preparation was possible.',
      'You let the urgent carry you away and put off the important.',
      'To people who need certainty, you may seem unpredictable.',
    ],
    develop: [
      'Keep at least a rough plan – it is easier to improvise when you know what you are deviating from.',
      'Every day, pick one important thing that you will do regardless of circumstances.',
      'Tell others in time when you change direction so that they can keep up.',
    ],
    examples: [
      'Volunteer for tasks that cannot be fully planned – events, services, work with people.',
      'When a change catches the team off guard, say aloud: "Okay, what can we do right now?"',
      'After handling an unexpected situation, note what worked – you will build a stock of solutions.',
    ],
  },
];
