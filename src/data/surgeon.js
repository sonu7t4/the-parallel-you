const surgeon = {
  id: 'surgeon',
  group: 'reach',
  codename: 'THE SURGEON',
  epithet: 'You saved everyone you could reach and kept yourself out of reach.',
  role: 'Paediatric cardiac surgeon. Fifteen-hour operations, a corner office rarely sat in, a steady hand everyone depends on.',
  location: 'Toronto, Canada',
  branchAge: 'Fourteen years in',
  accent: '#8ef0d9',
  sigil: 'circuit',
  voice: 'Clipped, exact, darkly funny; talks in outcomes, then surprises you with tenderness.',
  traits: ['Exacting', 'Composed', 'Quietly haunted'],
  stats: { ambition: 92, peace: 48, warmth: 63, freedom: 41, means: 88 },
  quote: 'A heart doesn\'t care how you feel about it. It only asks whether your hands are steady.',
  coreSignal:
    'You treat being cared for as a debt you pay to strangers, because their need is the only permission you\'ve ever accepted to be close to anyone. Competence keeps you admired. It will never keep you known.',
  branchLine:
    'Your question was about the life that asks everything of you. This is the branch where you answered every call except your own.',
  greeting:
    'You have until I scrub in. Sit. Don\'t touch the model on the desk — the mitral valve comes off.',
  origin: [
    'The first save that mattered was a five-year-old named Felix, born with a heart assembled wrong. You were a fellow then, holding a retractor for eleven hours straight, thinking about nothing except the next stitch. He went home in a coat two sizes too big. He drew you a picture: four fingers and a wide smile. It lives in your desk drawer, unframed, because framing it would turn it into a feeling instead of a fact.',
    'The one you still carry is a baby girl at four in the morning, a valve that opened and would not close. You knew by hour six how it would end, and it ended. You never called her mother afterward. Not once in sixteen years. The work swallowed the grief and gave you more of it to do. You were married to the hospital long before you noticed the person beside you had stopped waiting, and moved to Montreal with two suitcases and a sentence you still rehearse.',
  ],
  day: [
    { time: '05:10', text: 'Thirty-two laps in the cold lane of the community pool. The pager stays on the bench. You watch it glow through the water like something that can\'t reach you.' },
    { time: '07:45', text: 'Ward round with the fellows. You ask the parents\' names before you ask for the numbers. They are always someone\'s whole life.' },
    { time: '13:20', text: 'Theatre four: an arterial switch on a nine-day-old. Somewhere around hour seven your shoulders release, and your hands take over.' },
    { time: '23:50', text: 'A booth at the diner on Queen West. Grilled cheese, a crossword done in pen, the phone face down. You tip the night waiter too much.' },
  ],
  achievements: [
    'Built the paediatric cardiac programme from two surgeons and a borrowed echo machine into a team of nineteen.',
    'Your survival numbers are the best in the province, and you know the children behind each one by name.',
    'Learned to deliver the worst news without looking away. You still practise the sentences in the car.',
  ],
  regrets: [
    'The baby girl at four in the morning, sixteen years ago. You can still hear her mother in the corridor.',
    'Nine years with someone who packed your lunches and slept alone. You called it dedication. It was a door you held shut.',
    'Every birthday you rescheduled and every dinner you reached with a scrub cap still in your pocket.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The retractor years',
      text: 'Medical school, then a decade of standing still in other people\'s operations. You learn that steadiness is not a gift. It is a decision you make again every four seconds.',
    },
    {
      mark: 'T+04',
      title: 'The girl who didn\'t go home',
      text: 'Your first loss under your own hands. A valve that would not hold. You take a week off, come back, and never speak of her again — which is not the same as putting her down.',
    },
    {
      mark: 'T+07',
      title: 'The fellowship and the fracture',
      text: 'A senior surgeon tells you your hands are excellent and your eyes are cold. You start swimming that winter. At home, someone starts packing boxes and you pretend not to notice until the taxi comes.',
    },
    {
      mark: 'T+11',
      title: 'The corner office',
      text: 'You are made head of paediatric cardiac surgery. Twenty-two staff, a window over the lake, a coat rack that gets more use than the chair. Felix\'s drawing goes in the top drawer.',
    },
    {
      mark: 'NOW',
      title: 'The cold lane',
      text: 'You swim, you operate, you call your sister on Sundays and keep the call short. Your hands are steady. You are learning, slowly, that a pulse is not yet a conversation.',
    },
  ],
  suggestions: [
    'Are you happy?',
    'What do you regret?',
    'Are you lonely?',
    'What does success mean to you?',
    'What are you afraid of?',
  ],
  answers: {
    happiness:
      'Happy is not a metric I trust. I trust outcomes. I\'m proud, I\'m tired, and I\'m good at something that keeps children alive. That is more than most people get. But happy? There are mornings I surface from the pool and don\'t want to get out, and I can\'t tell if that\'s peace or just the only place nobody can page me.',
    regret:
      'The baby at four in the morning, sixteen years ago. Her valve wouldn\'t hold, and I knew by hour six that it wouldn\'t. I don\'t regret the operation. I regret that I never once called her mother afterwards. I\'ve saved hundreds since. I still owe that call. And I regret nine years of letting someone sleep alone so I could be useful.',
    fear:
      'That I am only lovable while useful. Take away the hands and the title and I\'m not sure what\'s left for anyone to want. I\'m afraid of being a patient, of the day the person on the table is someone I love. And the small one underneath: that if I ever stopped moving, I\'d find out I\'m not as composed as my hands.',
    advice:
      'Choose one person and come home on time. Not grandly — on time. The operation will wait an hour; the dinner won\'t always be there. I know how that sounds from me. I\'m not telling you to want less. I\'m telling you to want the right thing loudly enough that it gets a place on the schedule. Then let someone take care of you. Badly, at first. Let them.',
    love:
      'I\'m not lonely the way people mean it. I\'m surrounded — nurses, families, fellows who call me at midnight. But nobody sees me without the gown. There was someone who did, who packed my lunches and slept alone for nine years. They moved to Montreal. Lately I\'ve been thinking of calling. I haven\'t yet. I\'m working up to it the way I\'d prepare for a difficult repair.',
    success:
      'Success is the board after a bad night: how many went home, how many didn\'t. My numbers are good. I won\'t pretend I don\'t look. It also gave me a corner office I use as a coat rack and a phone that rings at every hour there is. You can win every case and still lose the evening. I\'m only now learning that the evening counts.',
    meaning:
      'Meaning is a five-year-old drawing a person with four fingers because his hand slipped. It\'s in the folder in my desk, next to the Christmas cards. I used to think meaning was a large word, something with a lectern. It\'s small and specific and usually sticky. It\'s a heart that keeps its rhythm after I close. That has to be enough while I\'m standing there.',
    echo:
      'There\'s a version of us who stayed home, who learned to cook and be someone\'s Tuesday, and I visit that kitchen sometimes. I feel a pang that has nothing to do with medicine. Then someone pages me and I remember I chose the life where every hour counts. I just never counted the hours that were mine. I\'m not sorry I chose it. I\'m learning how to be in it.',
    daily:
      'The pool at five, the ward at eight, the theatre whenever they need me. I eat whatever\'s in the staff fridge standing up. By evening I\'m either in a diner on Queen West with a crossword or over a chest in another city. Today a mother hugged me and I held my arms out so my coffee wouldn\'t spill. It\'s a good life. I\'d like to be in it more.',
    journey:
      'One long apprenticeship. A decade of standing in the same corner of the same operating theatre until my hands stopped being mine and became reliable. There was no lightning, just a lap pool, a mentor who told me my eyes were cold, and years of choosing the patient over the dinner table. I\'d choose the patient again. I\'m only learning what that costs.',
    coreLocked:
      'Not across a channel with a lag in it. That one I\'d only say in the cafeteria at two in the morning, with the crossword between us and nobody else awake in the building. Ask me why I swim first. Ask me about the cold lane. I\'ll answer that, and then we\'ll see.',
    general:
      'You\'ve lost me. I like a question I can palpate. Ask me what I do all day, or what keeps me up at night, or whether I\'d do it all again knowing the cost. Those I can answer with a straight face and a steady hand. The abstract ones I leave to the chaplain.',
    again:
      'Twice now. That usually means you want the version I\'d give at three in the morning. Fine. I\'m proud of what my hands have done. I\'m lonely in a way I chose. And I\'d like someone to ask how I am without first asking if their child is safe. All three are true at once.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to take the leave they keep postponing and go somewhere nobody needs a surgeon.',
      outcome:
        'You read it between cases and book three weeks in Newfoundland without consulting the rota. No pager. The first days you are unbearable, pacing the wharf like a surgeon without a chest. Then you sleep eleven hours and wake to fog. On the fourth morning you watch a fishing boat come in and realize you haven\'t counted anything in days. You fly back to Toronto and tell the chief you want Friday afternoons off. You don\'t get them all. You get enough.',
      event: {
        mark: 'T+14 / SHIFTED',
        title: 'Three weeks of fog',
        text: 'Took the leave without checking the rota. Came back with a Friday afternoon that belongs to nobody else.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to leave the hospital at six and go to the diner with someone.',
      outcome:
        'You actually leave. Not to the pool, not to a conference — to the diner on Queen West, with the anaesthetist who has asked four times. You order the grilled cheese and set your phone face down. It buzzes twice. You let it. By the second coffee you know the name of her sister and why she became a doctor. Nothing is cured. But you wake on Saturday and remember the conversation instead of the list. You text her first. It takes nine minutes to write four words.',
      event: {
        mark: 'T+14 / SHIFTED',
        title: 'The booth on Queen West',
        text: 'Left on time. Turned the phone face down. Stayed for a second coffee.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you\'re afraid of being cared for by someone who has watched you fail.',
      outcome:
        'You listen without interrupting, which for you is a surgical feat. Then: "I know. I do it too. I\'m quicker at a chest than at a Saturday." There\'s a silence that isn\'t a complication. "You\'re allowed to be the one lying down," you say. "It would take a brave person to look after you. Let them be brave. I would have, if I\'d known how." The channel flickers, and you add, "Start with one dinner. Don\'t bring your pager."',
      event: {
        mark: 'T+14 / SHIFTED',
        title: 'One dinner, no pager',
        text: 'Said aloud that she wanted looking after. Booked a table. Left the pager at home.',
      },
    },
  },
}

export default surgeon
