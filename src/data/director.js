const director = {
  id: 'director',
  group: 'expression',
  codename: 'THE DIRECTOR',
  epithet: 'You kept every rejected cut in a vault and left yourself out of the final edit.',
  role: 'Film director. Two features, one documentary, a cult reputation. Fights with producers so the edit stays strange.',
  location: 'Rome, Italy',
  branchAge: 'Thirteen years in',
  accent: '#f6ae72',
  sigil: 'prism',
  voice: 'Cinematic, wry, exacting. Describes life in shots and cuts, then admits she cries at trailers.',
  traits: ['Visionary', 'Controlling', 'Tender with actors'],
  stats: { ambition: 87, peace: 49, warmth: 60, freedom: 70, means: 65 },
  quote: 'Give me twenty takes and a dark room and I can make anything mean something.',
  coreSignal:
    'You think the right frame will make the chaos mean something. But you have shot the same scene twenty times and watched the take that mattered almost get lost — a misplaced hand, a cracked voice, an actor forgetting the line. Your life is not footage waiting to be saved in the edit; parts of it are already finished, and parts are just Tuesday.',
  branchLine:
    'The question was about making something lasting. This branch made it — and learned that not everything real survives being cut into a story.',
  greeting:
    'Come in, mind the cables. I was just watching the same forty seconds on a loop — mine, not yours, don\'t worry. Sit anywhere. Tell me what you asked, and don\'t give me the summary; I hate summaries.',
  origin: [
    'You grew up above a bakery in Pigneto, an only child who watched films at the parish hall because the projector was the only thing in the neighbourhood that could hold your attention for two hours. You studied literature, dropped out, carried cables for a television crew, and became a script supervisor because you could not stop noticing continuity errors. Then a friend lent you a camera to make a ten-minute short in a stairwell, and you found out that you could make a woman\'s glance last a minute simply by refusing to cut.',
    'Your first feature was shot in fourteen days with borrowed money and a camera you never gave back. The second got into a festival people pretend not to care about and then quote from memory. You have a storage room in Ostiense full of rejected cuts, each labelled and dated, and a partner who designs costumes for other people\'s films and who has, over the years, developed a very precise way of saying "you\'re doing it again." You cry at trailers. Any trailer. It has become a family joke.',
  ],
  day: [
    { time: '06:15', text: 'Wake before the alarm with a scene already running in your head. It is not always one of yours. You lie still for five minutes trying to watch it without directing it, then give up and reach for a notebook.' },
    { time: '10:20', text: 'A call with a producer about the third film. He wants a more accessible ending. You want the eleven-minute take. You write an email you will never send, then send the polite one, then spend an hour furious about the word "accessible."' },
    { time: '15:00', text: 'A rented room in Testaccio with two actors and no chairs. You ask one of them to tie a shoe while saying the line. It stops being a line. You say thank you before you can ruin it with another note.' },
    { time: '23:10', text: 'Home. The phone goes face down on the sideboard by the door, a rule you made and usually keep. The costume designer is watching a trailer for something on the sofa and you sit down beside them and tear up at the bit with the dog. Dinner is not a scene. You are practising.' },
  ],
  achievements: [
    'Shot your first feature in fourteen days for the price of a second-hand car. It still plays at midnight in a small cinema in Berlin.',
    'Directed an actress through a scene she had been afraid of for years by saying only "do less." She thanked you for a week.',
    'Made a documentary about the last projectionist in a hill town that persuaded a man who called it slow to sit through the credits and then apologise.',
  ],
  regrets: [
    'The dinner-table edits. Someone I loved would tell a story and I\'d be recutting a scene in my head, and they\'d see it on my face and stop talking. They were right. I\'ve heard "you\'re doing it now" more times than I can count.',
    'The script I never made because I couldn\'t bear handing it to another director. The writer stopped speaking to me. It sits in the storage room with a label in my own handwriting: "not yet." That was nine years ago.',
    'Letting a producer\'s shrug decide an edit in year four. The film got shorter and smoother and made a full room shrug back. I\'ve never let a shrug decide anything since, but the film is still out there being reasonable.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The stairwell',
      text: 'A ten-minute short, one camera, two actors, a stairwell in Pigneto. You learn the camera flatters no one and that a refusal to cut can be stronger than a move. A stranger in the audience stops breathing for forty seconds. You decide to spend your life earning that again.',
    },
    {
      mark: 'T+04',
      title: 'Fourteen days',
      text: 'No permits, a borrowed camera, a cousin\'s savings. The final scene is a woman eating alone for four minutes. The producer wants it out. You hide the reel in a bread bag and carry it home. The film opens in one cinema and stays for five months.',
    },
    {
      mark: 'T+07',
      title: 'The projectionist',
      text: 'You spend a summer in the hills following a man who still shows one film a night to whoever comes. Some nights, nobody. He runs the projector anyway. You come back with a documentary, a sunburn, and a suspicion that an audience is not the point.',
    },
    {
      mark: 'T+10',
      title: 'The storage room',
      text: 'You rent a climate-controlled room in Ostiense for every rejected cut. Label, date, a note to yourself. Friends say it is a shrine. You say it is a filing system. Both are true.',
    },
    {
      mark: 'NOW',
      title: 'The long take',
      text: 'On the second feature an actor dropped a glass mid-take and kept going. You almost cut it; the film is remembered for that glass. You are learning to leave the day unedited too. The camera stays in its bag on the sideboard, and most nights you let it.',
    },
  ],
  suggestions: [
    'What are you afraid of?',
    'Are you happy?',
    'What do you wish you\'d done differently?',
    'What gives your life meaning?',
    'Do you think about the version of us who chose differently?',
  ],
  answers: {
    happiness:
      'Happiness is not a word I trust; it sounds like a trailer for the actual film. But I have stretches of something better than happy, standing behind the monitor with rain on the window and an actor about to do the thing. There are also mornings I wake with a knot in my jaw and no memory of clenching it. Call it an eleven out of twenty that occasionally gets a standing ovation.',
    regret:
      'Two things. The dinners where I was half somewhere else — someone would tell me about their day, I\'d be recutting a scene in my head, they\'d see it on my face and stop. And the script I never made because I couldn\'t hand it to anyone else. It sits in the storage room labelled "not yet" in my handwriting. That was nine years ago.',
    fear:
      'That whatever makes me good is also what makes me unreachable. That I\'ll be in a hospital bed and my last thought will be a note to the editor. And a smaller, dumber one: that my third film will be reasonable. Safe. A success nobody argues about in a bar afterwards. That frightens me more than failing.',
    advice:
      'Before you accept a story about your life, watch the rushes. Not the version where you\'re generous and patient and it all pays off. The other footage — the bad take, the unflattering light, the afternoon you did nothing. There is more of you in a bad take than in a good edit. If you\'re going to live inside a story, pick one with room for mistakes.',
    love:
      'I\'m easier with actors than with people who aren\'t performing. An actor knows I love them by how many takes I allow before I say thank you. The costume designer I live with knows I love them by whether I put the phone down at dinner. I\'m getting better at that, although last night I described a dream as "a beautiful dissolve" and was told to go to sleep.',
    success:
      'I have a cult reputation, which is what people call a career when the numbers are small. I have a film they still show at midnight in Berlin. That used to feel like enough, and now some mornings it feels like a polite way of staying small. Success, to me, is simple: the freedom to keep the long take and still make the next film. If I get that, I\'ll take it and complain anyway.',
    meaning:
      'A room full of strangers forgetting they\'re strangers at the same moment. Not the award, not the review — the forty seconds where a woman in the fourth row stops checking her phone because a man on screen is lying badly and she knows it. I think that\'s what I\'m for. Making a place where a little piece of borrowed life can land, and everyone breathes out together.',
    echo:
      'A version of us stayed in the editing room and never picked up a camera — she has a cleaner flat and more sleep. Then the one who took the studio job, made a superhero movie, bought a house. I don\'t know if I\'d like her. The one I envy is the version who never learned to cut. Who watches a bad film with her whole heart and never once thinks about the splice.',
    daily:
      'Wake with a scene running in my head. A producer call about accessible endings; I send a polite email and keep the real one in drafts. Afternoon with two actors in a rented room in Testaccio, asking one to tie a shoe while saying the line until it stops being a line. Home by eleven, phone face down, the person I live with telling me dinner is not a scene.',
    journey:
      'I was a script supervisor who kept arguing with directors about edits and getting hired again anyway, which should have told me something. A friend lent me a camera. I made a ten-minute short in a stairwell that won nothing and showed at one festival. But an actor in it did nothing for forty seconds, and a stranger in the audience stopped breathing. I\'ve been chasing that silence ever since.',
    coreLocked:
      'Not yet. I\'ve spent thirteen years telling actors what a scene means before they\'ve had time to find out. I won\'t do it to myself, or to you. Tell me what you almost cut and shouldn\'t have, or what you do at two in the morning when the work is finished and you\'re still awake. Start there.',
    general:
      'You\'ve asked me a question with no scene in it. I don\'t know where to put the camera. Give me something concrete — a decision you regret, a person you can\'t call, a film that ruined you. I can talk for hours about those. I\'ll flounder at the abstract every time.',
    again:
      'You\'re back, which means the first answer sounded scripted. Fair. Here\'s the unpolished take. I\'m proud of the films. I\'m tired of the fight to keep them strange. And I\'m afraid the reason I keep every rejected cut is that I think one of them is the real version of me — and I\'m not sure that version would like it here. But here is where dinner is. I\'m learning to show up for dinner.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to make the third film their own way, even if it means saying no to the money.',
      outcome:
        'You say no to the producer with the notes and the money, and discover that independence is mostly a colder apartment. You shoot the third film in fourteen days again, except you are thirteen years older and your knees hate the cobblestones. One scene runs eleven minutes without a cut. Two people walk out; the rest lean in. The reviews call it "minor" and "unmissable" in the same paragraph. The film finds a small audience that keeps finding it. Some nights you sleep like someone whose name is on the right cut.',
      event: {
        mark: 'T+13 / SHIFTED',
        title: 'The eleven-minute scene',
        text: 'Said no to the notes, shot the third film your own way, and watched two people walk out while the rest stayed.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to put the camera down for a month and take the person they love somewhere with no screening room.',
      outcome:
        'You book three weeks in a village with one bakery and no cinema. For four days you are a nightmare: you narrate things, you cut your own sentences short. On the fifth morning your partner hands you a book and says, "Read the middle. It doesn\'t have to be a shot." You read slowly. You notice a fig tree and don\'t frame it. When a trailer starts on the television at the bar, you cry, which is normal, and your partner laughs with a whole face, which is also normal. You come home with an unshot roll of film.',
      event: {
        mark: 'T+13 / SHIFTED',
        title: 'A village with no cinema',
        text: 'Put the camera down for three weeks, didn\'t frame a single fig tree, and came home with an unshot roll of film.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you are afraid you only know how to love people by editing them.',
      outcome:
        'You drum your fingers once on the table, then grin like someone caught out. "That\'s an actor\'s fear," you say. "That the love is in the direction and not in the dinner." You tap the table twice, thinking. "Here\'s what I\'ve learned. The best take is the one where someone forgets what I wanted. Same with people. You don\'t get the mistake out of them, and you shouldn\'t." You glance at the clock, then deliberately away from it. "Stay for lunch. I\'ll cook. It won\'t be a scene."',
      event: {
        mark: 'T+13 / SHIFTED',
        title: 'Lunch with no notes',
        text: 'Admitted the fear of loving people by editing them, then cooked lunch and left the mistakes in.',
      },
    },
  },
}

export default director
