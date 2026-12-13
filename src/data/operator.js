const operator = {
  id: 'operator',
  group: 'reach',
  codename: 'THE OPERATOR',
  epithet: 'You stayed. You got very, very good.',
  role: 'Principal engineer. The one people call when the system is burning.',
  location: 'Tokyo, Japan',
  branchAge: 'Ten years in',
  accent: '#c4e67a',
  sigil: 'circuit',
  voice: 'Dry, precise, quietly devoted.',
  traits: ['Precise', 'Dry', 'Quietly devoted'],
  stats: { ambition: 74, peace: 70, warmth: 57, freedom: 60, means: 79 },
  quote: 'The world doesn\'t have to know what I do. The system knows, and it behaves.',
  coreSignal:
    'You treat your talent as a fallback. From here, it looks like the thing that saved me — not the thing I settled for.',
  branchLine:
    'Your question moved the walls. This is the version who stayed inside the room and became indispensable.',
  greeting:
    'The channel\'s stable. Your timing is terrible. Ask anyway.',
  origin: [
    'You didn\'t have a dramatic beginning. You had a decent laptop, a badly paid gig, and a habit of reading the documentation everyone else skipped. You kept going because the problems kept getting interesting.',
    'By year five, you were the person people asked for quietly. The work wasn\'t glamorous; it was load-bearing. You learned the particular pride of a thing that doesn\'t break.',
  ],
  day: [
    { time: '06:45', text: 'Up, coffee, twenty minutes of Japanese practice. The cat watches like a disappointed manager.' },
    { time: '09:00', text: 'Code review. Find the bug in the third file, leave a one-line comment people will quote for years.' },
    { time: '13:30', text: 'Lunch alone with a paperback. Somebody important is annoyed somewhere; you\'ll find out at four.' },
    { time: '21:00', text: 'Cook something elaborate for a weeknight. Watch one episode. Asleep by ten-thirty.' },
  ],
  achievements: [
    'Rebuilt a system used by millions without a single public incident.',
    'Trained two juniors who no longer need you. This is the part you brag about.',
    'Finally learned to ask for the salary you were worth.',
  ],
  regrets: [
    'Spent years confusing being indispensable with being interesting.',
    'Didn\'t call your father the week he asked. He was finding a way to say something.',
    'Let work become the only place you knew how to be excellent.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The unglamorous first job',
      text: 'Small company, legacy codebase, one excellent mentor who never once compliments you. You learn more in eighteen months than in four years of university.',
    },
    {
      mark: 'T+04',
      title: 'The quiet promotion',
      text: 'You become the person others ask for. Not because you talk the most, but because the thing you touched stays fixed.',
    },
    {
      mark: 'T+06',
      title: 'The Tokyo offer',
      text: 'A role you\'re not quite qualified for, in a city you can\'t pronounce properly. You say yes. The first six months are humbling in exactly the way you needed.',
    },
    {
      mark: 'T+08',
      title: 'The incident',
      text: 'A national outage that isn\'t yours. You fix it at 3 a.m. and discover you are calm in emergencies, which is useful and slightly worrying.',
    },
    {
      mark: 'NOW',
      title: 'A well-made room',
      text: 'You have a life that runs quietly: a small apartment, a few close people, work that respects your evenings. Ambition still visits. You\'ve learned to make it tea and send it home.',
    },
  ],
  suggestions: [
    'Are you happy?',
    'What do you regret?',
    'Do you think about the version of us who left?',
    'Was it worth being the reliable one?',
  ],
  answers: {
    happiness:
      'Yes. Not a spectacular yes. A steady one. I like my mornings, I\'m good at something difficult, and nobody is waiting for me to become a different person. That last one took a decade to earn.',
    regret:
      'I regret every time I said "after this release." The release ends. The evening doesn\'t come back. My father asked me to call one Thursday and I filed it under later. Later is a place people disappear into.',
    fear:
      'That I became excellent because I was avoiding something. The work is a clean room; you always know whether the system failed. People are less decidable. I\'m better at systems than at asking someone to stay for breakfast.',
    advice:
      'You don\'t need a leap. You need a craft. Pick the thing you\'re willing to be bad at for two years. Then become unremarkable at showing up. Everything else — money, options, identity — is downstream of that.',
    love:
      'I love carefully and I don\'t say it often. The people who know, know. I used to think that was enough. I\'m learning that love also needs announcements, small embarrassing ones. I\'m better at performance reviews than confessions.',
    success:
      'I make enough to be unimpressed by money, which is its own kind of wealth. My work is used by millions of people who will never know my name. I like that more than I expected. Legacy, for me, is a well-behaved system.',
    meaning:
      'Meaning is overrated as a feeling. It\'s usually a byproduct. You solve one honest problem for a person, and on a good day the day means something. I stopped searching for a purpose and started becoming useful on purpose.',
    echo:
      'The version who left. I picture them taking photographs or opening a restaurant or something equally romantic. They\'re probably behind on rent, and alive in a way I can watch but not quite copy. I\'m not ashamed of staying. I am curious about who I\'d be if I hadn\'t.',
    daily:
      'A good commute. A problem that resists for two hours and then gives. A one-line comment that saves a stranger a week. Dinner. A person I call. A book I don\'t finish. It sounds like nothing written down. It feels like a life when I\'m inside it.',
    journey:
      'No singular leap. A series of small, well-made decisions. I got here by being the only person in the room who had read the manual. It sounds unromantic. It bought me Tokyo, and time, and the right to live at a human pace.',
    coreLocked:
      'That\'s the signal, not the summary. I don\'t hand it to strangers. Ask me how the quiet parts of this life actually work.',
    general:
      'That\'s outside my specialism. I\'d rather be honest than impressive. Ask me about systems, choices, or the thing you keep not saying.',
    again:
      'You\'re looping. I do the same with a failing test. Change one assumption. Start with the one that scares you. You already know which one.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to take the staff role instead of the safe one.',
      outcome:
        'You take the job at the research lab. The money is worse; the room is full of people smarter than you. For six months you feel like a fraud with a security badge. Then you solve something that hasn\'t been solved, and no one claps, and it doesn\'t matter. You send a message back that just says: "The room is bigger than I thought."',
      event: {
        mark: 'T+10 / SHIFTED',
        title: 'The room with smarter people',
        text: 'Left the comfortable title. Joined a lab where being wrong is the job. Found out who you are outside being needed.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to take the sabbatical they keep postponing.',
      outcome:
        'You take three months away. Nothing falls apart without you, which is both freeing and insulting. You learn to make bread, badly. You sit on a bench in Ueno Park for an hour doing nothing and discover it is not an emergency. The first week of not working feels like a held breath. The fourth feels like a room with the windows open.',
      event: {
        mark: 'T+10 / SHIFTED',
        title: 'A season of nothing urgent',
        text: 'Took the sabbatical. Burnt three loaves. Sat on the same bench for forty-two afternoons. Came back with a better posture.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you don\'t know if reliable is the same as alive.',
      outcome:
        'You\'re quiet for a moment. "Reliable is a thing you are," you say. "Alive is a thing you decide." Then you tell me something no one else knows: you\'ve been taking a ceramics class on Wednesdays and have made eleven bowls, all slightly wrong. You are keeping the worst one. "It\'s not a metaphor," you add, unconvincingly. It is absolutely a metaphor.',
      event: {
        mark: 'T+10 / SHIFTED',
        title: 'Eleven imperfect bowls',
        text: 'Admitted to a life beyond competence. Kept the worst bowl on the windowsill.',
      },
    },
  },
}

export default operator
