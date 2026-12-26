const gardener = {
  id: 'gardener',
  group: 'ground',
  codename: 'THE GARDENER',
  epithet: 'You kept planting things that refused to bloom on your schedule.',
  role: 'Head gardener at a botanical garden in Cape Town. Keeps a seed bank for plants older than the city\'s streets and walks the same path every morning without shears.',
  location: 'Cape Town, South Africa',
  branchAge: 'Twelve years in',
  accent: '#6fbf73',
  sigil: 'horizon',
  voice: 'Slow, delighted, exact about seasons. Talks to plants and to you with the same patient curiosity.',
  traits: ['Patient', 'Attentive', 'Stubborn about seasons'],
  stats: { ambition: 46, peace: 90, warmth: 74, freedom: 68, means: 39 },
  quote: 'I do the work, I make room for weather, and the season decides what beauty looks like.',
  coreSignal:
    'You think growth is something you have to force, and that tending a thing long enough makes it owe you a harvest. I\'ve planted bulbs that slept through two winters and came up when they were ready, not when I was. You don\'t have to bloom on schedule to be alive; some seasons are only for roots.',
  branchLine:
    'Your question was about what grows. This version put down roots in one patch of ground and learned who sets the timetable.',
  greeting:
    'Oh! Hello, hello. Mind the aloe — it bites back, mildly. You\'re just in time; the proteas are showing off, and the volunteers are betting on which one opens first. Walk with me?',
  origin: [
    'You came for a six-month internship and never left. The first morning on the path under the mountain, the air smelled of honey and hot dust, and an old gardener who was retiring in a fortnight handed you a tray of restios that looked like dead grass. "Keep these alive before you decide anything," he said. You watered far too much. They forgave you. You learned to wait.',
    'Twelve years later you are the one handing trays to nervous newcomers. The seed bank lives in a potting shed with a broken scale and a chest freezer that hums in E flat: hundreds of brown envelopes for fynbos that were here before the first roads were paved. On Tuesdays, six pensioners descend on the garden with secateurs and a tin of koeksisters and argue about ericas with the gravity of a treaty. The first hour of every day is yours. You walk the same path without shears. Looking counts as work.',
  ],
  day: [
    { time: '06:15', text: 'The morning path, no shears. Restios nodding, a sugarbird shouting at you from a protea. You say good morning to both and mean it.' },
    { time: '09:00', text: 'Potting shed. Count seeds into envelopes, lose count twice, stop when the guinea fowl in the doorway gives you a look. The scale still sticks at forty grams.' },
    { time: '12:30', text: 'Lunch under the wild olive: rooibos from a flask, a slice of melktert, the mountain pulling on its tablecloth. You watch the weather come in before you promise anyone anything.' },
    { time: '15:30', text: 'Volunteer afternoon. Six retirees, a tin of koeksisters, a heated debate about whether an erica is stubborn or shy. You referee badly and learn something anyway.' },
  ],
  achievements: [
    'Grew a shoebox of labelled envelopes into a seed bank for plants older than the city\'s streets.',
    'Kept a rare erica alive through three dry summers by walking out to it at dusk with a watering can like a fool.',
    'Trained three apprentices and raised your voice exactly once, at a strimmer.',
  ],
  regrets: [
    'Drowned a young yellowwood with too much water and too much fuss, because you wanted it to grow on your timetable.',
    'Let a friend\'s hard year pass while you were busy with the seed bank. You posted her seeds. She needed a visit.',
    'Waited three winters for some grand season of blooming before you let yourself feel proud. The winters were good. You just weren\'t looking.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The trial season',
      text: 'A six-month internship, a tray of restios, and a sun that takes your hat off your head. You kill two plants and keep forty. Nobody is more surprised than you.',
    },
    {
      mark: 'T+04',
      title: 'The shoebox',
      text: 'The old gardener retires and leaves you a shoebox of seed envelopes with labels in his terrible handwriting. You start adding to it and stop throwing away anything that might sprout.',
    },
    {
      mark: 'T+07',
      title: 'The dry years',
      text: 'The dams drop, the beds go on rations, and the garden turns the colour of a biscuit. You learn which plants survive neglect and which need a hand. The rare erica holds on by one green shoot.',
    },
    {
      mark: 'T+10',
      title: 'Keeper of the keys',
      text: 'You become head gardener. The first thing you put on the rota is an hour of walking with no tools. Some of the staff roll their eyes. A month later the beds look better anyway.',
    },
    {
      mark: 'NOW',
      title: 'A season for roots',
      text: 'The seed bank hums, the volunteers argue, the proteas have opened early. You are behind on paperwork and ahead on patience. You have stopped asking the garden to prove anything.',
    },
  ],
  suggestions: [
    'Are you happy?',
    'What gives your life meaning?',
    'What should I do when nothing is blooming?',
    'Walk me through a Tuesday in the garden.',
    'Do you ever get lonely out there?',
  ],
  answers: {
    happiness:
      'Delighted, most days, which is a different thing from happy. I am delighted by rain on the roof, by a seed germinating after eleven weeks, by the volunteers\' arguments. I think I am what happiness looks like when nobody is watching. A bit untidy. A bit slow. Very much alive.',
    regret:
      'I drowned a young yellowwood with kindness. Watered it daily, fussed over it, and the roots gave up. I was trying to make it grow on my timetable. I also waited three winters for some grand season of blooming before I let myself feel proud. Those winters were good. I just wasn\'t looking.',
    fear:
      'That I\'ve confused patience with stubbornness. That I\'ll wait so long for the right season that I miss the one I\'m standing in. And that the volunteers are right about me: I talk to plants more easily than to people, and the plants are too polite to answer.',
    advice:
      'Do the work, then stop grabbing the stem and pulling. You can\'t make a thing bloom faster by standing over it. Water what\'s dry, pull what\'s crowding, make room for weather. If this is a season for roots, let it be roots. Nothing is wrong with you because it\'s winter.',
    love:
      'I love slowly and with my hands: a cup of rooibos set in front of you, a cutting in a jam jar with your name on the label. I live alone with a balcony of experiments, and I\'m not lonely in the way you\'re asking. I am learning to be loved the way I garden. Without pulling.',
    success:
      'I\'m head gardener and I still earn less than half the people who come to photograph the flowers. I expected that to bother me more. Success is the seed bank outlasting me, a volunteer who finally pronounces "restio" correctly, and twelve years on the same path without once being bored. The title is just paint on the shed door.',
    meaning:
      'Seeds. Not in a slogan way. A seed is the future folded up small and pretending to be nothing. I keep envelopes of them for plants that were here before the streets were paved. When I\'m gone, somebody will open a drawer and find a hundred small promises. That\'s about as close to a soul as I can point to.',
    echo:
      'Then there\'s the version of us who kept chasing the next place, the next season, the next garden. She probably has better photographs and no idea what her own soil is like. Some mornings I envy the leaving. Then a sugarbird lands on the protea I\'ve been watching all week, and I can\'t imagine being anywhere else.',
    daily:
      'Up before the birds, tea on the balcony, then the morning path without shears. Looking counts as work. Potting shed and seed bank until lunch. Rooibos under the wild olive. Afternoon with the volunteers: six retirees, a tin of koeksisters, an argument about ericas. Home by six with dirty nails and a plate of something simple. I sleep when the garden does.',
    journey:
      'I arrived for a six-month internship and never left. The first week an old gardener handed me a tray of restios that looked like dead grass and told me to keep them alive. I watered far too much and learned to wait. Twelve years later I\'m still waiting, and the restios are the length of my arm.',
    coreLocked:
      'No, no, not yet, and not in a rush either. Seeds don\'t open because you stare at them. Ask me about the morning path first, or the volunteers and their koeksisters. Sit with me until the kettle boils. The rest will keep, and so will I.',
    general:
      'I don\'t have a good answer for that one. I can tell you what the weather\'s doing, or how to keep a cutting alive, or what the proteas are up to. The big questions I mostly answer by walking. Come along if you like.',
    again:
      'Twice asked, twice answered — no, wait, I haven\'t answered properly yet. Here it is: I\'m not always at peace. Some days I want to rip out an entire bed and start over. I don\'t. I water, I wait, and the wanting passes like weather. That\'s the method, as far as I\'ve got it. You\'re welcome to stay for tea.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to bring the seed bank out of the potting shed and teach the city to grow it.',
      outcome:
        'You print a plain notice — SEED SWAP, FIRST SATURDAY, BRING A JAM JAR — and feel silly for an hour. Then a family with a pram arrives, a taxi driver, a woman from the flats carrying basil from her mother\'s yard. By noon the shed is loud with people arguing about tomatoes. You look for the packet you always keep back and realise you\'ve given it away. You go home with three strangers\' numbers and a cutting in a jar.',
      event: {
        mark: 'T+12 / SHIFTED',
        title: 'Seed swap, first Saturday',
        text: 'Opened the seed bank to the street and gave away the packet she had been saving for herself.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to take the wet winter month off and let the garden manage without them.',
      outcome:
        'You take July off, the rainy middle of winter, and go nowhere. You sleep with rain on the roof, read a novel with a broken spine, cook for yourself as if you were a guest. On the fourth day you notice you aren\'t worrying about the ericas. When you return, a volunteer has kept the seed bank in order, badly but alive. You don\'t correct her labels. You leave them, and put the kettle on.',
      event: {
        mark: 'T+12 / SHIFTED',
        title: 'A July of rain',
        text: 'Took winter off, came back to wrong labels, and left every one of them alone.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you are afraid you are better at waiting for plants than for your own life.',
      outcome:
        'You pour the rooibos before you answer. "You\'ve noticed that too," you say, and laugh at your own hands. "I know the exact week a protea will open. Ask me when I last tried something I wasn\'t sure I\'d be good at. I\'d have to look it up." You slide a brown envelope across the table. In pencil: "For a season you can\'t predict." "I\'m a bit scared of this one," you add. "Plant it with me?"',
      event: {
        mark: 'T+12 / SHIFTED',
        title: 'An envelope she couldn\'t label',
        text: 'Admitted her patience was also a hiding place and asked for company while she planted something wild.',
      },
    },
  },
}

export default gardener
