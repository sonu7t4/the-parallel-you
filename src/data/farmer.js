const farmer = {
  id: 'farmer',
  group: 'ground',
  codename: 'THE FARMER',
  epithet: 'You stayed for the land and found a life that was yours anyway.',
  role: 'Third-generation farmer in Punjab. Grows wheat, keeps a seed library of old rice varieties, and farms alongside her father.',
  location: 'Punjab, India',
  branchAge: 'Fourteen years in',
  accent: '#a3c95c',
  sigil: 'orbit',
  voice: 'Grounded, plainspoken, dryly funny. Talks about weather and debt with the same calm.',
  traits: ['Patient', 'Practical', 'Stubborn as a monsoon'],
  stats: { ambition: 58, peace: 78, warmth: 74, freedom: 59, means: 45 },
  quote: 'You don\'t own land. You belong to it for a while, and it keeps notes.',
  coreSignal:
    'You think keeping the land is staying small. The farm is not a trap; it\'s a long conversation with weather, debt, and the dead. You don\'t owe your ancestors your whole life — you can love the land and still choose something that is yours alone.',
  branchLine:
    'Your question was about putting down roots. Here is the life that stayed — and found that staying can be a choice instead of a sentence.',
  greeting:
    'Sit, sit. Not on that charpai — it\'s been sleeping outside since March. There\'s tea, and there\'s an opinion about the weather, whether you wanted one or not. You look like you haven\'t stood in a field in years.',
  origin: [
    'You grew up between wheat fields and a tube well that broke every summer, the middle child of a family that measured years in harvests, not calendars. Your father is a third-generation farmer. Your grandfather was a third-generation farmer. Everyone assumed you would be the one to leave, and for a while you agreed: you studied botany in Chandigarh, had an offer from a seed company, and came home for one harvest to help after your mother\'s operation.',
    'That harvest was a bad one — rain in the wrong week, then a broker who quoted a price that made your father go quiet. You stayed to fix the books. Then you stayed to plant a test plot. Then you stayed because you found yourself saving the seeds nobody grows anymore, labelling them in your grandfather\'s old accounts book. Fourteen years later you run the farm with your father and a rotating cast of cousins, half of whom think you work too hard and half of whom are right.',
  ],
  day: [
    { time: '04:50', text: 'Up before the sky is anything. Chai in the courtyard while the dogs circle. By five you\'re in the field, because by ten the sun is a different kind of landlord.' },
    { time: '09:30', text: 'Water channels. You walk the rows with your father, who says little and points a lot. You argue about the sowing date and both pretend the other one won.' },
    { time: '13:00', text: 'Lunch under the neem tree: roti, buttermilk, and whatever gossip the cousins brought from the market. Someone mentions your old job in the city. You let it go by like a tractor you don\'t need to flag down.' },
    { time: '18:40', text: 'The seed library in the back room: clay pots, paper packets, a ledger of names like "old red," "the one that survives." You sort and label while the afternoon softens.' },
  ],
  achievements: [
    'Kept the farm solvent through three bad monsoons and one bank that wanted the land, by switching two fields to a hardier variety and haggling a broker down to a fair price.',
    'A seed library of forty-one old rice varieties, saved from relatives and neighbours, labelled and catalogued in a ledger. Two agricultural students visit every year to copy it.',
    'Taught your father to use a spreadsheet. He calls it "the computer\'s ledger," checks it every morning, and then checks the fields anyway.',
  ],
  regrets: [
    'Stayed away from your mother\'s last months because the sowing season wouldn\'t wait and she told you not to come. You still wonder whether she meant it.',
    'Let a college friend\'s letter sit unanswered for two years because you couldn\'t bring yourself to write "I\'m still here" yet.',
    'Assumed that because you chose the farm, you weren\'t allowed to complain about it.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The homecoming',
      text: 'You come home for one harvest after your mother\'s operation. The rain comes at the wrong time and the broker\'s price is an insult. You stay to fix the accounts.',
    },
    {
      mark: 'T+04',
      title: 'The first test plot',
      text: 'One acre, three old rice varieties the neighbours had given up on. You keep records like a scientist and get laughed at like a daughter. Two of the three out-yield the seed the shop sells.',
    },
    {
      mark: 'T+07',
      title: 'The seed library',
      text: 'Your grandfather\'s old accounts book becomes a seed ledger. Neighbours start bringing you packets from their own relatives. You begin to understand you are farming something other than grain.',
    },
    {
      mark: 'T+10',
      title: 'The bad year',
      text: 'A monsoon fails, the bank calls in a loan, your father\'s back gives out. You keep the farm by selling a field you loved and hating how sensible it was. The rest of the land never felt so much yours.',
    },
    {
      mark: 'NOW',
      title: 'The long conversation',
      text: 'Forty-one seed varieties, two shared tractors, and a father who still points at things he thinks you haven\'t noticed. The city job would have paid better. Some mornings you miss the idea of it. Then the light comes up over the fields, and you miss nothing at all.',
    },
  ],
  suggestions: [
    'Are you happy with the life you kept?',
    'What do you regret planting, or not planting?',
    'What should I do when the monsoon comes late?',
    'Do you think about the version of us who moved to the city?',
  ],
  answers: {
    happiness:
      'Happy isn\'t a word we use much here; we say the crop is good or the crop is bad. But yes, in my own way. I\'m tired in a way that comes from work, not from wondering what my life is for. I like who I am at four in the morning in a field. Not many people can say they like themselves at that hour. I\'ll take it.',
    regret:
      'My mother. She was sick for a year and told me not to leave the fields, and I listened because I agreed with her, or because it was easier to agree. The harvest that year was fine. I remember the yield. I don\'t remember the last conversation. That\'s the thing about a farm; it remembers for you, but not the right parts.',
    fear:
      'That the land will stop being enough and I\'ll have to sell another field, and another, and end up as someone who used to farm. And I\'m afraid of becoming hard. You work with weather and money long enough, and one day you notice you haven\'t been surprised by anything in a year. That scares me more than the bank.',
    advice:
      'Go and stand in the thing you\'re deciding about. Not in your head — with your feet on it. If it\'s a job, spend a day with someone who has it. If it\'s a person, spend a day with them doing something boring. You\'ll learn more from a Tuesday than a year of weighing pros and cons. The land taught me that. You can\'t argue with a field. You can only learn its habits.',
    love:
      'I don\'t say things well. I show up with a hot flask of tea and fix whatever\'s broken. My father and I have said maybe ten affectionate sentences to each other in thirty years, and I know exactly what he means when he leaves a glass of water on the ledge for me. I tried the other kind of love, in the city, in college. It was nice. But nobody there ever knew when I needed water.',
    success:
      'My cousin in Canada drives a car that costs more than my tractor. He thinks I\'m the brave one; I think he\'s the free one. Some days I agree with him. But success, for me, is the farm still being here in twenty years, the seed library copied by somebody younger, and my father able to say "we had a good year" without touching wood. That has to be enough, because I chose it.',
    meaning:
      'Keeping something alive that was here before me and might be here after. Not just the land: the seeds, the knowledge, the way my father knows which corner of a field floods first. I\'m not a museum. I\'m a hand passing something along. Some days it\'s a burden. Most days it\'s the most solid thing I know.',
    echo:
      'I think about the version of us who took the seed company job in Chandigarh. She has air conditioning and a salary and a boss who doesn\'t point at things. Her back doesn\'t hurt. Sometimes I picture her at a desk, looking out at a car park, and feel a pity that is probably unfair. Then I wonder if she pities me. We\'re probably both wrong about each other. That\'s the trouble with other lives.',
    daily:
      'Chai before dawn, then the fields until the sun gets serious. Walk the water channels with my father; we argue about sowing dates. Lunch under the tree, roti and buttermilk, a cousin telling me I work too hard. Afternoon in the seed room, sorting old varieties into paper packets. Evening accounts, a phone call from Canada, dinner, and out on the roof before bed to look at the sky and see what it plans to do to us tomorrow.',
    journey:
      'I got here by staying for a harvest. That\'s all. I kept finding reasons to stay a little longer — the accounts, then a test plot, then a seed library, then my father\'s back. I didn\'t have a calling. I had a series of small, decent reasons. One day I looked up and fourteen years had passed and I was somebody who farms. It grew the way a crop grows: mostly underground.',
    coreLocked:
      'That\'s not a thing you say across a line like this, and not before we\'ve walked a field together. Ask me about the bad year first, or the seeds, or what my mother said the last time I saw her. Ask me whether I ever think about leaving. Then we\'ll see.',
    general:
      'I don\'t know. I\'m a farmer; I\'m suspicious of big answers. Ask me about weather, debt, seeds, my father, or a meal I like. I\'m better with those. If you want philosophy, wait until the tea is finished and the evening has cooled down a little.',
    again:
      'You\'re still here. That\'s alright; people come back to the farm, too. So here\'s the rest: it wasn\'t a sacrifice. It was a choice I made over and over until it became a life. I love it, I\'m tired of it, and I\'d still choose it tomorrow. All three are true, and none of them cancels out.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to take the seed library and the old rice varieties to the agricultural university as a proper research collection.',
      outcome:
        'You load forty-one seed packets and your grandfather\'s ledger into the back of the jeep and drive to the university. The professor is polite in the way city people are polite to farmers, until she sees the labels. Within an hour she has three graduate students photographing every packet. A year later a paper is published with your name as a contributor, and a grant arrives for a proper seed bank. You are asked to sit on a panel. Your father tells you not to get a big head, then frames the paper and hangs it near the wheat sacks.',
      event: {
        mark: 'T+14 / SHIFTED',
        title: 'The ledger goes to the university',
        text: 'Carried the seed library into the city. It came back as research, funding, and a name on a paper.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to leave the farm with the cousins for a week and go somewhere with no fields.',
      outcome:
        'You take the train to the hills and spend five days in a guesthouse where the beds are too soft and the tea is too weak. For two of those days you keep looking for chores that aren\'t there. Then you sleep for eleven hours, walk to a viewpoint, and find yourself thinking about a seed variety that failed rather than the ones that worry you. You come back with a habit: one day off after sowing, one after harvest. Your father calls it a city idea. He also starts taking his day off.',
      event: {
        mark: 'T+14 / SHIFTED',
        title: 'Five days in the hills',
        text: 'Left the fields in good hands. Found a farmer is still a person when she isn\'t farming.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you\'re afraid the farm has become the only place you know how to be loved.',
      outcome:
        'You sit on the charpai with your tea going cold and look at the fields for a long time. "I think I stayed because the land was the one thing that couldn\'t leave," you say. "A crop fails and you try again next year. A person leaves and that\'s that." You turn the cup slowly. "But I\'ve made the farm into a person. It\'s easier to love than people because it doesn\'t want anything from me except everything." You laugh, dryly. "That\'s not a healthy thing to say about a field. I know."',
      event: {
        mark: 'T+14 / SHIFTED',
        title: 'A field is not a person',
        text: 'Said the thing you never say. Realised you can love the land without hiding in it.',
      },
    },
  },
}

export default farmer
