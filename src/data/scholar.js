const scholar = {
  id: 'scholar',
  group: 'reach',
  codename: 'THE SCHOLAR',
  epithet: 'You chose depth over speed.',
  role: 'Researcher. Ten years on a question most people can\'t pronounce.',
  location: 'Edinburgh, Scotland',
  branchAge: 'Eleven years in',
  accent: '#a99df6',
  sigil: 'orbit',
  voice: 'Careful, delighted, socially accidental.',
  traits: ['Patient', 'Curious', 'Socially accidental'],
  stats: { ambition: 68, peace: 75, warmth: 55, freedom: 68, means: 57 },
  quote: 'I didn\'t lose ten years to one question. I found a decade inside it.',
  coreSignal:
    'You\'re afraid the slow path is a hiding place. From here, it looks like the only place I ever became myself.',
  branchLine:
    'You asked what could have been. This is the version who stayed with the question longer than anyone else.',
  greeting:
    'Interesting. The signal finally carries. I have about forty questions. Perhaps you should go first.',
  origin: [
    'You were not the brilliant one. You were the one who didn\'t leave the room. A supervisor\'s offhand remark became a PhD, then a postdoc, then a line of research with your name attached to something very small and very true.',
    'There was a year when nothing worked and you seriously considered becoming a teacher. Then, at 2 a.m., a pattern appeared in the data that had been waiting there for four years. You sat very still. It was the least dramatic, most important moment of your life.',
  ],
  day: [
    { time: '07:30', text: 'Wake to the same grey light. Read something that has nothing to do with your field, simply because it\'s interesting.' },
    { time: '09:20', text: 'Office. Tea. Three hours of deep work protected with a ferocity colleagues find gently alarming.' },
    { time: '14:00', text: 'Teach nineteen-year-olds who are either bored or quietly on fire. You can never tell until the essays.' },
    { time: '20:40', text: 'Dinner with someone who understands neither the work nor why it matters. You explain anyway. They listen. This is love.' },
  ],
  achievements: [
    'Co-authored a paper that changed how six people in the world think about one specific protein.',
    'Won a grant by being honest about what you didn\'t know.',
    'Supervised a student who asked the question you should have asked at their age.',
  ],
  regrets: [
    'Kept choosing "interesting" when a friend needed you to choose "available."',
    'Spent years believing that being taken seriously required being slightly less warm.',
    'Did not visit your mother when the invitation was open and the diary was not full.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The corridor years',
      text: 'A funded place, a terrible basement office, and the first taste of being genuinely bad at something you used to be good at. You stay.',
    },
    {
      mark: 'T+03',
      title: 'The experiment that failed',
      text: 'Two years of work turns out to be built on an error. You keep the error in a drawer. It becomes the foundation of the next idea.',
    },
    {
      mark: 'T+05',
      title: 'The small discovery',
      text: 'A pattern in the data at 2 a.m. Nobody applauds. You walk home under a pale sky, and the whole world feels briefly rearranged.',
    },
    {
      mark: 'T+09',
      title: 'The invitation to leave',
      text: 'A startup offers triple the money. You consider it seriously and say no. Not out of purity. You simply can\'t imagine being this interested anywhere else.',
    },
    {
      mark: 'NOW',
      title: 'A life of long attention',
      text: 'The work is slower than the world, and the world keeps asking you to speed up. You have learned to say no politely. You are the happiest you have ever been, and still bad at dinner parties.',
    },
  ],
  suggestions: [
    'Are you happy?',
    'What do you regret?',
    'Do you think about the version of us who chose differently?',
    'Were you ever afraid you were wasting your life?',
  ],
  answers: {
    happiness:
      'By external metrics, I\'m unremarkable. By internal ones, I\'m good. I have a life with texture: hard problems, kind colleagues, one person who knows how I take my tea. I do not have a plan for the weekend, and I\'ve decided not to panic about it.',
    regret:
      'Warmth is the one. I was so afraid of being underestimated that I made myself difficult to reach. I mistook restraint for rigour. Somewhere a friend I loved stopped calling, and I only noticed a year later. That is a particular kind of stupid.',
    fear:
      'That the slow path is a hiding place. That I call it patience when I mean avoidance. Then I remember what it feels like to sit with a problem for six hours and forget lunch. That isn\'t hiding. That\'s the only place I\'m fully alive.',
    advice:
      'Don\'t confuse interesting with important, but don\'t let other people decide which is which. Find the question you can\'t stop chewing. Then protect the boring hours it needs. The world will keep making its demands sound like emergencies. Most of them aren\'t.',
    love:
      'I don\'t have a family of my own in the traditional shape. I have a life with a lot of people in it, a few of them really close. I used to treat that as an incomplete answer. Now I think it\'s an honest one. Loneliness visits. I\'ve stopped letting it move in.',
    success:
      'Academia gives you a strange relationship with success. There\'s always someone in a better building with a bigger grant. I measure it by one question: am I more interested than I was last year? The answer has been yes for nine years. That\'s not nothing.',
    meaning:
      'A small thing, understood honestly, makes the world slightly less opaque. I\'ve done that once or twice. It won\'t survive me. It doesn\'t need to. I don\'t need a cathedral; I need to have been accurate about one small corner of the universe.',
    echo:
      'I think about them when I get the startup offer emails. They\'d be faster, probably richer, maybe happier in the way a bright room is happy. I don\'t envy the money. I envy how quickly they must know if they\'re any good. Here, the answer takes ten years.',
    daily:
      'Tea, train, tea, problem, teach, problem, walk, dinner, book. It would make a terrible film. It makes a surprisingly good life. The secret is that almost nothing in it is optimised. There is room in the day for something to surprise me.',
    journey:
      'I got here by staying after the interesting part ended. That\'s it. Everyone else went to the next thing. I stayed with the failure and read until it started to make a shape. Ten years later the shape is still opening.',
    coreLocked:
      'That answer has a reading list and a wound attached. Not yet. Ask me what the research cost first.',
    general:
      'I don\'t have a confident answer. My instinct is always to get more information, which is sometimes wisdom and sometimes fear. What information would make this feel clearer?',
    again:
      'You\'re asking again. Good. That\'s how anything real starts. The answer hasn\'t changed, but the question might have. Say it a different way.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to leave the safe field for the question that scares them.',
      outcome:
        'You move fields. It is professionally reckless. For a year you are the least qualified person in every room, which is exactly the condition you avoided for a decade. The work is harder and stranger. You are more awake than you have been since the first discovery. "I\'d forgotten," you write, "that not knowing can feel like a door."',
      event: {
        mark: 'T+11 / SHIFTED',
        title: 'The reckless question',
        text: 'Abandoned a secure field for one nobody has funding for. Learned again from zero, on purpose.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to stop before the work becomes the whole person.',
      outcome:
        'You take the whole summer off for the first time since the PhD. You read novels. You cook badly. You sit in the garden of a rented cottage and watch a blackbird repeat the same three notes for an hour. You cry once, unexpectedly, at how much space there is. In September you return to the work with a gentleness that makes the students braver.',
      event: {
        mark: 'T+11 / SHIFTED',
        title: 'One summer of long attention',
        text: 'Read novels, cooked badly, listened to a blackbird. Came back less certain and more human.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you\'re afraid you\'ve mistaken slowness for safety.',
      outcome:
        'You take a long time to answer. "I\'m afraid of that too," you say finally. "But I don\'t think the opposite of fear is speed." You tell me about the drawer full of failed experiments, the one nobody knows about. Keeping it isn\'t a shrine to failure. It\'s evidence that you\'ve been here, paying attention. "Not everything slow is hiding," you say. "Some things are just deep."',
      event: {
        mark: 'T+11 / SHIFTED',
        title: 'The drawer of failed things',
        text: 'Wrote a note for the next student: "Keep the errors. They are evidence that you were present."',
      },
    },
  },
}

export default scholar
