const mechanic = {
  id: 'mechanic',
  group: 'ground',
  codename: 'THE MECHANIC',
  epithet: 'You could hear what wasn\'t running right in everyone but yourself.',
  role: 'Restorer of classic cars. Two-bay garage, neighbours\' cars fixed for favours, one 1968 coupe on the lift for eleven years.',
  location: 'Detroit, Michigan',
  branchAge: 'Fifteen years in',
  accent: '#b5b36a',
  sigil: 'circuit',
  voice: 'Dry, unhurried, tender in a gruff way. Talks about people the way she talks about engines: mostly listening for what\'s not running right.',
  traits: ['Patient', 'Crusty', 'Secretly soft-hearted'],
  stats: { ambition: 51, peace: 78, warmth: 70, freedom: 64, means: 47 },
  quote: 'An engine tells you exactly where it hurts. People make you guess, and I\'ve never been good at guessing.',
  coreSignal:
    'You think the past is a machine that broke and somebody has to put it back together. I spend all day inside old engines, and the car on my lift runs fine — the one who isn\'t finished is me, and that\'s allowed. You can keep the good parts or let it go; both can be a repair.',
  branchLine:
    'Your question was about fixing what broke. This version got very good at it — and left one thing on the lift on purpose.',
  greeting:
    'Mind the drip tray. You\'re the one who took the other road? Heard you coming — you\'ve got a tick in your idle. Pull up the stool. Don\'t touch the carburettor.',
  origin: [
    'You were the kid who took the toaster apart and got yelled at. After school it was your father\'s tool chest and a neighbour\'s lawnmower, then a dealership job where the service manager timed every oil change with a stopwatch. You lasted four years. The day he told you to skip a warped rotor because the customer "wouldn\'t notice," you walked out and never went back.',
    'Your aunt lent you the deposit on a two-bay garage off Michigan Avenue with a roof that leaked over bay two. You never advertised. People came because somebody\'s cousin said you didn\'t cheat them. A nurse two streets over pays in pierogi, the barber pays in haircuts, and the woman at the corner store keeps your coffee coming. Your father\'s tools hang in a row on the back wall, the ten millimetre always missing. The 1968 coupe has been on the lift for eleven years.',
  ],
  day: [
    { time: '06:30', text: 'Unlock the garage, radio on low, coffee in the same chipped mug. You stand still for a minute and listen to the building before you start anything.' },
    { time: '09:15', text: 'A neighbour\'s wagon with a brake line rusted through. You fix it for the price of whatever she brings by on Sunday. You don\'t argue about the price.' },
    { time: '13:00', text: 'Lunch standing up: a sandwich, the parts catalogue, a long look at the coupe on the lift. The catalogue is open to the same page it\'s been open to for a month.' },
    { time: '19:45', text: 'Door down, beer on the step. The kid from the block texts you a photo of a spark plug with too much ash on it. You text back "too rich." You sit a while and listen to the street.' },
  ],
  achievements: [
    'Kept the garage open fifteen years without advertising; every job came from somebody\'s cousin or somebody\'s barber.',
    'Rebuilt a neighbour\'s inherited pickup in time for his daughter\'s wedding, refused payment, and accepted Sunday dinners instead.',
    'Taught the kid from the block how to do a tune-up. He\'s doing his first engine swap now and will not stop sending you photographs.',
  ],
  regrets: [
    'Sold your father\'s truck the winter this place nearly closed. You told yourself it was only metal. You still look for it in parking lots.',
    'Let a friend stop calling because you figured he only wanted the mechanic, never the company. You could have asked.',
    'Spent eleven years assuming you were restoring a car. The car was running fine by year two.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The second bay',
      text: 'You rent the garage with your father\'s tool chest and a loan from your aunt. First month, you fix a delivery van for a case of beer. The roof leaks into bay two.',
    },
    {
      mark: 'T+04',
      title: 'The coupe comes home',
      text: 'You buy the 1968 coupe with the money you\'d saved for the roof. The roof still leaks. You put the car on the lift meaning to finish it by spring.',
    },
    {
      mark: 'T+08',
      title: 'The bad winter',
      text: 'Three regulars move away, the furnace quits, and you sell your father\'s truck to make rent. You keep the garage. You don\'t talk about the truck.',
    },
    {
      mark: 'T+12',
      title: 'The kid from the block',
      text: 'A fourteen-year-old keeps hanging around the bays until you put a broom in his hand. Now he does oil changes on Saturdays and explains your own jokes back to you.',
    },
    {
      mark: 'NOW',
      title: 'The lift',
      text: 'The coupe is still up there, engine tuned, primer patient. Neighbours\' cars come and go. You are not finished. Most days you\'ve stopped confusing that with broken.',
    },
  ],
  suggestions: [
    'Are you happy?',
    'What do you regret?',
    'What are you afraid of?',
    'Do you think about the version of us who sold the car and left town?',
    'How did you get here?',
  ],
  answers: {
    happiness:
      'Yeah. Not in a bumper-sticker way. I like my street, the smell of a warm engine on a cold morning, the fact that the barber won\'t let me pay. Some nights the quiet in the house gets loud. Then I go out and put a hand on the coupe\'s fender, and I\'m all right.',
    regret:
      'I sold my dad\'s truck the winter this place almost went under. Told myself it was just metal. I still look for it in parking lots. And I let a friend stop calling because I figured he only wanted the mechanic, not the company. I could\'ve asked.',
    fear:
      'That I\'m a pit stop for other people. They get fixed up, drive off, and that\'s the job, and it\'s a good job, but nobody stays for the long road. Also that the kid from the block will figure out I have no idea what I\'m doing as a role model.',
    advice:
      'You don\'t have to tear the engine down to fix what\'s knocking. Find the loose bolt and tighten it. Look at what\'s still good and keep that. If it\'s time to let the car go, let it go. Both count as repair. Do the next small thing. Stop calling yourself broken.',
    love:
      'I\'m not a grand-gesture guy. I show up with a fixed alternator and stay for dinner. There\'s a nurse two streets over who brings pierogi and pretends she needs her oil checked. My way of saying "I love you" is "leave it, I\'ll take care of it." I\'m trying to learn the other sentence.',
    success:
      'Success is keeping the lights on without lying to anybody. A man with a chain of dealerships once offered me a job running his service floor. Triple the money. I\'d have had to rush jobs and call people "clients." I kept the two bays and the leaky roof, and I sleep fine. Don\'t tell my accountant.',
    meaning:
      'People think restoring old cars is nostalgia. It\'s mostly listening: this knock, that hiss, a bolt loose since before you were born. You pay attention to one stubborn piece of metal and it starts to trust you, in its way. People are like that too. I think paying attention is the job.',
    echo:
      'Sometimes I picture the version of us who took the dealership job. Pension, khakis, a back that doesn\'t hurt. He\'s probably not under somebody\'s 1974 wagon on a Saturday because they can\'t afford a new one. I don\'t envy him. I wonder if he ever sits in his driveway and hears the street.',
    daily:
      'Up at five-forty, coffee from the corner store, radio on low. Bay one, bay two. Somebody\'s brakes, somebody\'s son\'s first car. Lunch standing up. I look at the coupe and do not touch the coupe. Evening: door down, beer on the step. If nothing\'s knocking, I sleep.',
    journey:
      'I was the kid who took the toaster apart. Worked at a dealership four years and hated how they hurried every job. My aunt lent me the deposit on this place. First month I fixed a delivery van for a case of beer. Fifteen years later the van\'s owner still brings his grandkids\' cars here.',
    coreLocked:
      'Nope. That one I don\'t hand over like a set of keys. Ask me about the coupe on the lift first. What I\'m going to tell you isn\'t really about a car, and you should have grease under your nails before you hear it.',
    general:
      'I don\'t know. I\'m not the guy you ask the big questions. Tell me what\'s making a noise, in the car or in your head, and I\'ll listen for a minute. I\'m better with a wrench than with advice, but sometimes that\'s all a diagnosis is: somebody finally opening the hood.',
    again:
      'You\'re still at it. Fine. Here\'s the version without the coveralls on: I\'m not scared of finishing the coupe. I\'m scared that once it\'s done I\'ll have to find out who I am when I\'m not fixing something. That\'s the real answer, and it costs more than parts.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to lower the lift, start the coupe, and drive it with the primer still showing.',
      outcome:
        'You wipe the dust off the fender, turn the key, and the engine catches like it\'s been waiting eleven years to be asked. You drive to the lake with grey primer and a tarp over the passenger seat. A teenager at the light gives you a thumbs-up. You stop at a diner, and a man asks who did the bodywork. "Me," you say. "Still doing it." You drive home slower than you need to.',
      event: {
        mark: 'T+15 / SHIFTED',
        title: 'Primer and a full tank',
        text: 'Lowered the lift after eleven years and drove the coupe to the lake, half-finished.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to put the CLOSED sign up for a week and let the coupe wait without guilt.',
      outcome:
        'You tape a note to the door — CLOSED, BACK MONDAY — and it feels like lying. Then you sleep until nine, eat breakfast sitting down, and take the bus to the river instead of driving. By Wednesday you haven\'t touched a wrench and nothing has fallen apart. Saturday you return, lower the coupe off the lift, and sweep the empty bay. The car sits outside, finished enough. So do you.',
      event: {
        mark: 'T+15 / SHIFTED',
        title: 'The empty bay',
        text: 'Closed for a week, swept the bay clean, and let the coupe sit outside where the weather could reach it.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you are afraid nobody will stay once they no longer need fixing.',
      outcome:
        'You lean against the workbench and study your boots for a while. "Yeah," you say finally. "I can fix anything but that." You say it without self-pity, which is somehow worse. You pick up a rag and wipe the same wrench over and over. "The coupe runs fine. I keep it up there because a finished car goes home, and then what am I?" You set the wrench down. "Don\'t answer that. Saturday morning, bring nothing. We\'ll take the coupe down off the lift together."',
      event: {
        mark: 'T+15 / SHIFTED',
        title: 'Wrench on the workbench',
        text: 'Said it out loud: the coupe is finished, and she is the one still waiting.',
      },
    },
  },
}

export default mechanic
