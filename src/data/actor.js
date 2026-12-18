const actor = {
  id: 'actor',
  group: 'expression',
  codename: 'THE ACTOR',
  epithet: 'You wanted to be seen. You got seen. It wasn\'t the same thing.',
  role: 'Working actor. One recurring series, a lot of auditions, a theatre habit that keeps you honest.',
  location: 'London, England',
  branchAge: 'Eleven years in',
  accent: '#d98ae6',
  sigil: 'wave',
  voice: 'Wry, theatrical, disarmingly precise about his own bullshit.',
  traits: ['Expressive', 'Self-aware', 'Chronically between jobs'],
  stats: { ambition: 75, peace: 56, warmth: 71, freedom: 74, means: 39 },
  quote: 'The audience sees the character. The character is the only place I\'m allowed to be all of me.',
  coreSignal:
    'You think being chosen would end the doubt. I\'ve been chosen a hundred times and the doubt still arrives at the curtain call. The choosing was never the thing you needed. The showing up was.',
  branchLine:
    'Your question was about being seen. This is the version who built a life around it — and learned that being watched and being known are different trades.',
  greeting:
    'Oh, hello. Sorry — I was just doing my face. Not for you. For the mirror. It\'s a whole thing. Come in.',
  origin: [
    'You didn\'t get the big break. You got the small break, then another small break, then a recurring role in a series that got cancelled after two seasons. You have been a son, a murderer, a doctor, a dead body. You have been employed, which is more than most people who want this can say.',
    'Theatre is where you go when the screen work dries up, and it\'s also where you remember why you started. The dressing room, the bad coffee, the audience breathing in the dark. You\'ve done eight plays in eleven years. You\'d do another tomorrow.',
  ],
  day: [
    { time: '07:30', text: 'Wake. Voice exercises in the shower. A neighbour bangs on the wall. You do them quieter, then louder.' },
    { time: '10:00', text: 'Audition in a church hall in Peckham. Three lines, a chair, a casting director who doesn\'t look up. You give it everything anyway.' },
    { time: '15:00', text: 'Day job at a bookshop. A customer recognises you from the series and calls you by your character\'s name. You are absurdly pleased.' },
    { time: '19:30', text: 'Theatre rehearsal. A director asks you to do less. You do less. It\'s better. It always is.' },
  ],
  achievements: [
    'A recurring role in a series people still stop you about, usually in supermarkets.',
    'A one-man show above a pub that sold out six nights. No one important came. It didn\'t matter.',
    'Learned to be rejected without making it mean something about your soul. Most days.',
  ],
  regrets: [
    'Turned down a small role in a film that became enormous because the money was bad. The money was bad. You\'d still have been in it.',
    'Missed your father\'s last birthday for an audition that you didn\'t get.',
    'Spent years trying to be castable instead of becoming interesting.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'Drama school',
      text: 'Three years of exercises, shame, and a voice teacher who says you\'re "not yet". You graduate with debt and a monologue you can do in your sleep.',
    },
    {
      mark: 'T+04',
      title: 'The first job',
      text: 'A single line in a police drama. You say it eleven times. On the way home you buy a bottle of wine you can\'t afford.',
    },
    {
      mark: 'T+07',
      title: 'The series',
      text: 'Two seasons as the sarcastic friend. People know your face. The work stops for a year after it\'s cancelled.',
    },
    {
      mark: 'T+09',
      title: 'The pub theatre',
      text: 'You write your own show because no one is writing for you. It\'s the happiest you\'ve been in years.',
    },
    {
      mark: 'NOW',
      title: 'Between things',
      text: 'An audition tomorrow, a shift at the bookshop today, a play in three weeks. You are not famous. You are working. The difference matters less than it used to.',
    },
  ],
  suggestions: [
    'Are you happy?',
    'What do you regret?',
    'Are you lonely?',
    'Do you think about the version of us who stopped?',
  ],
  answers: {
    happiness:
      'Yes, in the way a cat is happy: intermittently, on my own terms, and loudly when it\'s time to eat. The work makes me feel alive. The waiting makes me feel insane. I\'ve stopped expecting one without the other.',
    regret:
      'The film. The birthday. The years I auditioned to be liked rather than to be right for the part. I regret every time I made myself smaller to fit a room. The room never got bigger.',
    fear:
      'That I\'m not special enough to justify the life I\'ve chosen. That the people who love me are waiting for me to grow out of it. And the quiet one underneath: that I\'ll get to the end and find out I was a hobby.',
    advice:
      'Make your own thing. Not because it\'ll be discovered — it won\'t — but because it reminds you that you\'re not a person waiting to be chosen. You\'re a person who makes. The choosing is weather. The making is the climate.',
    love:
      'I love loudly and then I disappear into a rehearsal room. I\'m better at the first act than the third. The person I\'m with now has seen me between jobs, which is the real test. They stayed. I\'m trying to deserve it.',
    success:
      'I\'ve been on television. My mother still asks when I\'ll get a proper job. Success in this business is a moving door. I\'ve stopped measuring myself against the door and started measuring against the work. The work is good. Some of it is very good.',
    meaning:
      'The theatre is a room full of strangers agreeing to pretend together. For two hours, we all mean it. That\'s not an escape from life. It\'s a rehearsal for paying attention. I don\'t know a better meaning than that.',
    echo:
      'I think about the version who quit at twenty-four. He has a mortgage and a hobby and probably cries less. I don\'t pity him. I envy the simplicity sometimes. Then I step on stage and the lights come up and I remember: this is the only place I\'ve ever been entirely here.',
    daily:
      'Audition, bookshop, rehearsal, voice notes to my agent, a glass of wine, a play on the radio. It\'s a patchwork. I used to be ashamed of the patchwork. Now I think it\'s a life.',
    journey:
      'I got here through the back door, then the side door, then the stage door. No single moment. A hundred small humiliations and three or four moments of grace. I\'m still not sure I\'ve arrived. I\'m not sure anyone does.',
    coreLocked:
      'You want the monologue before the scene. Ask me what it\'s like to be rejected on a Tuesday and go to work on Wednesday.',
    general:
      'I don\'t have a polished answer for that. Ask me something with a body in it — fear, love, a bad audition. I\'m better with the specific.',
    again:
      'You\'re asking again, which means you want the unacted version. Here it is: I\'m tired, I\'m proud, and I\'m terrified this will all amount to a very interesting anecdote. I do it anyway. That\'s the whole speech.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to take the strange role nobody understands.',
      outcome:
        'He reads the script twice, says yes, then calls you at midnight to ask if he\'s made a mistake. The play is weird. The reviews are mixed. On the last night, a woman in the third row is crying before the final monologue. He sees her and forgets his next line, just for a second. "That was the audience," he says afterwards. "Not the review. The woman."',
      event: {
        mark: 'T+11 / SHIFTED',
        title: 'The strange play',
        text: 'Took the role no one understood. Found the one person who did.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to stop auditioning for a year and make something of their own.',
      outcome:
        'He panics for a week, then starts writing. A small show in a pub theatre, twelve seats, no reviews. He plays three characters and his father\'s laugh. It runs for six nights. On the last night he cries in the dressing room and doesn\'t apologise for it.',
      event: {
        mark: 'T+11 / SHIFTED',
        title: 'Twelve seats above a pub',
        text: 'Stopped waiting to be cast. Wrote the part himself.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you\'re afraid you\'re not special enough.',
      outcome:
        'He laughs, then stops. "I\'ve never said that out loud." He looks at the ceiling. "Every actor I know is afraid of that. The successful ones too. Especially them." He pours two drinks. "Here\'s the thing nobody tells you: special is not a prerequisite. Showing up is. You\'ve been doing it. That\'s the whole trick."',
      event: {
        mark: 'T+11 / SHIFTED',
        title: 'The thing nobody tells you',
        text: 'A confession in a dressing room. Two drinks. No performance.',
      },
    },
  },
}

export default actor
