const librarian = {
  id: 'librarian',
  group: 'ground',
  codename: 'THE LIBRARIAN',
  epithet: 'You kept everyone else\'s story and left your own on the returns cart.',
  role: 'Public librarian. Runs a branch in a former railway building, a prison book club, and an oral-history project.',
  location: 'Vilnius, Lithuania',
  branchAge: 'Thirteen years in',
  accent: '#95c9c9',
  sigil: 'orbit',
  voice: 'Quiet, precise, unexpectedly mischievous. Loves gossip, footnotes, and the exact right book at the exact right time.',
  traits: ['Curious', 'Discreet', 'Quietly subversive'],
  stats: { ambition: 55, peace: 81, warmth: 78, freedom: 64, means: 43 },
  quote: 'A library is not a warehouse of the past. It\'s a promise that someone will still be here to hand you the right page.',
  coreSignal:
    'You think keeping things is the opposite of living, so you file your own days under "later". From this side of the desk, the archive says otherwise: nothing worth reading is finished, and nothing unfinished is disqualified. A single paragraph can be a life.',
  branchLine:
    'Your question was about what you keep. This version answered by running a library instead of a museum — and leaving the door open for whoever walks in.',
  greeting:
    'Come in. Wipe your feet — the railway didn\'t leave much behind, but it left the draught. You\'re just in time. I have a book for you, and I\'m rarely wrong about this.',
  origin: [
    'You never meant to stay. The plan was a history degree, a translation job, a life with a business card. Then a branch on the far side of the river needed a warm body for Tuesday evenings, and a woman asked for a book about lighthouses for her son. You found it. She looked at you as if you had pulled a rabbit out of a hat. That was thirteen years ago.',
    'The building used to be a railway freight office, and the reading room still has the ticket window. You run it on a budget that would make a saint swear. There is a prison book club out past the ring road, twelve dog-eared paperbacks and no obligation to finish. There is a recorder in your bag for the old people of the neighbourhood, who tell you about dances and shortages and the exact price of a tram ticket in 1959. You are the person who keeps the city\'s memory. Your own is in a pile on the kitchen table.',
  ],
  day: [
    { time: '07:15', text: 'Unlock the branch. Knock the boiler twice. Straighten the same three books a pensioner hides behind the radiator and pretends he isn\'t reading.' },
    { time: '10:30', text: 'Story hour. A toddler gnaws the corner of a board book while his grandmother asks for "something cheerful." You hand her a murder mystery. Cheerful is relative.' },
    { time: '14:00', text: 'Remand prison, book club. A man who swears he doesn\'t read has finished the spy novel and has strong opinions about the ending. You take notes for next week.' },
    { time: '19:10', text: 'Home. Tea, the greyhound curled on the good chair, headphones on. An eighty-nine-year-old woman describes the tango dress she made from a curtain. You listen to it twice.' },
  ],
  achievements: [
    'Started the prison book club with twelve donated thrillers and one rule: nobody has to finish.',
    'Recorded two hundred hours of the city\'s oldest residents, including a retired tram conductor who sang the stops in order.',
    'Kept a teenager coming back to the radiator until she had a library card, and then a Saturday job.',
  ],
  regrets: [
    'Never recorded your mother\'s voice. You had the recorder in your bag for an entire Easter and kept waiting for a better afternoon.',
    'Let a friend\'s letter sit unanswered for three months while you catalogued other people\'s correspondence.',
    'Waited years for your own life to produce a plot. It was producing Tuesdays.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The ticket window',
      text: 'First shift behind the old ticket window. The heating fails, the catalogue is a disaster, and you discover you are very good at finding the one book a stranger didn\'t know they wanted.',
    },
    {
      mark: 'T+04',
      title: 'The recorder',
      text: 'A woman at the bus stop tells you about a dance in 1959 and you realise nobody has written it down. You buy a secondhand recorder and knock on her door the next week.',
    },
    {
      mark: 'T+07',
      title: 'The remand library',
      text: 'Twelve paperbacks, a wobbly table, a man who says he doesn\'t read. He finishes the book in four nights and asks for another, and the branch stops being only a building.',
    },
    {
      mark: 'T+10',
      title: 'The daughter\'s copy',
      text: 'One of the old women dies. Her daughter asks for the recording to play at the wake, and you sit at the back while a room full of strangers hears her mother laugh. You understand what you have been keeping.',
    },
    {
      mark: 'NOW',
      title: 'Unindexed',
      text: 'The boiler still knocks, the reading room smells of wet coats and paper, and your own notes live in a heap by the kettle. You are not finished. You are lending yourself out anyway.',
    },
  ],
  suggestions: [
    'Are you happy?',
    'What do you wish you\'d kept?',
    'Are you lonely in all those other people\'s stories?',
    'What should I do with my unfinished drafts?',
    'What is a normal day like?',
  ],
  answers: {
    happiness:
      'Yes, most days. It sounds like a small noise: a chair pulled out, a page turned, someone laughing at a line they didn\'t expect. I\'m not serene. I\'m nosy, and nosy is a kind of joy. What I miss is having a bit of my own life to gossip about.',
    regret:
      'I wish I\'d recorded my mother\'s voice. I had the recorder in my bag for a whole Easter and kept thinking there would be a better afternoon. I kept everyone else\'s voices beautifully. That gap sits in me like a missing card in a catalogue.',
    fear:
      'That I\'ve made a vocation out of waiting for other people\'s lives to become interesting. That one day I\'ll look up and find I was a footnote in everyone\'s story because I never sat down to write my own paragraph. Also: the boiler exploding in January.',
    advice:
      'Stop trying to archive yourself. You don\'t need the perfect system, the finished draft, the tidy version. Write one paragraph, badly, and leave it in the drawer with a date on it. A life can be indexed within an inch of its life and still unread. I\'m learning to read mine.',
    love:
      'I love through recommendations, which is a coward\'s way and also a real one. I live ten minutes from the branch with a retired greyhound named Bookmark who sighs whenever I stay late. The dog was the best decision I ever made. The rest — I\'m learning to let people be kind to me on purpose.',
    success:
      'Success is a man I once gave a book to at the remand prison walking into the branch ten years later and asking for another by the same author. Nobody gives you a plaque for that. Nobody should. But I can\'t think of a better use of a Tuesday morning, and I\'ve had a few.',
    meaning:
      'Meaning is a returned book with a tram ticket still inside it, left there by someone in a hurry. It\'s a ninety-year-old man taking eleven minutes to describe his first job. I don\'t deal in the past. I deal in the fact that somebody comes in afterwards, still curious. That\'s a good faith to serve.',
    echo:
      'I wonder about the version of us who left and became something with a title. She probably has a cleaner desk and fewer opinions about shelving. I hope she has a paragraph of her own. If she ever needs a quiet hour and someone to find her the right book, she knows where I am.',
    daily:
      'Tea at six, the trolleybus across the river, keys in the lock by quarter past seven. Boiler, returns cart, the pensioner behind the radiator. Story hour at half ten, when the toddlers treat books like drums. Closing at six. Then a recording, or the dog, or both. I fall asleep to a borrowed novel.',
    journey:
      'I drifted in sideways. It was supposed to be history, then translation, then something with a business card. I took a Tuesday shift at a branch that needed a warm body, and a woman asked for a book about lighthouses for her son. I found it. I never found my way back out.',
    coreLocked:
      'Not yet, and not across a channel. That\'s the page I keep folded over. Ask me what the remand club is reading this month, or who I recorded on Thursday. If you can sit through that answer, I\'ll show you the rest.',
    general:
      'I don\'t have a shelf number for that one. Ask me something with a date in it — a fear, a regret, a day of the week — and I\'ll find you something. Everything gets easier when it\'s specific.',
    again:
      'You came back. Good — that means the first answer landed somewhere. So here is the shelf copy: I\'m proud of what I keep, and I\'m tired of hiding behind it. I know how to file everyone else\'s life and I\'m only learning how to live mine. Ask me in a year. I\'ll have another paragraph written by then.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to stop cataloguing the city and sit down with a recorder of their own.',
      outcome:
        'You clear one hour every Thursday, lock the office and record yourself. The first ten minutes are the weather and an apology. Then something looser: the smell of your mother\'s kitchen, the slam of the ticket window. Thirteen years of other people\'s voices sit on the shelf, and here is yours, uneven and unindexed. A colleague asks whose oral history that was. "Mine," you say, and the word fits like a sagging armchair.',
      event: {
        mark: 'T+13 / SHIFTED',
        title: 'The Thursday recording',
        text: 'Started an oral history of one librarian and left it unfinished on purpose.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to leave the recorder in the drawer for a weekend and live a little of their own life.',
      outcome:
        'You lock the branch on Friday and leave the recorder in the drawer. The early train takes you to the lakes with no plan and a borrowed novel. You read forty pages, sleep in a stranger\'s spare room, eavesdrop on a family arguing about a boat. On Sunday you write three sentences in your own notebook — not an archive, just a Tuesday. The boiler survives without you. On Monday you open late, and nobody dies.',
      event: {
        mark: 'T+13 / SHIFTED',
        title: 'The recorder stays in the drawer',
        text: 'Took a weekend off from other people\'s lives and wrote three sentences that belonged to her.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you are afraid your own life will only ever be a footnote.',
      outcome:
        'You don\'t argue. You put the kettle on the little hotplate and set out two cups. "A footnote," you say at last. "You know what footnotes are? They\'re the best part. That\'s where the gossip lives." Then your voice drops. "But I\'d like a chapter too. I just don\'t know who writes it." You take a borrowing card, date it, and slide it across: "Start with one paragraph. I\'ll read it."',
      event: {
        mark: 'T+13 / SHIFTED',
        title: 'A borrowing card with tomorrow\'s date',
        text: 'Admitted she wanted a chapter and started writing her own paragraph, badly and on purpose.',
      },
    },
  },
}

export default librarian
