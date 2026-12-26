const commander = {
  id: 'commander',
  group: 'reach',
  codename: 'THE COMMANDER',
  epithet: 'You pulled ninety-one people from the water and still count yourself among the missing.',
  role: 'Coast guard captain. Rescue vessel out of Busan. Ninety-one names in a notebook.',
  location: 'Busan, South Korea',
  branchAge: 'Sixteen years in',
  accent: '#d9576b',
  sigil: 'compass',
  voice: 'Brisk, steady, unexpectedly gentle. Gives orders in plain sentences and dislikes being thanked.',
  traits: ['Steady', 'Brusque', 'Soft-spoken in a crisis'],
  stats: { ambition: 81, peace: 62, warmth: 66, freedom: 48, means: 61 },
  quote: 'The sea doesn\'t care if you\'re brave. It cares if your knots are right.',
  coreSignal:
    'You think command means never letting anyone watch you hesitate. Your crew would follow you faster if you admitted half your decisions are made with your stomach dropping. The uniform was never what held you together — and you are allowed to be the one hauled out of the water sometimes.',
  branchLine:
    'However you framed the question about courage, this branch learned it in saltwater — and still measures its worth by who it can reach in time.',
  greeting:
    'Come in. Take the good chair, the one that doesn\'t tip. I\'ve got twenty minutes before I check the tide, and I\'d rather spend them on you.',
  origin: [
    'You were working the ticket desk at the ferry terminal when a gale came through and the station called for anyone with steady sea legs. You lied about the legs. Your first night out, a fisherman went overboard off the breakwater and you hauled him up by the collar with hands that had never held anything heavier than a stamp. He thanked you. You couldn\'t answer. You signed up for the academy the next morning.',
    'Now you captain one of the station\'s rescue vessels, a steel boat with a heater that works when it feels like it and a crew of six who know your moods better than your family does. You keep a lined notebook in the chart drawer. Ninety-one names, dates, the weather. You tell people it\'s for the reports. Nobody believes you, least of all you.',
  ],
  day: [
    { time: '05:20', text: 'At the station before the kettle. Wind, swell, the overnight log. Drink the first coffee standing up, watching the harbor decide what kind of day it will be.' },
    { time: '08:10', text: 'Deck drill. A new deckhand fumbles the bowline and looks at you like you might shout. You take the rope and show him again, slower. He gets it. You say nothing kind, but you get him a second coffee.' },
    { time: '13:30', text: 'Canteen stew with the crew, most of it eaten with your elbows on the table. Someone tells a story about you that is only half true. You let it stand. It\'s a good story.' },
    { time: '22:15', text: 'Home. Shoes by the door, radio on the counter, a bowl of noodles eaten over the sink. You call your sister and let her worry at you for ten minutes. You do not tell her about the swell.' },
  ],
  achievements: [
    'Brought ninety-one people out of the water. You can still picture the face of every single one.',
    'Trained a crew that runs a clean rescue when you\'re not on the boat, and doesn\'t phone you first.',
    'Broke your own rule and went back for a dog in a flooded harbor. It sleeps at the station now and answers to nobody.',
  ],
  regrets: [
    'The night you corrected a deckhand\'s knot in front of everyone. He had been right. You fixed the knot quietly and never the apology.',
    'Your sister\'s wedding, missed because the roster looked tight. Someone could have covered. You just didn\'t want to ask.',
    'Wearing exhaustion like a rank, and not noticing two of your people burning out behind you until one of them quit.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The first rope',
      text: 'Academy. You are seasick for a week and tell no one. A quiet instructor notices anyway, leaves a ginger candy on your bunk, and says nothing. You decide that is how you want to lead.',
    },
    {
      mark: 'T+04',
      title: 'The one you couldn\'t reach',
      text: 'A squid boat in fog. You pull four people out and lose the fifth before you get there. Afterwards you sit in the shower with your boots on. Skill, you learn, is not a promise.',
    },
    {
      mark: 'T+07',
      title: 'The captain\'s chair',
      text: 'Youngest skipper at the station. First callout, the engine overheats in heavy swell. You turn back. The crew expects a speech and gets a shrug: "We go again when she\'s fixed." Nobody mutinies.',
    },
    {
      mark: 'T+13',
      title: 'The night the tide turned',
      text: 'A rescue off the rocks, a broken ankle, your own crew carrying you up the slipway. You remember the smell of the stretcher and how relieved you were. You have never quite forgiven them for it, which is unfair.',
    },
    {
      mark: 'NOW',
      title: 'The radio on the shelf',
      text: 'On leave, the handheld stays on the kitchen counter. Some nights it is silent and you can sit still. Some nights you pick it up just to hear someone say they\'ve got it handled.',
    },
  ],
  suggestions: [
    'Are you happy?',
    'What do you regret?',
    'What are you afraid of?',
    'Are you lonely?',
    'What does success mean to you?',
  ],
  answers: {
    happiness:
      'Some mornings, yes. Standing on the dock with hot coffee, wind coming off the water, hearing the crew laugh at something stupid. That\'s enough. But there\'s a quiet I don\'t trust yet, too much empty horizon. I\'m learning that peace isn\'t the same as waiting for the next bad weather.',
    regret:
      'One knot, said too sharply in front of everyone. A wedding I let the roster excuse me from. All the nights I told myself rest was something to do when the sea calmed down. The sea never calmed down. I made the rest happen and called it planning. It wasn\'t the same.',
    fear:
      'That my hands will start shaking before the boat does. That a young one will look at me in bad swell and see something in my face they can\'t unsee. And underneath: that I trained everyone so well I\'m replaceable, and no one ever taught me how to be rescued.',
    advice:
      'Pick the person you\'d trust with a knot in the dark. Not the one who flatters you; the one who checks your work without making it an event. Then let them check it. Making the decision alone doesn\'t make you strong. It just means nobody can correct you before it matters.',
    love:
      'I\'m not skilled at it in the soft way people write about. My love looks like checking your life jacket, remembering your father\'s medication, keeping the heat on. A friend told me once that I love like a harbor pilot — I get people in safely and then wave from the dock. I\'m trying to come inside more often.',
    success:
      'I used to think it was a command. Getting the boat, getting the stripes on the sleeve. I have them. They\'re heavier than they look. What I\'d call success now is a crew that comes back whole and still wants dinner with me after. I have most of it. The dinner part is a work in progress.',
    meaning:
      'Being the line between someone and the water. I know how that sounds — dramatic. But when the radio squawks at three in the morning and it\'s my voice that answers, steady, I know exactly what I\'m for. Meaning used to feel like a big word. Now it lives in small routines: fuel, check, go, come home.',
    echo:
      'There\'s a version of us at the ticket desk I picture sometimes, who never got seasick or wrote names in a notebook. She probably sleeps through nights. I don\'t know if she\'s happy. I just know I wouldn\'t know what to do with her weather. Some part of me hopes she\'s a little bored. Then I feel childish.',
    daily:
      'The radio, the deck, the canteen stew, the sea in every window. I issue orders in plain sentences, write logs, argue with the harbormaster about the old pump. Home is a shower, a bowl of noodles, a call to my sister who thinks I work too much. She\'s right. I end the day listening to the tide report.',
    journey:
      'There wasn\'t a calling, just a storm and a stranger\'s hand on my collar. I was working the ticket desk at the ferry terminal. A gale came through, and the station asked for volunteers with steady sea legs. I didn\'t have them yet. I lied. The rest is sixteen years of making the lie good.',
    coreLocked:
      'Not over an open channel. I\'ve pulled people out of the water who signed things they never read. Debriefs cover what went wrong with the boat. What went wrong with me belongs at a kitchen table with the radio off, and you haven\'t earned the table yet.',
    general:
      'I don\'t know what to tell you there. I\'m better with a heading than a philosophy. Ask me what to do when the engine dies in a swell, or what fear does to your hearing. Those I can answer. Other things, I\'d just be guessing at in a loud voice.',
    again:
      'Right. The debrief, then. I\'ll say the part I skipped. My shoulders ache, I\'m proud in a way I can\'t say out loud, and I\'m scared that if I stop being the captain there\'s nobody left worth being. Those three sit in the same chair. I\'d still take this watch tomorrow. But I\'d like to be off it more.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to take the instructors\' post in Seoul and let someone else take the helm.',
      outcome:
        'You file the transfer papers on a Tuesday, then sit in your car for an hour. The new job is a desk, a whiteboard, and recruits who have never smelled diesel. You are terrible at the first month and good at the sixth. Back in Busan, a deckhand you trained makes captain. You watch from the gallery, applauding too hard. The desk still fits you like a borrowed coat. On weekends, you teach knots to children at the harbor school. Some mornings it is enough. Some mornings you miss the cold too much to speak.',
      event: {
        mark: 'T+16 / SHIFTED',
        title: 'The shore job',
        text: 'Took the instructor post, handed the wheel to someone you trained, and learned to be useful without a storm.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to take the leave they keep postponing and let the crew cover one rotation.',
      outcome:
        'You put in for a week. The first two days you sleep like something dropped. The third day, you sit on a beach without scanning the waterline, and your hands keep opening and closing as if looking for a rope. Nothing dramatic happens. A neighbor teaches you to make bread. On the fifth night the station calls about a missing trawler. A young voice answers. You listen to the silence after, and it feels less like a hole than a window left open. You fly home lighter, and still check the tide first.',
      event: {
        mark: 'T+16 / SHIFTED',
        title: 'Seven days of no radio',
        text: 'Took the leave, let the new duty officer answer the call, and came back with flour on your hands.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you are tired of being the one everyone is pulled toward.',
      outcome:
        'You set the mug down very carefully, then laugh through your nose. "That\'s the first order I\'ve been given in years that I didn\'t argue with." You set the radio down on the table. "I don\'t know who I am if I\'m not the one holding the rope. I think I\'m about to find out." Later you call your sister just to talk, no emergency, and let the family fuss over you. It is awkward. It is also the most rested you have felt in a week.',
      event: {
        mark: 'T+16 / SHIFTED',
        title: 'A call that asks for nothing',
        text: 'Admitted you wanted to be caught, and let your sister fuss over you for an hour.',
      },
    },
  },
}

export default commander
