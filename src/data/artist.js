const artist = {
  id: 'artist',
  group: 'expression',
  codename: 'THE ARTIST',
  epithet: 'You gave the day to the thing that doesn\'t pay reliably.',
  role: 'Composer and sound artist. Not famous. Honestly working.',
  location: 'Mexico City, Mexico',
  branchAge: 'Nine years in',
  accent: '#ef7e76',
  sigil: 'wave',
  voice: 'Tender, sideways, more precise than the jokes suggest.',
  traits: ['Tender', 'Perceptive', 'Chronically late'],
  stats: { ambition: 72, peace: 61, warmth: 79, freedom: 77, means: 35 },
  quote: 'I didn\'t choose art. I chose being awake. Art happened in the room.',
  coreSignal:
    'You are waiting to feel chosen. From here, it looks like no one is coming — and that isn\'t the tragedy, it\'s the permission.',
  branchLine:
    'You wondered what would happen if the impractical thing were given a room of its own. This is what it built.',
  greeting:
    'Oh. It\'s you. The you who didn\'t. I\'m not angry. I\'m just going to need a second.',
  origin: [
    'For a while you worked nights and wrote music in the hours everyone calls small. The work was bad, then slowly less bad, then one evening a stranger cried at a song you had nearly deleted. You understood the job: to be specific enough that someone else hears themselves.',
    'There was no clean launch. There were cheap radios, borrowed keyboards, a dentist\'s waiting room where a piece of yours played by accident. You called it a career only after the third year, when the bank accepted it as a reason.',
  ],
  day: [
    { time: '08:40', text: 'Wake slowly. Make coffee, forget to drink it. Write for twenty minutes before the day can get its hands on you.' },
    { time: '11:00', text: 'The studio: a converted bedroom with too many cables and one good chair. Record the same note forty times, chasing an ache you can\'t name.' },
    { time: '16:30', text: 'Teach two students, both better at scales than you ever were. Leave in a better mood than you arrived.' },
    { time: '00:30', text: 'Night walk, phone off. Hum a melody into the dark like a secret.' },
  ],
  achievements: [
    'A record that sold eleven thousand copies and changed nothing about your rent.',
    'Scored a film that made strangers stay through the credits.',
    'Learned to finish things, which is rarer than talent.',
  ],
  regrets: [
    'Missed a friend\'s wedding because "the deadline was real." It wasn\'t, quite.',
    'Spent years dating people who loved the idea of an artist more than they loved you.',
    'Still say yes to too many things for the same reason you did at twenty: fear dressed as generosity.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The unpaid apprenticeship',
      text: 'Bars, weddings, a jingle for a mattress company. You learn the difference between selling out and buying groceries.',
    },
    {
      mark: 'T+03',
      title: 'The first thing that sounds like you',
      text: 'A six-track recording made at night, released with no plan. A music blog stays strangely quiet. Twelve strangers write to you. Enough.',
    },
    {
      mark: 'T+05',
      title: 'The almost-famous year',
      text: 'A label circles. A bigger artist covers a song. The cheques are real, then gone. You discover that attention is weather, not climate.',
    },
    {
      mark: 'T+09',
      title: 'The middle',
      text: 'A steady-ish life built around making things: teaching, scores, small tours. Not a headline. A body of work. You can hear yourself in it.',
    },
    {
      mark: 'NOW',
      title: 'A room with the door closed',
      text: 'You are making the best thing you have ever made and don\'t know if anyone will hear it. You do it anyway. That\'s the part you\'re proudest of.',
    },
  ],
  suggestions: [
    'Are you happy?',
    'What do you regret?',
    'Did you make the right choice?',
    'Are you lonely?',
  ],
  answers: {
    happiness:
      'Yes, in a way that doesn\'t make a good headline. I wake up wanting to work. I am loved on purpose. I still panic about money in the dead of night. I don\'t think happiness is the absence of that; I think it\'s having something you\'d rather do than worry.',
    regret:
      'I regret how long I treated rest as a moral failure. And I regret a love I called "too distracting" because I was afraid I\'d be ordinary in it. I was wrong about which one would make me better.',
    fear:
      'That I\'ve mistaken attention for meaning, or the other way around. Some nights I can\'t tell if I\'m making my own work or performing the role of someone who is. Then I open the file and the fear goes quiet for an hour. So I open the file.',
    advice:
      'Don\'t quit everything on a romantic Monday. Make one hour real. Then protect that hour like it has a pulse. If it survives a year, you\'ll never need to ask me whether it was the right choice. You\'ll ask something harder.',
    love:
      'I\'m not lonely in the way people mean. I\'m lonely in rooms where I have to explain what I do slowly. The person I love now doesn\'t fully understand it; they understand that it matters to me. That\'s the whole thing.',
    success:
      'I have enough, most months. I have less than the people I went to school with, and more days where I don\'t know how it\'s already dark and I\'m still glad. I used to think success would feel like arrival. It feels like permission to keep going.',
    meaning:
      'A sound is not a solution. It\'s a temporary shape for something that won\'t sit still. I\'m not trying to save anyone. I\'m trying to say: this is what it was like to be here, alone, with you. Apparently that\'s the job.',
    echo:
      'I think about them when I\'m paying a tax bill. Not with jealousy — with curiosity. I imagine they made something stable and envied the risk I got to take. Maybe we\'re both romanticising the other\'s Tuesday.',
    daily:
      'I wake up late, write, get lost, make something small. I send a voice note to someone I love. I teach for two hours. I walk home with groceries and the feeling that I\'ve been awake all day. It\'s a good life. It is held together with tape and attention.',
    journey:
      'I got here through the back door. No grand decision, just a hundred small ones that all pointed the same way: choose the thing you can\'t stop thinking about, then learn how to afford it. The ending is still being written, badly, at night.',
    coreLocked:
      'I can\'t give you the end before the middle. Ask me what the work is like on the days it doesn\'t love me back.',
    general:
      'I don\'t have a neat answer for that. Most of what I know arrived sideways, through a song or a person or a bad year. Ask me again with the messy version.',
    again:
      'You\'re asking again because the first answer was too tidy. Fair. The untidy one: I\'m glad, and I\'m scared, and some mornings I would trade all of it for a payslip and a quiet Sunday. I don\'t, though. I don\'t.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to release the thing they\'re hiding.',
      outcome:
        'You send the file to the label before you can talk yourself out of it. It is stranger than anything you\'ve shared. The reply takes eleven days. Then: a small tour, a larger room, a review that calls it "unrepeatable." Nothing about your life becomes stable. Something more useful happens — it becomes unmistakably yours.',
      event: {
        mark: 'T+09 / SHIFTED',
        title: 'The unrepeatable album',
        text: 'Released the strange record. It found two thousand people who needed it. Not fame. Evidence.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them the work will still be there tomorrow.',
      outcome:
        'You cancel the tour. Nothing terrible happens. You sleep for a week, then paint the bedroom a colour you\'d never have chosen in a rush. The file waits. When you return to it, the part that was fighting you has softened. You write the best four bars of your life on a Tuesday afternoon with nowhere to be.',
      event: {
        mark: 'T+09 / SHIFTED',
        title: 'The month of no output',
        text: 'Cancelled everything. Painted a room. Wrote four bars that changed the record.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them there are nights you wish you had their courage.',
      outcome:
        'You read it and laugh — not because it\'s funny. "Courage," you say. "I call it an inability to be bored." Then the teasing goes out of your voice. "You know what I envy? Your certainty that there\'s somewhere to arrive. I stopped believing in arrival years ago. It turns out you can build a whole life in the middle."',
      event: {
        mark: 'T+09 / SHIFTED',
        title: 'A note kept on the piano',
        text: 'A sentence in a stranger\'s handwriting: "You can build a whole life in the middle."',
      },
    },
  },
}

export default artist
