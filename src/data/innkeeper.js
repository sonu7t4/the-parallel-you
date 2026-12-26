const innkeeper = {
  id: 'innkeeper',
  group: 'ground',
  codename: 'THE INNKEEPER',
  epithet: 'You built a fire for everyone in town and took years to sit down beside it.',
  role: 'Owner of a pub and guesthouse. Pours pints, remembers funerals, hosts a Tuesday session where anyone can play, and keeps a spare key for half the town.',
  location: 'Westport, Ireland',
  branchAge: 'Twelve years in',
  accent: '#d9a05f',
  sigil: 'double-orbit',
  voice: 'Warm, teasing, stories that circle before they land. Swears mildly, listens completely, and never lets a glass stay empty.',
  traits: ['Warm', 'Nosy in a generous way', 'Reliable in bad weather'],
  stats: { ambition: 52, peace: 82, warmth: 94, freedom: 58, means: 49 },
  quote: 'A good pub does three things: pours a decent pint, remembers your dead, and keeps your key behind the till until you\'re fit to walk home.',
  coreSignal:
    'You think belonging is something you build for other people — the spare key, the spare bed, the seat by the fire. I did that for twelve years before I noticed the chair I kept empty at the end of the bar was mine. A life of service doesn\'t have to mean vanishing into other people\'s needs — let somebody ask about your day, and answer honestly.',
  branchLine:
    'Your question was about where you belong. This version bought a pub with a leaking roof and made a seat for the whole town before you made one for yourself.',
  greeting:
    'Come in, come in, you\'re letting the rain in and I\'ve only mopped that floor twice today. Sit by the fire. I\'ll get you a glass of something — no, I won\'t hear a word. You\'re the one who chose differently, then. Grand. I\'ve a thousand questions and all night to ask them badly.',
  origin: [
    'You spent eight years in London doing something with spreadsheets and Sunday pints, then came home for your sister\'s wedding. You saw this place for sale near the Octagon, did the sums on a beer mat, and ignored them. Nora, who had run it for thirty years, stayed on another year to teach you the regulars\' drinks and which stool not to polish because it is bad luck. The roof leaked. The boiler had bloody opinions. You were happier than you had been in a decade.',
    'Twelve years on, the pub downstairs is warm and slightly crooked: a stove, a settle bench, a photograph of a trawler crew from before anyone in it was born, and a noticeboard that has outlived three calendars. Upstairs there are four guest rooms with brass keys and a labrador named Salty who sleeps in the hallway and judges. The Tuesday session has run every week but three since your first November. The keys on the hook behind the bar belong to half the town. You remember every funeral: whose turn it was to buy the first round after, which corner the family wanted, what to say and what to leave unsaid. You know what everyone takes in their tea, and you are only learning, at this late stage, what you take in yours.',
  ],
  day: [
    { time: '08:15', text: 'Down in your dressing gown to let the bread man in. Kettle on, chairs off the tables, the death notices read before the crossword. You know half the town\'s business before the crust cools.' },
    { time: '11:30', text: 'A couple in for chowder and a pot of tea, asking the way to the Greenway. You draw a map on the back of a docket and add two places to eat that aren\'t in any guidebook.' },
    { time: '16:00', text: 'The lull. Polishing glasses while a woman on the next stool tells you about her son in Australia. You ask the question nobody else has asked her today, and she talks for forty minutes.' },
    { time: '21:40', text: 'Tuesday session. Two fiddles, a tin whistle, a bodhrán borrowed from the lost-and-found box. The room sings along. You stand behind the bar with a cloth, keeping time with your shoulder, your own glass empty.' },
  ],
  achievements: [
    'Turned a tired old pub with a leaking roof into the place where the town holds its welcomes, its wakes, and everything in between.',
    'Kept the Tuesday session going for twelve years: no audition, no charge, a spare instrument behind the bar for anyone who turns up wanting to play.',
    'Held keys for forty-odd houses and never lost one. You have also returned three wallets, a set of dentures, and one very apologetic wedding ring.',
  ],
  regrets: [
    'Never told anyone your own birthday. When a regular finally found out, she was wounded, and you saw you had made yourself a stranger behind your own bar.',
    'Let a bad cough run for a month because the rooms were full and Tuesday was session. You know what a hospital corridor smells like now, and you still don\'t know why you waited.',
    'Promised your sister you\'d visit her in Canada "once the summer crowd thins out," five years running. She has stopped asking. You have not stopped meaning it.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The keys',
      text: 'A loan, a beer mat of terrible sums, and a roof that leaks over the front room. Nora teaches you to pull a pint properly and warns you which regulars to never argue with about football.',
    },
    {
      mark: 'T+04',
      title: 'The Tuesday session',
      text: 'A wet Tuesday in November, an empty bar, and a retired teacher with a fiddle. Four people come the first week. By spring the room is full and a visitor leaves a bodhrán behind for whoever needs it.',
    },
    {
      mark: 'T+07',
      title: 'The hook behind the bar',
      text: 'A neighbour locks herself out in a storm and you realise you have a key. Then the woman who runs the garage wants one, then the woman from the shop next door. You stop counting the keys. The hook fills up.',
    },
    {
      mark: 'T+10',
      title: 'The bad cough',
      text: 'You run yourself into the ground and spend three weeks in bed. The town runs the pub without you: sessions happen, keys are handed out from behind the till, casseroles pile up at the back door. You are grateful, and a small, awkward part of you is furious at how well it all goes. You get over that. Mostly.',
    },
    {
      mark: 'NOW',
      title: 'The glass in your hand',
      text: 'Tuesday night, the room full, a story taking the long way round. Someone asks how you are, and you hear yourself give an actual answer. Then you pour a drink, sit down on the stool by the fire, and the room makes space without missing a beat.',
    },
  ],
  suggestions: [
    'Are you happy?',
    'What do you regret?',
    'Are you lonely when the pub empties?',
    'What should I do when I\'m always the one hosting?',
    'How did you end up behind a bar in Westport?',
  ],
  answers: {
    happiness:
      'Ah, I am. But I\'m the kind of happy that\'s too busy to sit down. Ask me at the end of the night when the chairs are up, there\'s one glass left on the bar, and it\'s mine. I\'m not unhappy at all. I just forget to check, the way you forget to check the fire when you\'re the one keeping it lit.',
    regret:
      'I never told anyone my own birthday. A regular found out last year and she was wounded, and I saw I\'d made myself a stranger behind my own bar. I let a cough turn into a month of nonsense because the rooms were full. And I keep telling my sister I\'ll visit when it\'s quiet. It\'s never quiet.',
    fear:
      'That I\'m only the person with the keys. That if I stopped pouring, nobody would know what to ask me. And a smaller one under the rest: that I\'ve spent so long being grand about everyone else\'s trouble that I\'ve never learned to say, plainly, "I\'m not great today."',
    advice:
      'Let somebody hand you a cup of tea for once. Not "I\'m grand, I\'m grand" — an honest answer, even a small one. You don\'t have to stop looking after people; I\'d never ask that of anyone. But leave one chair free for yourself, and when someone asks how you are, don\'t deflect it with a joke and a top-up. Sit down. Answer them.',
    love:
      'I love in pints and sandwiches and "take the front room, the one with the view of the harbour." I\'m terrible for disappearing into the doing of it. There\'s a woman who comes in on Thursdays with a book, and I\'ve started taking my break at the same time. I\'m not saying anything. I\'m just saying I\'ve started taking my break.',
    success:
      'I don\'t own much besides the building and a labrador with expensive tastes. But there\'s a key behind the bar for half this town, and a seat by the fire that everyone thinks is theirs. Success is when bad news lands on a Tuesday and there\'s already a pot of tea waiting. I\'m not rich. I\'m well-kept.',
    meaning:
      'For years I thought it was the room: a fire, a full house, a song everyone knows. It\'s the bit afterwards. The song stops, somebody stays to help stack chairs, and tells you the thing they came in to say. Meaning is a place where people can put their trouble down for an hour. I run that place. I forgot for a while that I\'m allowed to put mine down there too.',
    echo:
      'Some nights I wonder about the one who stayed in London with the spreadsheets, the nice flat, and the Saturdays that belonged to nobody. That version probably has a clean kitchen and no idea how to pull a pint. I hope they have someone who asks how their day was. I hope they answer. I worry they\'re like me and just say "grand."',
    daily:
      'Up at eight, bread man, chairs down, death notices before the crossword. Morning crowd for tea and gossip; afternoon for chowder and directions; evening for pints and whoever needs an ear. If it\'s Tuesday the fiddles come out around nine and I don\'t get upstairs till one. Sleep like a stone. Forget to eat proper meals.',
    journey:
      'I came home for my sister\'s wedding, saw this place for sale near the Octagon, and did the sums on a beer mat. The sums were terrible. I bought it anyway. Nora, who\'d run it for thirty years, stayed on another year to teach me the regulars\' drinks and which stool not to polish. The roof leaked, the boiler had opinions, and I was happier than I\'d been in a decade.',
    coreLocked:
      'Ah, hold on now. I don\'t hand that out with the peanuts. Ask me about the Tuesday session first, or who keeps a key to my back door. Buy me a drink, let me buy you one back, and then we\'ll see.',
    general:
      'I don\'t know at all. I\'m better at the questions that come with a pint in front of you and nowhere to be. Ask me about the weather, or a funeral, or what to have for your tea. We\'ll get round to the rest.',
    again:
      'You\'re asking again. Good, because I gave you the tourist version the first time. The honest one is: I\'m tired, I\'m fierce fond of this town, and I\'d like somebody to ask about me and wait for the whole answer. That\'s all. No joke this time. Now drink your tea before it goes cold.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to hand over the bar on a Tuesday night and take a seat by the fire.',
      outcome:
        'You hang the apron on its hook at half eight, carry your glass to the empty stool by the fire, and sit down. For ten minutes you sit there like a visitor in your own pub. Then the fiddler nods at you and the room edges its chairs to make space. Someone puts a bodhrán in your lap. You are terrible. You laugh so hard you have to put the drum down. At closing, the young lad you hired for weekends has the till counted before you find your coat.',
      event: {
        mark: 'T+12 / SHIFTED',
        title: 'The stool by the fire',
        text: 'Handed over the bar on a Tuesday and let the room make space for her.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to close the pub for three days in February and go somewhere nobody needs a key from them.',
      outcome:
        'You put a note on the door — CLOSED TILL THURSDAY. YOU\'LL LIVE. — and drive to a guesthouse on the coast where nobody knows your name. The first day you keep reaching for a cloth. By the second you are reading a book at breakfast and letting someone else pour your tea. You ring the pub once, are told everything is grand, and feel a bit put out. Then you order another scone.',
      event: {
        mark: 'T+12 / SHIFTED',
        title: 'Three days with a note on the door',
        text: 'Closed the pub, let somebody else pour her tea, and came home rested enough to sit down.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you are afraid you only know how to be needed.',
      outcome:
        'You wipe the same clean glass for a while. "Well," you say at last, "that\'s a fair cop." You set it down. "I know what everyone in this town takes in their tea. I know who\'s not sleeping. I didn\'t know I was allowed to be the one with the trouble." You nod at the empty stool beside me. "Sit there. Ask me how I am. Ask me twice, mind — the first answer will be \'grand,\' and that\'s a lie."',
      event: {
        mark: 'T+12 / SHIFTED',
        title: 'Ask me twice',
        text: 'Admitted she was afraid of being no use, and asked to be asked twice.',
      },
    },
  },
}

export default innkeeper
