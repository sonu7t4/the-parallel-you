const organizer = {
  id: 'organizer',
  group: 'ground',
  codename: 'THE ORGANIZER',
  epithet: 'You stopped waiting to be rescued and started counting hands.',
  role: 'Tenant union organizer. Knocks doors, chairs meetings that run long, and has a gift for making a room believe it has power before it does.',
  location: 'Chicago, Illinois',
  branchAge: 'Twelve years in',
  accent: '#e9a23b',
  sigil: 'circuit',
  voice: 'Energetic, direct, funny. Interrupts herself to ask your name and uses "we" like a held door.',
  traits: ['Energetic', 'Strategic', 'Cannot walk past a clipboard'],
  stats: { ambition: 76, peace: 56, warmth: 82, freedom: 62, means: 36 },
  quote: 'I don\'t make people brave. I just keep count until they notice they\'re the majority.',
  coreSignal:
    'You think change only happens when somebody heroic leads it. I\'ve watched a boiler get replaced because eleven tenants carried folding chairs into a laundry room — the hero was the sign-in sheet. You don\'t have to be the loudest voice in the basement to belong to the people in it, and you\'re allowed to be tired while you\'re still one of them.',
  branchLine:
    'Your question was about making a difference. This version picked up a clipboard and found a whole block already waiting to be counted.',
  greeting:
    'Hey! Grab a chair — no, that one, the wobbly one builds character. I\'ve got five minutes before a meeting that was supposed to end at seven. Wait, what\'s your name? You\'re the other version of me. Oh, we\'re going to get along.',
  origin: [
    'You moved to Chicago for a job that was fine and rented a six-flat in Albany Park with a front lock that didn\'t work and a radiator that clanked like a dying tuba. The landlord\'s number went to a machine in another time zone. You put a note under five doors: "Anyone else sick of this?" Four people came to the laundry room with folding chairs. You chaired the meeting because nobody else would, and discovered you were good at it.',
    'That was the first win: a lock, then a boiler, then a lease translated into plain English. Twelve years on, the tenant union runs out of an office above a laundromat on Lawrence Avenue, with a coffee urn missing its handle and a filing cabinet full of repair receipts. You helped tenants spin up a community land trust that now holds twenty-eight apartments off the speculative market. You still knock doors on Saturdays. You know which stairwell floods first and whose kid has asthma. You know exactly what "we" costs, and you keep using it anyway.',
  ],
  day: [
    { time: '08:15', text: 'Door-knocking on the 2100 block. Clipboard, travel mug with a cracked lid. Two "not interested," one "the heat\'s been out since Friday." You write it down, ask her name, and say the sentence that starts everything: "What time are you free?"' },
    { time: '11:00', text: 'Office above the laundromat. A tenant brings repair receipts in a shopping bag. A volunteer is on hold with the management company. You staple everything to the complaint like evidence in a detective film.' },
    { time: '15:00', text: 'Land trust board: nine tenants, two lawyers, a retired teacher who reads every line of the bylaws aloud. You text your co-chair: "Send pizza. We\'re at hour two."' },
    { time: '19:30', text: 'Basement meeting at the church. Twenty-two folding chairs, thirty-one people. Someone says "we should form a committee" and you could kiss them. You walk home realising you forgot to eat.' },
  ],
  achievements: [
    'Got the boiler replaced in a twelve-flat in January after forty-one days of door-knocks and one extremely loud meeting.',
    'Helped tenants build a community land trust that now keeps twenty-eight apartments out of the hands of out-of-state landlords.',
    'Taught nine tenants to chair their own meetings. Six of them are better at it than you are.',
  ],
  regrets: [
    'Missed your niece\'s birthday three years running because it kept landing on a meeting night. You sent a card. You know it isn\'t the same.',
    'Snapped at a first-time volunteer who asked why the meeting ran three hours. You apologised. You also wondered if you\'d become the thing you started out trying not to be.',
    'Still think about the building you lost. Two families moved, and you tell yourself it wasn\'t yours to win. Most days you believe it.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The laundry room',
      text: 'A broken lock, a cold radiator, a note under five doors. Four neighbours show up with folding chairs. You discover a meeting can be a place people put their anger down and pick up a plan.',
    },
    {
      mark: 'T+04',
      title: 'The first win',
      text: 'A new boiler, a working lock, and a tenant with a clipboard at every entrance. A woman on the second floor says "we did that," and you spend years trying to hear that sound again.',
    },
    {
      mark: 'T+07',
      title: 'Above the laundromat',
      text: 'The union gets an office, a filing cabinet, and enough small dues to pay you something almost like a salary. You quit the job that was fine. Your mother asks if this is a phase.',
    },
    {
      mark: 'T+10',
      title: 'The land trust',
      text: 'A building goes up for sale and forty tenants refuse to become a renovation story. Fourteen months of paperwork later, the land trust closes. The sign on the door stays the same. The ownership changes.',
    },
    {
      mark: 'NOW',
      title: 'Still knocking',
      text: 'Saturday morning, new block, same cracked-lid mug. A teenager asks if she can come along, and you hand her a clipboard without breaking stride. The meetings run long. You are tired. You are one of the people.',
    },
  ],
  suggestions: [
    'Was it worth it?',
    'What do you regret?',
    'What advice would you give me?',
    'What does success mean to you?',
    'Do you think about the version of us who never knocked on a door?',
  ],
  answers: {
    happiness:
      'Ask me on a good Thursday, after a meeting that ended before nine. Yeah. I\'m tired in my bones, and I laugh more than most people I know. What I feel isn\'t calm; it\'s useful. I do wonder whether I still know how to be off. The clipboard does not come with an off switch.',
    regret:
      'My niece\'s birthdays, three years running. Snapping at a volunteer who only asked why the meeting ran three hours. Taking so long to learn that "we" is a promise, not a hiding place. And a building we lost — two families moved. I tell myself it wasn\'t ours to win. Usually I believe it.',
    fear:
      'That I only count when I\'m needed, and I\'m only needed when something\'s broken. That I\'ll be sixty and still chairing meetings in a church basement, with a wall of victories and nobody to go to the lake with. Also that the boiler will fail in January. It always fails in January.',
    advice:
      'Find the other people who are also sick of it and get them into one room. Not to protest — to count. Write down names, numbers, and what is actually broken. Then win the smallest thing together so people taste it. You don\'t need to be heroic. You need to make it easy to sit down beside you.',
    love:
      'I fell for my partner because they asked what I wanted for dinner and waited for a real answer. I\'m fluent in "we" and shaky in "I". They say I chair our kitchen table. They\'re right. I\'m trying to leave some space in the agenda for me, and for us when nobody\'s signing a petition.',
    success:
      'Success is a lease I can read without my stomach dropping. A radiator that heats every flat. Somebody at a door saying "we did that," not "she did that." I have a filing cabinet, a coalition, and a phone that never stops buzzing. By any sane measure that\'s wealth. I still can\'t afford a car, so let\'s not get carried away.',
    meaning:
      'They\'ll tell you change needs a hero. I\'ve sat in a lot of church basements and it never once did. It takes a retired teacher reading bylaws aloud, a nurse fighting about a boiler, a teenager handing out flyers at the train stop. Meaning, for me, is being the one who counts hands and says, "Look. There are more of us."',
    echo:
      'Sometimes I think about the version of us who kept her head down, paid rent on time, and never knocked. She has quiet evenings. She probably sleeps through the night. I hope her landlord is decent. Then I\'m on a porch with a clipboard, a woman tells me her heat\'s been out since Friday, and I know exactly where I\'m supposed to be.',
    daily:
      'Door-knocking in the morning, clipboard, coffee. Office above the laundromat, stapling receipts to complaints. Land trust board in the afternoon, where the bylaws get read aloud. Basement meeting at night. I come home buzzing, eat standing over the sink, text three people back. On a day with no meeting, I keep reaching for a clipboard that isn\'t there.',
    journey:
      'I moved here for a job that was fine and rented a flat with a broken front lock. The landlord wouldn\'t call back. I put a note under five doors, and four people showed up with folding chairs. We got the lock fixed. Then the boiler. Nobody was more surprised than me. Twelve years later I have an office with a coffee urn missing its handle.',
    coreLocked:
      'Hold up. You don\'t get that one from a stranger, even a familiar one. Come knock doors with me first. Ask what I actually do on a Saturday, or who I let down last year. Then we\'ll talk.',
    general:
      'That\'s above my pay grade, and believe me, my pay grade is not high. Ask me about a leaking radiator, a rent hike, or how to get six neighbours to show up. I can help with those. The rest we figure out together, or we don\'t.',
    again:
      'Yeah, I heard you the first time. That was the answer I\'d give a reporter. Off the record: I\'m scared I\'m better at leading a meeting than at being a person. But I\'m still here, and I\'m still one of the people. Tired counts as one of the people. That\'s not a slogan. I\'m working on it.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to hand the clipboard to a first-time chair and sit in the back row.',
      outcome:
        'You hand your clipboard to a grandmother from the third floor and take a seat at the back. She\'s terrible for ten minutes. Then she isn\'t. She catches the management company lying about the boiler, and the basement erupts. Afterwards she hugs you so hard your glasses fog. You walk home with empty hands, lighter and strangely bereft. At the corner you realise you\'re still walking, and that nobody needed you to lead the way.',
      event: {
        mark: 'T+12 / SHIFTED',
        title: 'The back row',
        text: 'Handed the clipboard to a first-time chair and sat down with everybody else.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to put the phone in a drawer and take one Saturday off.',
      outcome:
        'You turn your phone face down in a drawer and it buzzes like a wasp in a jar. You make pancakes at eleven. You sit on the porch and watch a neighbour\'s kid learn to ride a bike. Around four you realise you haven\'t thought about rent all afternoon. Nothing fell apart; the boilers of the city held. Monday you open your laptop, the list is long, and you find your own name on it.',
      event: {
        mark: 'T+12 / SHIFTED',
        title: 'A Saturday with the phone in a drawer',
        text: 'Took one Saturday off, learned nothing collapsed, and put her own name on the list.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you are afraid you only matter when you are useful.',
      outcome:
        'You\'re quiet for a second, which almost never happens. "Ouch," you say, and laugh. "Okay. Yeah. If I stop knocking doors, who am I? I don\'t know. That\'s the honest answer." You pick up a pen, put it down again. "But a tenant asked me last week how I was doing. Not the union. Me. I didn\'t know what to say. Twelve years of asking other people to answer that, and I still don\'t know how. Maybe you could help me practise."',
      event: {
        mark: 'T+12 / SHIFTED',
        title: 'The question she had no answer for',
        text: 'Admitted she didn\'t know who she was off the clock and agreed to practise answering.',
      },
    },
  },
}

export default organizer
