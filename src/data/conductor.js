const conductor = {
  id: 'conductor',
  group: 'expression',
  codename: 'THE CONDUCTOR',
  epithet: 'You learned to command a hundred people and struggled to sit still.',
  role: 'Conductor of a Berlin chamber orchestra. Adventurous programmes, terrifyingly precise rehearsals, cannot cook a single meal.',
  location: 'Berlin, Germany',
  branchAge: 'Fourteen years in',
  accent: '#a8c6e8',
  sigil: 'wave',
  voice: 'Commanding, elegant, slyly funny. Speaks in dynamics and lets a conversation swing like a score.',
  traits: ['Commanding', 'Exacting', 'Surprisingly shy offstage'],
  stats: { ambition: 84, peace: 59, warmth: 57, freedom: 63, means: 64 },
  quote: 'I can make a hundred people breathe together. I still can\'t make myself sit down at a dinner party.',
  coreSignal:
    'You think leading is about making everyone follow your tempo. But the silence before the downbeat belongs to everyone, not just you. Your life doesn\'t need to be conducted every minute; you can let someone else choose the tempo and discover you still arrive together.',
  branchLine:
    'Your question was about leading a life. This is the version who took the podium, and learned that authority is a place you keep having to fill.',
  greeting:
    'Ah. You\'re here before the downbeat. Good. Sit anywhere except the front row — the front row is for people who want to be seen agreeing with me. Coffee? I make it badly, but with tremendous conviction.',
  origin: [
    'You were eleven when you stood in front of your school orchestra at a Christmas concert and imitated the music teacher so precisely that the whole string section started laughing and following you instead of the real conductor. You were not a prodigy on any instrument; your gift was noticing when the second violins lagged by half a breath, and knowing how to make them want to catch up.',
    'After conservatory in Vienna and two assistant posts that were mostly fetching scores and being humiliated in useful ways, you founded your own chamber orchestra in Berlin with nineteen players and a lease on a former printing works in Kreuzberg. The orchestra is your answer to every institution that told you your programmes were too strange. You rehearse in the morning, and — after four years of skipping lunch to keep the tempo — you now eat one real meal a day, badly, usually standing.',
  ],
  day: [
    { time: '06:15', text: 'The alarm is a metronome. You\'re awake before it, already hearing bars 212 to 230, the passage where the second violins always drag.' },
    { time: '09:00', text: 'Rehearsal. You stop the orchestra six bars in. "Again. Softer. Pretend you\'re hiding from someone." They play it beautifully; you stop them again.' },
    { time: '16:30', text: 'A funding meeting. You charm three people you find tedious, then go home and feel like a fraud for charming them. The evening\'s score is already open on the table.' },
    { time: '22:50', text: 'Bed. You read the same page of a novel twice. Your hands mark the beat against your thigh, 4/4, even as you fall asleep.' },
  ],
  achievements: [
    'Built a nineteen-player chamber orchestra into a fixture of Berlin\'s concert calendar, with programmes that include living composers and one piece nobody can pronounce.',
    'A recording of a Schubert cycle that critics called "unbearably clear." You still hear the one sour oboe note in the second movement every time it plays.',
    'Learned the name of every usher, technician, and cleaner in the hall, and the name of the usher\'s dog. The dog is called Bruno; the usher is Ms. Petrova.',
  ],
  regrets: [
    'Missed your grandmother\'s last birthday for a rehearsal that went badly anyway.',
    'Told a young player in a masterclass that they would never make first desk, and spent the next decade watching them make first desk.',
    'Never learned to relax without a score in your hand, and called it discipline.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'School orchestra',
      text: 'You conduct your first concert at eleven, standing on a chair, in front of children who can barely play. You make them play quieter than they knew they could. Something clicks.',
    },
    {
      mark: 'T+04',
      title: 'Conservatory',
      text: 'Eight hours a day of harmony, counterpoint, and being told your beat is "expressive but unreliable." You practise in front of a mirror until your hands stop apologising.',
    },
    {
      mark: 'T+07',
      title: 'The assistant years',
      text: 'You turn pages for a great conductor, fetch his coffee, and watch him command a hall with one eyebrow. You learn the craft and vow never to treat people the way he treats the second flute.',
    },
    {
      mark: 'T+10',
      title: 'The first season',
      text: 'You found the chamber orchestra in a former printing works. Six concerts, a loan, and a review that calls your debut "a little too much." You frame it.',
    },
    {
      mark: 'NOW',
      title: 'The downbeat',
      text: 'Fourteen years in. A full season, a recording contract, players who would follow you into a burning building, and a flat with one chair and a very good stereo. You\'re learning to sit still in the silence before the first bar.',
    },
  ],
  suggestions: [
    'Are you happy when the baton is down?',
    'What do you regret cutting from the programme?',
    'What are you afraid of in the silence before the downbeat?',
    'Do you think about the version of us who chose a quieter life?',
  ],
  answers: {
    happiness:
      'Happy is a strange dynamic marking for me. I feel most myself in front of an orchestra with my hand raised, and that isn\'t happiness exactly; it\'s more like being fully used. Offstage I\'m a person who can\'t cook a meal and gets shy at parties. So: happy in the work, uncertain in the evening. I\'m trying to learn the second movement.',
    regret:
      'A masterclass, years ago. A young flautist played with more feeling than technique and I told her she would never sit first desk. I was right about the technique and wrong about everything else. She runs a festival in Leipzig now. She invited me to conduct. I accepted, and couldn\'t look at her at the first rehearsal. She was kind about it, which was worse than if she weren\'t.',
    fear:
      'That the precision is armour. That I can make ninety people breathe together and still not know how to sit with one other person without deciding what they should do next. Also — that the silence at the end of my life will just be silence, and all my arranging will have been a way of not hearing it. I don\'t say that at parties.',
    advice:
      'Before you decide, ask whether you\'re choosing this or conducting it. There\'s a difference. One is a life; the other is a performance of one. If you can\'t tell, step back from the podium and listen to what the people around you actually want. You may find the tempo is slower than you thought. It usually is. And that doesn\'t mean you arrive late.',
    love:
      'I\'m not easy to live with. Exacting about things that don\'t matter, like how a dishwasher is loaded, and vague about things that do. I\'ve had two long relationships and both ended with someone saying they felt like a section of my orchestra. I thought that was a compliment. I\'ve since learned it isn\'t. I\'m trying to be someone who can play a duet without counting.',
    success:
      'I built something from nineteen players and a leaking roof. The critics who called me indulgent now call me essential, which shows you what critics are worth. But success is a strange conductor; it always wants the next downbeat. If I\'m honest, I don\'t know how to feel successful without immediately planning the next thing that will make me feel it again. That isn\'t a technique problem.',
    meaning:
      'Making a hall full of strangers and a hundred musicians agree to feel the same thing at the same time. It isn\'t a metaphor; it\'s acoustics and trust. I don\'t believe in much else, but I believe in that. In the pause before the final chord, when nobody breathes. If there\'s a sacred thing, it\'s that silence, and I get to stand in it.',
    echo:
      'I think about the version of us who stayed in Vienna, took a safe orchestral post, never founded anything. He has a pension, a decent marriage, and probably less heartburn. Once I saw a recording of him conducting something in a provincial hall. He was good. Not free. Good. I remember the difference and I don\'t envy him. I do sometimes envy the quiet of his Sundays.',
    daily:
      'Rehearsal in the morning, where I am at my most exacting and, I hope, my most fair. A pretzel instead of lunch. Afternoon of emails and someone asking me to conduct something I don\'t want to conduct. A score on the table at home; two pages read, one page marked. A phone call I should make and sometimes do. Bed, with a metronome in my head counting bars I didn\'t choose.',
    journey:
      'In a straight line, mostly, though it didn\'t feel straight. School orchestra, conservatory, assistant posts, and then a decision to stop auditioning for the career I\'d been told to want and build my own. The orchestra began with nineteen people, forty chairs borrowed from a church, and a programme nobody asked for. I got here by refusing three safe jobs and rehearsing more than anyone asked me to.',
    coreLocked:
      'You want the keynote before the overture. That isn\'t how this works. Ask me what I hear in the pause before the first bar, or why I can\'t cook, or what I do after a bad review. Ask me whether I\'m lonely at the podium. Then ask again.',
    general:
      'That one falls outside the score, I\'m afraid, and I try not to improvise outside the cadenza. Ask me about the orchestra, about what I listen to on a day off, or about why I still get nervous at the first rehearsal of the season. Those I can do.',
    again:
      'Back for a second pass? Good — I respect a person who checks the tuning twice. The unvarnished version: I\'m proud, I\'m tired, and I don\'t know how to be loved without being in charge. I\'m learning. It\'s a slow movement, and I\'m practising in private, badly, where nobody can hear.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to programme an entire season of premieres by composers nobody in the marketing office has heard of.',
      outcome:
        'You fill the season with five new works, three by composers under thirty whose names the marketing office cannot pronounce. Rehearsals are chaos. One piece asks for a gong and a recording of a kettle. On opening night the hall is half full and completely awake. A man in the third row cries during a movement built from one repeated note. The reviews are mixed. On the last night the composer takes a bow and can\'t stop shaking. You stand behind the orchestra and let them see all of it.',
      event: {
        mark: 'T+14 / SHIFTED',
        title: 'The gong and the kettle',
        text: 'Programmed the music nobody would finance. Half-empty hall, full attention. Conducted less and heard more.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to hand the baton to someone else for a whole season and take a train somewhere alone.',
      outcome:
        'You choose an assistant you trust, resist reading the rehearsal notes for eleven days, and take a train to a town on the Baltic where nobody knows your face. You sit in a café with a novel instead of a score. It takes nine days before you stop hearing the beat. On the tenth, a woman at the next table laughs at something on her phone and you find yourself smiling without conducting it. You come back. The orchestra has learned something from the guest conductor you couldn\'t teach them. You decide to keep it.',
      event: {
        mark: 'T+14 / SHIFTED',
        title: 'A season in other hands',
        text: 'Gave the podium away. Heard the orchestra from the stalls for the first time in fourteen years.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you\'re afraid you only know how to be loved when you\'re in charge.',
      outcome:
        'You are quiet for a long moment, then straighten a cuff that didn\'t need straightening. "I can make a hundred people do the right thing at the right time," you say. "And I don\'t know how to be somewhere unless I\'m in charge of it. I think I\'m afraid that without the podium I\'m just a shy man who can\'t cook." You look at the score on the table as if it might answer. "Is that what the silence is for? To find out?" You let me say yes, gently, and allow your hand to stay down.',
      event: {
        mark: 'T+14 / SHIFTED',
        title: 'A hand left down',
        text: 'Admitted the fear without reaching for the baton. Found out there is a self that doesn\'t need a downbeat.',
      },
    },
  },
}

export default conductor
