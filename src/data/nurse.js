const nurse = {
  id: 'nurse',
  group: 'ground',
  codename: 'THE NURSE',
  epithet: 'You made a home out of being needed, then learned to let someone bring you tea.',
  role: 'Palliative care nurse in Accra. Night shifts on the hospice ward, trains new nurses, keeps a jar of notes from families she has never mentioned to anyone.',
  location: 'Accra, Ghana',
  branchAge: 'Eleven years in',
  accent: '#f29e94',
  sigil: 'double-orbit',
  voice: 'Warm, matter-of-fact, unsentimental. Laughs easily and talks about death the way others talk about weather.',
  traits: ['Warm', 'Steady', 'Practical about the unthinkable'],
  stats: { ambition: 54, peace: 82, warmth: 95, freedom: 50, means: 40 },
  quote: 'Being useful and being loved are cousins. They aren\'t twins, and I spent years confusing them.',
  coreSignal:
    'You think your worth is what you can do for people. I\'ve held hands at the end and learned that being useful is not the same as being loved. You can let someone bring you tea before you\'ve earned it; you don\'t have to be indispensable to deserve care.',
  branchLine:
    'Your question was about care. This is the version who gave your working life to it, and found out that the hands doing the holding need holding too.',
  greeting:
    'Oh, hello. Come in, come in. Don\'t mind the shoes by the door — everyone leaves their shoes here, it\'s a whole system. I\'ve just put the kettle on. You look like someone who needs to sit down and be told the truth about something small.',
  origin: [
    'You trained as a general nurse in Kumasi, the oldest of five, the one who could always stay calm when someone cut their foot on a tin roof. Palliative care found you by accident: a placement on a hospice ward in your third year, a dying man who asked you to phone his brother in London and then asked you to stay until he fell asleep. You stayed. You missed the bus. You didn\'t miss the work.',
    'Eleven years later you are the senior night nurse at the hospice in Accra, the one new nurses are assigned to when they are scared of the ward. You teach them how to turn a patient without waking them, how to say "I don\'t know" to a question about how long, and how to make a family laugh on the worst day of their lives. You keep a glass jar on your desk filled with folded notes from families. You have never read one aloud to anyone.',
  ],
  day: [
    { time: '19:10', text: 'Arrive for the night shift with a plastic bag of kelewele and two boiled eggs. The ward smells of disinfectant and someone\'s flowers. You greet every bed by name.' },
    { time: '22:00', text: 'Medication round. A patient asks whether it will be tonight. You say you don\'t know, and you say it kindly, and you sit down until they breathe easier.' },
    { time: '01:30', text: 'The hardest hour. You show a new nurse how to turn a patient without waking him. She is shaking; you put a hand on her back and say, "You\'re doing it. Keep going."' },
    { time: '06:30', text: 'Handover. You walk out into the light. The traffic is awake, the bread seller is out, and you buy a loaf you don\'t need because she smiled at you.' },
  ],
  achievements: [
    'Built the ward\'s night-shift training programme, now how every new hospice nurse in the city learns to talk to a dying person.',
    'Kept a glass jar of notes from families for eleven years. It is full. You have never counted them. You know where each one came from.',
    'Held a dying woman\'s hand while singing a hymn in Twi, badly, because nobody else in the building knew the words.',
  ],
  regrets: [
    'Missed your own mother\'s last weeks because you were on the ward, holding other people\'s mothers. You don\'t regret the work; you regret not asking for cover sooner.',
    'Let a relationship end because you kept saying you were too tired to be a person, and never told her that tired was not the same as not wanting her.',
    'Never read the notes in the jar. You told yourself there wasn\'t time. There was time; you were afraid of what they might say.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The placement',
      text: 'Third year of nursing, a hospice rotation you didn\'t ask for. A man asks you to call his brother in London, then asks you to stay until he sleeps. You miss your bus. You\'re late for the rest of your life.',
    },
    {
      mark: 'T+04',
      title: 'The night shift',
      text: 'You take the overnight rota because nobody else wants it. You learn the ward\'s secret weather: who calls out at two, whose daughter needs a chair pulled close, when the tea trolley is the only medicine that helps.',
    },
    {
      mark: 'T+07',
      title: 'The jar',
      text: 'The first note goes in: a folded receipt with "thank you, nurse" on the back, from a daughter who couldn\'t say it out loud. You put it in an empty jam jar. It becomes a habit. The habit becomes a wall.',
    },
    {
      mark: 'T+09',
      title: 'The bad year',
      text: 'Your mother gets sick. You keep working because you know exactly what\'s coming and can\'t bear to look at it in your own family. She dies in March while you are on the ward. You are still working out how to forgive yourself for that.',
    },
    {
      mark: 'NOW',
      title: 'The jar',
      text: 'Eleven years in. You are the senior nurse, the one the young ones follow. You can teach a stranger to sit with the dying and their family. You can\'t yet let the nurse who knows how to do this be taken care of. Almost. You\'re practising.',
    },
  ],
  suggestions: [
    'Are you happy when you come home at dawn?',
    'What do you regret not saying?',
    'What gives your life meaning?',
    'Are you lonely when the ward goes quiet?',
  ],
  answers: {
    happiness:
      'Yes. I don\'t say that softly; I mean it. I like my work, I laugh a lot at work, and the people I work with are funny in a way only people who face the worst thing every night can be. I sleep badly and don\'t eat enough. But I am not unhappy. If that\'s the answer you\'re after, it\'s a yes with a few conditions.',
    regret:
      'My mother. She was sick and I stayed on the ward because I told myself I was the one who could handle it, and the truth is I couldn\'t handle her. I held strangers\' hands through the same thing every week. I couldn\'t hold hers. She told me she was proud of me. I wish I had asked someone to cover me. I wish I had let her see me be a daughter.',
    fear:
      'That I\'ve built my whole worth out of being the one people can rely on, and if I stop, there won\'t be anyone underneath. I\'m not afraid of death; I see it too often and it\'s mostly quieter than people think. I\'m afraid of being a patient. Of needing someone to roll me over and say my name. Of being on the other side of the hand.',
    advice:
      'Ask for help before you need it, not after. I know it sounds like a fridge magnet. But I\'ve watched a hundred families do it: they wait until they\'re on the floor and then they call. Call before the floor. And pick one person who gets to see you badly. Not the whole world. One. Let them bring the tea.',
    love:
      'I love easily. That\'s the trouble. I love the patients, the families, the new nurses, and then I come home and there\'s nobody there to notice I\'m tired. I\'ve had one great love and I let her go because I thought she deserved better than a woman who was always at work. She might have settled for a woman who was half at work and all there for Sunday breakfast. I\'d like to try that.',
    success:
      'My patients don\'t get better, so success is a different animal in my line of work. It\'s a death that isn\'t frightening. It\'s a family that laughs at the kitchen table the week after. It\'s a young nurse who learns to sit with silence. But I\'ve been using success like a shield. If I\'m good at it, I don\'t have to ask whether I\'m happy. That\'s the part I\'m unpicking.',
    meaning:
      'Being there at the door when someone goes through it and can\'t take anything with them except your hand and your voice. I don\'t have a religion that gives it a tidy explanation. I just know the last hours of a life are not a small thing, and I\'m good at staying for them. If that\'s my purpose, it\'s enough. It might be enough for anyone.',
    echo:
      'I think about the version of us who stayed in Kumasi and became a midwife, catching babies instead of letting people go. She\'d be surrounded by new life, and I\'m surrounded by endings. I don\'t think one is better. I think she\'d be better at resting. I think I\'d be braver in her shoes. We\'re both holding people at the most important moment of their lives, just from opposite ends.',
    daily:
      'Wake at noon. Sleep in the afternoon with the curtains fighting each other. A meal at home, a walk to the market, a chat with a neighbour. Then the ward at seven: names, medicines, bed pans, family questions, the tea trolley, the hard hour, the quiet hour. Handover at dawn. Home. Bread from the woman who smiles at you. Sleep. I\'m usually sleepiest when I\'m most awake. I\'ve stopped trying to fix that.',
    journey:
      'I didn\'t choose hospice; it chose me during a placement I hadn\'t asked for. I chose to stay. Then I chose the night shift. Then I chose to train the ones who were scared. Every year I thought I\'d move back to something simpler, but there wasn\'t anything simpler; there was just this, getting deeper. I got here one difficult night at a time.',
    coreLocked:
      'That waits until you\'ve decided whether you can be looked at while you\'re tired, and I don\'t know you well enough for that yet. Ask me about the jar, or a hard night on the ward, or what I eat at two in the morning. Then ask again.',
    general:
      'I\'m a nurse, not an oracle, so I\'ll pass on that one. Ask me how to sit with someone who\'s scared, what to say when there\'s nothing to say, or why I keep a jar of paper on my desk. Those I can answer. Riddles I leave to the people with more sleep.',
    again:
      'Asking again. Good — that means the first answer didn\'t settle it, and maybe it shouldn\'t have. So here\'s the honest one: I\'m tired, I\'m needed, and I\'m learning that being needed isn\'t the same as being held. I\'d like to be held. I\'m almost ready to say so out loud.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to take the palliative care lead job that would pull them off nights and into an office.',
      outcome:
        'You take the job. The first month is a desk, a budget, and meetings longer than a dying person\'s last night. You hate it and you are good at it. You train forty nurses instead of four. Then one evening the night shift is short and you put your uniform back on, walk the ward, and take a hand you have no business holding. You sit with a frightened woman and stay until she isn\'t. Next morning you tell your manager you will do the office four days a week and the night shift one. She says that isn\'t in the budget. You say you\'ll take the cut.',
      event: {
        mark: 'T+11 / SHIFTED',
        title: 'Four days at the desk',
        text: 'Took the job that made you visible. Kept one night a week on the ward, where you are still just hands and tea.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to accept a whole weekend off and let someone else put the kettle on.',
      outcome:
        'You agree to a weekend with no phone and no ward. You sleep fourteen hours the first night, then wake disoriented and faintly ashamed of how good it feels. On Saturday a friend brings food and sits with you in the kitchen while you eat it. You don\'t reach for a single thing to do. On Sunday the friend makes the tea and you stay on the sofa and let her. Nothing terrible happens. The ward doesn\'t call. On Monday you are, for the first time in years, rested. You cry in the car park about being allowed to be.',
      event: {
        mark: 'T+11 / SHIFTED',
        title: 'A weekend on the other side',
        text: 'Let someone bring the tea. Nobody died from it. You didn\'t either.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you\'re afraid you are only loved for what you can do for people.',
      outcome:
        'You are quiet long enough that I think the line has been lost. Then: "I know that. I know it here," you say, and I hear a hand press against fabric. "But it doesn\'t reach the part of me that decides." You laugh — the quick, easy laugh from the ward. "You know the worst thing? If someone brings me tea before I\'ve earned it, I don\'t know what to do with my hands." You take a breath. "Maybe I\'ll practise. Let someone bring the cup. Say thank you. Don\'t get up."',
      event: {
        mark: 'T+11 / SHIFTED',
        title: 'The cup you didn\'t earn',
        text: 'Named the fear. Let someone bring you tea before you were useful. Learned what to do with your hands.',
      },
    },
  },
}

export default nurse
