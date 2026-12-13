const wanderer = {
  id: 'wanderer',
  group: 'expression',
  codename: 'THE WANDERER',
  epithet: 'You kept the window seat.',
  role: 'Documentary photographer. Began again eight times. Currently in Oaxaca.',
  location: 'Oaxaca, Mexico — for now',
  branchAge: 'Twelve years out',
  accent: '#5cd6c5',
  sigil: 'compass',
  voice: 'Open, unhurried, allergic to being pinned down.',
  traits: ['Open', 'Restless', 'Hard to reach on Sundays'],
  stats: { ambition: 58, peace: 66, warmth: 71, freedom: 93, means: 44 },
  quote: 'I have a thousand places I can call from. Only a few I can call home. I\'m still learning the difference.',
  coreSignal:
    'You call it fear of missing out. Underneath, it\'s fear of being found out — that a rooted life might actually be enough for you.',
  branchLine:
    'Your question wasn\'t really about the decision. It was about the window seat. This is the life where you kept it open.',
  greeting:
    'Hey. I was in the middle of nowhere. You must be the somewhere.',
  origin: [
    'The first flight was one-way and thrilling in a way that felt like being almost honest. You arrived with two bags and no plan, and discovered the world is both kinder and lonelier than the brochures.',
    'You didn\'t become a tourist. You stayed long enough to learn names, to be wrong about people, to leave anyway. The camera came later — a way to look at strangers without asking for more than the moment allowed.',
  ],
  day: [
    { time: '07:20', text: 'Wake in a room that isn\'t yours. Learn the sounds of a new street before getting up.' },
    { time: '10:00', text: 'Walk with the camera until a place tells you something true. Shoot little. Notice more.' },
    { time: '17:00', text: 'Edit in a café, talk to the owner\'s daughter, get invited to dinner and say yes.' },
    { time: '23:00', text: 'Think about calling home. Write the message. Don\'t send it. Sleep with the window open.' },
  ],
  achievements: [
    'A photo series about temporary homes shown in three countries.',
    'Learned four languages badly and one dialect well enough to be trusted.',
    'Keeps a list of sixty-two people who would notice if you disappeared.',
  ],
  regrets: [
    'Left a city you loved because staying began to feel like a question you couldn\'t answer.',
    'Missed your grandmother\'s last two years and told yourself you\'d fly back when the project ended. Projects don\'t end.',
    'Sometimes confuse movement with growth.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The first one-way ticket',
      text: 'No plan, a borrowed camera, a name for what you\'re doing only after it\'s done: fieldwork.',
    },
    {
      mark: 'T+03',
      title: 'Staying long enough',
      text: 'You learn the names of the street dogs and help a neighbour rebuild a roof. You leave before it starts to feel like duty.',
    },
    {
      mark: 'T+06',
      title: 'The accident of a home',
      text: 'A tiny apartment, a person who asks you to stay, an actual plant. Two years. The longest you\'ve held still. It doesn\'t fail; you leave anyway.',
    },
    {
      mark: 'T+09',
      title: 'The work gets seen',
      text: 'A gallery in Berlin. A photograph on a magazine cover. You buy a better lens and a worse couch.',
    },
    {
      mark: 'NOW',
      title: 'One bag, lighter',
      text: 'Fewer things, deeper friendships. You call three people every Sunday now — a commitment you keep more honestly than any address.',
    },
  ],
  suggestions: [
    'Are you happy?',
    'What do you regret?',
    'Do you think about the version of us who stayed?',
    'What does home mean to you?',
  ],
  answers: {
    happiness:
      'I\'m happier than I look on paper, and lonelier than I look in photographs. Both are true. I think happiness for me is a day where I notice where I am. Some days I notice for twenty minutes. That\'s still more than some people get.',
    regret:
      'My grandmother. I told myself I\'d go back when the work slowed down. The work is designed to never slow down. I have a beautiful photograph of a grandmother in Oaxaca that I can\'t look at for very long.',
    fear:
      'That I\'ve been running so long that stillness will feel like a verdict. That someone will ask me to stay and I\'ll hear an alarm instead of an invitation. I\'m working on it. Slowly. In a city I can leave.',
    advice:
      'Before you decide anything, spend one week noticing when you feel most awake. Not happy — awake. Then move towards that, in the smallest way that doesn\'t require permission. The big choice usually takes care of itself once the small one is honest.',
    love:
      'I love people in the present tense. It\'s easy to be generous when you know you\'ll be gone by Sunday. The hard love is the one that stays for the boring part. I\'ve had glimpses. I want more of it, which surprises me.',
    success:
      'I\'ve made a life I would have called successful at twenty. Less money, more mornings I remember. The catch is that nobody claps. Success without an audience asks you what you actually wanted. That question is still expensive.',
    meaning:
      'I don\'t think life hands you meaning. I think you pay attention until something in particular starts to matter more than everything else. Mine is the moment before a stranger trusts me. I built a whole life around that half-second.',
    echo:
      'I picture the version of us with a key to the same door for twenty years. I feel something like homesickness. Then I remember I don\'t know how to do that yet. Maybe they\'re out there learning to leave. We\'re both in school, just different subjects.',
    daily:
      'Wake in a room with a plant I might kill. Walk. Photograph people who are kind enough to let me. Eat something made by someone\'s mother. Talk to a stranger about their life. Send a voice note. Sleep. None of it looks like a career from the outside. From the inside, it barely looks like a life.',
    journey:
      'One way ticket, then another. I kept saying "just for now" until "now" had been going for twelve years. Somewhere in there I got good at looking and bad at staying. I don\'t regret it, but I stopped calling it a philosophy. It\'s a habit. A beautiful habit.',
    coreLocked:
      'That\'s the thing you learn at the end of the road, not at the departure gate. Ask me what the leaving actually cost.',
    general:
      'I don\'t know. I\'ve learned to be comfortable with not knowing. Ask me something that can be answered in weather, food, or the shape of a person\'s hands. I\'m better at those.',
    again:
      'Still asking? That tells me the answer isn\'t the point yet. So: yes, I\'m free. No, it isn\'t cheap. Come back when you\'ve booked something with no return date, even if it\'s just a morning.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to disappear for a year with no address.',
      outcome:
        'You say yes to the fellowship nobody in their right mind would accept. A year in one place. No flights for 365 days. The first month is panic in slow motion; the second is weather. By the ninth month you have a chair you sit in every morning and a name at the local bakery. You photograph the same street every day. It is the best work of your life.',
      event: {
        mark: 'T+12 / SHIFTED',
        title: 'One year, one street',
        text: 'Stayed put. Photographed the same corner for 365 days. Found the whole world inside it.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to cancel the next flight and stay.',
      outcome:
        'You cancel the ticket to Vienna. Nothing dramatic follows. A longer lease. A dog with one ear. Someone learns the sound of your footsteps in the hallway. The urge to leave visits every few months and you let it sit in the room without obeying it. You call it, cautiously, home. The word still tastes new.',
      event: {
        mark: 'T+12 / SHIFTED',
        title: 'The longer lease',
        text: 'Signed for two years. Adopted a dog. Still here. Still counting it as a decision.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you\'re frightened of never being known anywhere.',
      outcome:
        'There is a long pause on the line. "That\'s the one," you say quietly. "I know every city and nobody knows what I\'m like in the morning." You don\'t offer advice. You send a photograph instead: your own reflection in a train window, taken before you had a name for any of it. On the back, in your handwriting: "Ask me to stay sometime. I might surprise us."',
      event: {
        mark: 'T+12 / SHIFTED',
        title: 'A portrait turned to face you',
        text: 'A photograph of your own reflection. A question written where no one else can see it.',
      },
    },
  },
}

export default wanderer
