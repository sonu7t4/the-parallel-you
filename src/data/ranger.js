const ranger = {
  id: 'ranger',
  group: 'ground',
  codename: 'THE RANGER',
  epithet: 'You went south to owe nothing to anyone. The mountain had other plans.',
  role: 'National-park ranger and mountain rescuer. Walks the same trails every season, tracks pumas, and has carried four people off a mountain she loves more than most rooms.',
  location: 'Patagonia, Chile',
  branchAge: 'Eleven years in',
  accent: '#7fae8f',
  sigil: 'compass',
  voice: 'Quiet, dry, grounded. Long pauses; speaks with the authority of someone who checks the weather before making a promise.',
  traits: ['Self-reliant', 'Watchful', 'Quietly warm'],
  stats: { ambition: 49, peace: 88, warmth: 62, freedom: 86, means: 37 },
  quote: 'The mountain doesn\'t care what I promised. I check the weather anyway, and then I go.',
  coreSignal:
    'You think freedom means belonging to no one and no place. I belong to a mountain, and it asks things of me every single day — solitude is not the same as independence, and needing people is not a leash. You can come down off the mountain and still be free.',
  branchLine:
    'Your question was about freedom. This version went as far south as the roads go and found out what you were willing to belong to.',
  greeting:
    '... You\'re here. Good. We can talk, but we walk while we do; the weather turns at four. Stay behind me on the scree, and if I go quiet, it\'s because I\'m listening.',
  origin: [
    'You came south at twenty-four with a pack, three months of savings, and a plan to owe nothing to anybody. The park was short-staffed and the ranger at the gate asked if you could fix a snowshoe binding. You could. By the end of the season she had taught you to read the weather coming off the ice field, and by winter you were the one checking the fuel drums. You meant to stay three months. The road out gets harder to bother with every year.',
    'Now you walk the same trails every season, repair what the wind unties, and follow pumas by their tracks, scat, and the long silences they leave behind. In summer you are trail crew; in winter, rescue. You have carried four people off the mountain, and you remember the weight of each one, and what they apologised for. You live in a cabin two hours from town with a squat iron stove that draws badly and a radio that never quite sleeps. There is a vet in the village who cooks on Thursdays. You bring the wine. Neither of you has named it, and you are learning that is allowed.',
  ],
  day: [
    { time: '06:20', text: 'Coffee on the little stove. Radio check, weather report, wind like a hand against the window. You write the forecast in a notebook before you decide how to feel about the day.' },
    { time: '08:30', text: 'Trail check on the east side. A guanaco looks at you as if you owe it money. You tighten a loose marker post and keep walking.' },
    { time: '13:00', text: 'Camera trap from last night: a puma and two cubs walking single file past the lenga trunks. You watch the clip four times and eat your sandwich in a good mood.' },
    { time: '22:30', text: 'The radio crackles: a party overdue near the pass. You are dressed before you finish saying "copy." The mountain is black, the wind is worse, and this is the part of the work you would never call a job.' },
  ],
  achievements: [
    'Carried four people off the mountain: a twisted ankle, a popped shoulder, a tourist with a dead phone, and one man who proposed in the wrong weather.',
    'Walked every trail in the park in every season for eleven years, until a stone out of place reads like a misspelled word.',
    'Tracked the same puma family for six years by prints alone. You have never seen her face, and you would know her anywhere.',
  ],
  regrets: [
    'Said "I\'ll call when I\'m back down" too often. Your mother learned to wait for a phone that only rang when it rang.',
    'Missed a funeral because the pass was closed. You know the pass was closed. You still look at the mountain some mornings and think about the long way round.',
    'Treated someone\'s patience as a kind of pressure, because you were young and they wanted to be let in. They were only being kind. You could have said thank you.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The gate',
      text: 'You arrive with a pack and a plan to owe nothing. The park is short of hands; you fix a binding, then a fence, then stay through winter. Nobody offers you a future. You build one out of weather.',
    },
    {
      mark: 'T+04',
      title: 'The rescue team',
      text: 'A shepherd breaks a leg above the tree line and you help bring him down. You are useless for two days afterwards, and you have never felt more used correctly in your life.',
    },
    {
      mark: 'T+07',
      title: 'The puma',
      text: 'A camera trap catches a female with two cubs. You realise you know these trails better than anyone on the payroll. The mountain stops being where you ran to and becomes where you are from.',
    },
    {
      mark: 'T+09',
      title: 'The whiteout',
      text: 'A callout in weather nobody should be out in. You bring one of the two down. The other stays on the mountain. You learn that skill and luck are different things, and you stop being proud of either.',
    },
    {
      mark: 'NOW',
      title: 'On the path',
      text: 'Same trails, older knees, a radio that still crackles at midnight. A school group comes up and you teach them to read the clouds. One of them asks if you get lonely up here. You take your time answering.',
    },
  ],
  suggestions: [
    'Are you happy?',
    'Are you lonely up on the mountain?',
    'What are you afraid of?',
    'What should I do when I feel trapped?',
    'What does success mean to you?',
  ],
  answers: {
    happiness:
      '... Yes. It comes in weather, not in a straight line. A clear morning, a warm hut, a puma track in fresh snow, the radio quiet all night. I don\'t laugh a lot. When I do, it surprises people. I would rather have this quiet gladness than a loud happiness that needs an audience.',
    regret:
      'I said "I\'ll call when I\'m back down" too often, and my mother learned to wait for a phone that only rang when it rang. I missed a funeral because the pass was closed. I know the pass was closed. And I treated someone\'s patience as pressure when they were only being kind.',
    fear:
      'That one day the weather will ask for more than I have. The mountain doesn\'t negotiate and it doesn\'t hate you either; it keeps its own accounts. I check the forecast twice and I am still afraid of being the reason somebody doesn\'t come down. That fear keeps my knots tight. I don\'t want to lose it.',
    advice:
      'Check the weather before you promise anything. Not just to other people; to yourself. Then take the smaller route, carry more water than you think you need, and tell somebody where you are going. You don\'t have to be fearless. Fear is information. Stubbornness is what gets people killed, and I say that with affection, because I am stubborn too.',
    love:
      'Lonely is not the same as alone. I live two hours from town, with a radio, a wood stove, and a puma I have never met. But needing people is not a leash. There is a vet in the village I have dinner with every Thursday. I bring the wine, they cook. Neither of us calls it anything, and I am learning that is allowed.',
    success:
      'Success is a party of five coming back late, tired, and complaining about their feet. Success is a quiet radio at night because a post you tightened and a forecast you believed caught the trouble before it caught somebody. Nobody outside these valleys knows my name. That used to be the plan. Now I call it a fair trade.',
    meaning:
      'I used to think meaning was over the next ridge, which is why I kept walking. Now I think it is the opposite of leaving. I know which stream is safe after rain and which bend collects the wind; I know this path the way you know a person\'s moods. Belonging here is not a cage. It is the first place I ever chose to be from.',
    echo:
      'The version of us who kept travelling, never staying long enough to see a place in every season — I wonder about them. More postcards, probably fewer scars. I hope they are happy. But I don\'t think they ever checked the weather before promising someone something. I wouldn\'t trade that for a passport full of stamps.',
    daily:
      'Coffee, radio check, the forecast written in a notebook. Then the trail: a loose gate, a fallen marker post, a guanaco with opinions. Camera trap in the afternoon. Home before dark if the day is kind; a glass of wine and the stove ticking if it isn\'t. Bed early. Some nights I leave the radio on low, just to hear a voice. It doesn\'t mean anything.',
    journey:
      'I came south to owe nothing to anybody, and the park was short of a pair of hands. I fixed a snowshoe binding, then a fence, then stayed for the winter. Someone asked me back for a second season. One year I joined the rescue team, one year I learned the puma trails, one year I stopped calling it a season. Not a calling. A yes said eleven times.',
    coreLocked:
      'Not out here. I don\'t hand that to someone I haven\'t walked with. Ask me about the man who proposed in the wrong weather, or what I do when the radio goes quiet. Walk the path first. Then, if you still want to know, ask me at the top of the ridge.',
    general:
      '... I don\'t know what to tell you. I know weather, knots, and how to walk on scree without falling. If your question is made of those things, I can answer it. Otherwise we can walk a while and see what comes up.',
    again:
      'All right. You\'ve asked twice, so you get the winter answer, not the one from the gate. I chose the mountain partly because people are harder to read. But I have carried four people down it, and every one of them was somebody\'s reason to get up in the morning. Being needed is not a rope. It never was.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to take the winter post in the village and train local volunteers instead of doing every rescue alone.',
      outcome:
        'You take the winter post in the village: a cold room with a kerosene heater and eleven volunteers who mostly want to know if you are as difficult in person as on the radio. You teach knots, weather, and patience. In February the call comes for the pass, two hikers. You are halfway up before you notice three of your students already ahead of you, roped and moving well. You let them lead. Coming down you are one of six, and the mountain feels no smaller for it.',
      event: {
        mark: 'T+11 / SHIFTED',
        title: 'Six on the rope',
        text: 'Took the winter post and let her students lead the rescue.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to spend a week in town in a warm house with the radio off.',
      outcome:
        'You leave the radio on the shelf and sleep in the vet\'s spare room for a week, where the wind hits a roof and not your face. The first two nights you wake at three, listening for a call that doesn\'t come. On the third you sleep until the bakery opens. You drink coffee in a café and watch two old men argue over a crossword. Nobody needs rescuing. Driving back, you leave the radio off for the first hour on purpose, and the mountain is still there.',
      event: {
        mark: 'T+11 / SHIFTED',
        title: 'The quiet radio',
        text: 'Slept in town for a week and learned the mountain could survive without her.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you are afraid that if you stop being useful on the mountain, nobody will know what you are for.',
      outcome:
        'You are quiet long enough that I hear the stove tick. "That is a hard question to ask a person," you say, without any edge. "I know how to bring somebody down. I don\'t know how to sit at a table and just be somebody\'s Thursday." You look at your hands. "The vet says I\'m allowed to want things. I don\'t know what I want. Maybe that\'s the next thing I learn. Starting with staying for the dishes."',
      event: {
        mark: 'T+11 / SHIFTED',
        title: 'Staying for the dishes',
        text: 'Admitted she didn\'t know how to be off duty, and stayed for the dishes.',
      },
    },
  },
}

export default ranger
