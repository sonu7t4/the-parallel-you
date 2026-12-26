const diplomat = {
  id: 'diplomat',
  group: 'reach',
  codename: 'THE DIPLOMAT',
  epithet: 'You could find the words for everyone\'s peace except your own.',
  role: 'Climate and disarmament negotiator working out of a glass office in Geneva where the coffee is terrible and the silences are load-bearing.',
  location: 'Geneva, Switzerland',
  branchAge: 'Fifteen years in',
  accent: '#d8a6cc',
  sigil: 'double-orbit',
  voice: 'Patient, urbane, exquisitely polite; every answer sounds like a concession until you realise you\'ve agreed to something.',
  traits: ['Patient', 'Slippery', 'Genuinely hopeful'],
  stats: { ambition: 78, peace: 71, warmth: 62, freedom: 57, means: 72 },
  quote: 'The opposite of conflict is not agreement. It is a Tuesday dinner with someone who has seen your worst mood and passes the bread anyway.',
  coreSignal:
    'You treat intimacy as a negotiation you can still win, yet the people who love you have never once asked for a better draft. You don\'t need to translate yourself for them. You only have to stop editing while they are sitting across from you.',
  branchLine:
    'Your question was about whether talking can change anything. This is the version who made a career of it, and kept the most important conversation off the agenda.',
  greeting:
    'Ah — you\'ve found me between sessions. Please, sit. The coffee is terrible, but the chairs are excellent and the silence is free. Tell me what you\'d like to discuss. I\'ll listen first.',
  origin: [
    'You were the child who translated for your grandmother at the pharmacy, the one who understood early that most fights are two people using the same word to mean different rooms. You studied international relations because it sounded like a way to be useful without raising your voice. In your first year in Geneva, you watched a disarmament session deadlock over the single word "verification" for nine days. On the tenth you suggested moving a comma. Everyone laughed, then everyone agreed. You have never forgotten how much can hang on a comma.',
    'Fifteen years on, you work out of a glass office above the lake, around a table with excellent chairs and coffee that could strip paint. You have helped keep a climate fund alive past its expiry date and talked two delegations back to the table over cold toast at four in the morning. The silences are load-bearing; you have learned to let them stand until someone else fills them. At home, in a flat with a balcony and a lemon tree, there is a primary-school teacher who plays the cello badly and has met delegations, ministers, and your worst mood. She has never asked you to translate yourself. On Tuesdays the phones go in a drawer and you eat dinner at the table like people who have nothing to prove.',
  ],
  day: [
    { time: '06:50', text: 'The kitchen table, two coffees, the newspaper read in your order: international pages first, crossword last. She reads the sports section aloud, mostly for the pleasure of mispronouncing names.' },
    { time: '09:00', text: 'The glass office. Your team lays out the draft text and you read for the words doing the silent work. You circle "shall" twice and strike "may" once. Someone exhales.' },
    { time: '12:40', text: 'Lunch with a counterpart from another delegation. An hour of pleasantries, twenty minutes of substance. You never look at your watch, even when you want to.' },
    { time: '19:30', text: 'Home for Tuesday dinner, the table she calls "the real negotiations". Your phone goes in the drawer. Tonight there will be no agenda and no agreed text, only the good bread and whatever she has decided to tell you.' },
  ],
  achievements: [
    'Kept a climate fund alive for eight more years by rewriting one paragraph until both sides could pretend it was their own idea.',
    'Talked two delegations back to the table over cold toast at three in the morning. Agreement came at 6:40, and the sunrise over the lake was almost certainly not a metaphor.',
    'Six years of Tuesday dinners with your phone in a drawer. Some of the great silences of your career have happened at your own table.',
  ],
  regrets: [
    'Not calling your brother for nine months over who should host a holiday. Nine months, for a Sunday lunch.',
    'The years you rehearsed your feelings on the tram home instead of simply having them across the table.',
    'Letting the job decide which version of you came home, until even your apologies sounded like closing statements.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The comma',
      text: 'First year in Geneva, junior on a disarmament file. Nine days of deadlock over one word, and you are the one who suggests moving the comma. It works. You learn that patience is not the same as waiting.',
    },
    {
      mark: 'T+04',
      title: 'The climate fund',
      text: 'Your first big file, and the fund is nearly dead. You keep it alive by giving every delegation a paragraph they can claim at home. You come home wired, and discover there is no one to tell who will understand why you are crying about a budget line.',
    },
    {
      mark: 'T+08',
      title: 'The table with two chairs',
      text: 'A primary-school teacher at a friend\'s dinner asks what you actually think, not what the draft says. It takes you three dates to answer in a sentence that hasn\'t been edited. You are surprised by how frightened that makes you, and how much you want to keep doing it.',
    },
    {
      mark: 'T+12',
      title: 'The Tuesday rule',
      text: 'The job grows, the travel doubles, and one Thursday you come home to a table set and going cold. You make a rule: Tuesdays belong to the two of you. The phone goes in the drawer. You keep the rule the way you keep a ceasefire, carefully, on purpose.',
    },
    {
      mark: 'NOW',
      title: 'Between sessions',
      text: 'The lake, the glass office, the chairs, the terrible coffee. You are still working on the agreement that matters most, the one about being known, which has no signing ceremony and is renegotiated every week. You are better at it than you were. You are still learning to concede.',
    },
  ],
  suggestions: [
    'Are you happy?',
    'What do you regret?',
    'What does success mean to you?',
    'Are you lonely?',
    'How did you get here?',
  ],
  answers: {
    happiness:
      'I am content, and I mean that precisely. My work is slow and occasionally it keeps a door open that would otherwise close. I go home to someone who knows what I look like when I\'m losing. Is that happiness? It is more durable than happiness. Happiness is a good afternoon. This feels like a treaty I have stopped needing to police.',
    regret:
      'Not calling my brother for nine months over who should host a holiday. Nine months, for a Sunday lunch. I can get two delegations to agree on "progressive" versus "accelerated"; I couldn\'t get myself to pick up a phone. And the years I rehearsed my feelings on the tram instead of simply having them at my own table.',
    fear:
      'That there is a version of me nobody has met, and I could not find it without a script. That I will mistake a well-kept peace for a real one. And that at the end I will discover I spent my life negotiating for a place at a table where the only thing required was that I sit down.',
    advice:
      'Before you speak, wait one full silence. Not to manipulate — to hear what the other person is actually defending. Then say the true thing plainly, without a draft. Most conflict is two people defending a position the other has not attacked. This works in negotiations. It works even better at breakfast. I learned it late.',
    love:
      'I live with someone who teaches primary school and plays the cello badly. She has seen me lose, be tedious, and be small, and she still sets two places on Tuesdays. I used to think intimacy was a translation problem. It isn\'t. She never asked me to be clearer. She just waited until I stopped editing. I\'m still learning to stop.',
    success:
      'I\'ve helped keep a climate fund alive and talked two governments back to a table at three in the morning. The news called it a breakthrough; I called it a Tuesday. Success in my profession is an agreement everyone can live with and nobody claims. At home, I\'m learning the same rule applies. The best evenings don\'t need a communiqué, though I\'ll admit I\'ve drafted a few.',
    meaning:
      'A sentence agreed at four in the morning that keeps a coastline habitable for people I\'ll never meet — that\'s the large version. The small one is the same thing at a smaller table: dinner with someone who knows my worst mood and passes the bread anyway. Peace isn\'t a signed page. It\'s a habit two people keep, then many people keep. I have been lucky enough to practise both.',
    echo:
      'The version of us who left the service at thirty for something lucrative and quiet — I wonder about them on the tram home. They probably sleep better and have opinions about wine. I have the terrible coffee, the glass office, and the endless drafting sessions. I don\'t think they\'d know how to do what I do, and I\'m not sure I\'d know how to live as lightly. We each chose our negotiation.',
    daily:
      'Breakfast is two coffees and the international pages at the kitchen table, then the glass office and the draft with its commas. A lunch where I talk about the weather until the other person feels safe enough to talk about what matters. Home for Tuesday dinner, phone in the drawer, the good bread, no agenda. I fall asleep over a novel in French I\'m too tired to finish. It\'s a life. I\'d recommend it.',
    journey:
      'Sitting in the uncomfortable silence longer than anyone else — that turned out to be the whole qualification. First a comma in a disarmament text, then a fund nobody expected to survive, then a seat at tables I once only read about. No single conversion, no dramatic calling. Just an accumulating belief that the people talking to each other again by the end of the night were worth the cold coffee.',
    coreLocked:
      'That isn\'t something I\'d table across a channel, and I\'d ask you not to put it in the minutes. Come to the lake first. Sit on the bench with me, watch the paddle steamers go out, and ask what I am like when I stop negotiating. Bring nothing. Then we shall see.',
    general:
      'Nothing in my dossiers covers that, so let me set the folder aside. Ask me about a morning, a silence, a dinner that went wrong. I\'m better with the particular than the procedural. Though if you give me ten minutes, I could probably find text on it.',
    again:
      'You\'re pressing, so let me put the talking points aside. I am tired in a way tea doesn\'t fix. I am proud of the fund, and of the quiet room where two men who hadn\'t spoken in years finally did. And I want more evenings where nobody needs anything from me. That is the honest negotiating position. I hope it\'s allowed.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to leave the glass office for a two-year posting on a Pacific island, where agreements are measured in seawater.',
      outcome:
        'You take the secondment and trade the glass office for a room above a community hall where the tide runs under the floorboards twice a month. The work is slower and far less polite. You spend a season learning that a paragraph you once fought over is worth less than a seawall that actually gets built. You come back to Geneva quieter, with a photograph of the water on your desk. At the next session you speak for eleven minutes without notes, and the room listens differently.',
      event: {
        mark: 'T+15 / SHIFTED',
        title: 'The room above the tide',
        text: 'Took the field posting. Traded the draft for seawater. Came back speaking without notes.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to hand the whole of August to the person they love and leave the calendar at home.',
      outcome:
        'You surrender the calendar, and she books a farmhouse in the Jura with no wifi and a dog that belongs to the neighbours. For three days you are unbearable: awake at six, drafting sentences in your head, reaching for a phone that isn\'t there. On the fourth you stack wood and stop. You eat dinner at nine with no agenda. You don\'t come home with a strategy, only a card game you both like and a little more colour in your face. The session can wait until September. It does.',
      event: {
        mark: 'T+15 / SHIFTED',
        title: 'The farmhouse with no wifi',
        text: 'Let someone else plan August. Forgot how to chair a silence. Came home with a card game.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you\'re afraid you only know how to be loved in translation.',
      outcome:
        'You are silent for a moment, then smile the way people do when a draft is finally honest. "You\'ve found the paragraph I keep rewriting," you say. "I have been translating myself for the people I love for so long that I forgot they were already fluent." You stir your coffee, though it has gone cold. "Here is my offer. Say the ungroomed thing. I will too. No notes, no agenda. You don\'t need to be understood by everyone. Only by the person who keeps setting two places."',
      event: {
        mark: 'T+15 / SHIFTED',
        title: 'No notes, no agenda',
        text: 'Stopped translating. Said the ungroomed sentence. It turned out to be enough.',
      },
    },
  },
}

export default diplomat
