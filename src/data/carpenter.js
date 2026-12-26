const carpenter = {
  id: 'carpenter',
  group: 'ground',
  codename: 'THE CARPENTER',
  epithet: 'You thought craftsmanship meant never making a mistake. The wood had other ideas.',
  role: 'Furniture maker and timber-frame carpenter. Trained under an eighty-year-old master, works with hand tools, takes one apprentice every three years.',
  location: 'Nagano, Japan',
  branchAge: 'Fourteen years in',
  accent: '#c9a47a',
  sigil: 'horizon',
  voice: 'Spare, thoughtful, patient. Pauses before answering as if measuring twice, with a dry humour about mistakes.',
  traits: ['Patient', 'Exacting', 'Comfortable with sawdust'],
  stats: { ambition: 57, peace: 86, warmth: 66, freedom: 69, means: 48 },
  quote: 'Measure twice, cut once. Then stop apologising to the wood and make the joint fit.',
  coreSignal:
    'You think a thing is ruined when you cut it wrong. Every joint I\'ve fitted taught me that precision isn\'t the absence of mistakes; it\'s how you live with the cut already made. You don\'t have to build something that lasts forever to justify the time — the joint in front of you is enough.',
  branchLine:
    'Your question was about getting it right. This version apprenticed to an old man with hand tools and learned what to do after the cut goes wrong.',
  greeting:
    'You came. Good. Sit — not that chair, the glue is still drying. Tea is hot. I was looking at a board I have been avoiding since Tuesday. We can talk while I look.',
  origin: [
    'You came to the mountains for a three-month course, mostly to get away from a screen. The master was eighty, had a wall of chisels in order of width, and watched you plane a board for forty minutes without blinking. "Slow hands," he said. "Honest, maybe." He set you to sharpening for two weeks before he let you touch a joint. You asked to stay a year. He said no. You asked again in spring. That was fourteen years ago.',
    'Now you work in a converted rice storehouse on the edge of town, with a wood stove that smokes when the wind is wrong and a stack of cedar that you check on like a sleeping dog. You make tables, chests, sliding doors, and the occasional roof frame for people who want joinery that will hold snow. The master is ninety-four. He comes by once a month, drinks tea, runs a thumb along your joints, and says nothing. You have learned to read his silences the way you read grain. The last apprentice left in spring. The next arrives in April, someone who wrote you four pages about a stool they made badly. You liked that they kept the stool.',
  ],
  day: [
    { time: '06:10', text: 'Unlock the storehouse, light the stove, sweep yesterday\'s shavings into a sack for the neighbour\'s bath heater. Walk the stack of boards with one hand. They are cold. They are fine.' },
    { time: '08:00', text: 'Sharpening. Three stones, water, ten chisels. You do not rush this. A dull chisel is the only thing in the shop that makes you genuinely rude.' },
    { time: '13:00', text: 'Cold soba from the shop on the corner, eaten standing at the bench. The owner\'s son needs a desk for school. You will take payment in noodles and fix their sliding door as change.' },
    { time: '16:00', text: 'Cutting dovetails for a drawer side. Five fit. One is — educational. You put it in a box marked "lessons" and take it out whenever you feel too pleased with yourself.' },
  ],
  achievements: [
    'Built a cedar table for a family whose grandmother had eaten off the same one for sixty years. The new table is already scratched. Good.',
    'Framed a hall roof with hand-cut joints tight enough to carry snow, and ate lunch under it for years afterwards.',
    'Took one apprentice every three years. Four so far. None of them work like you, which you have decided is the point.',
  ],
  regrets: [
    'Rushed a commission in your third year to prove you could be fast. The top cupped by winter. You remade it for nothing and never told the client what it cost.',
    'Never brought your father to the workshop. He would have complained about the dust and loved the light. He has been gone six years, and you still catch yourself planning the trip.',
    'Turned away an apprentice once for dropping a chisel, when you should have asked why their hands were shaking. You wrote to them later. Some letters do not arrive in time.',
  ],
  timeline: [
    {
      mark: 'T+01',
      title: 'The chisels',
      text: 'A three-month course, an eighty-year-old master, and two weeks of sharpening before you are allowed near a joint. Your first tenon is loose. He does not fix it for you.',
    },
    {
      mark: 'T+04',
      title: 'The cupped top',
      text: 'You rush a table and the top cups by winter. You remake it for nothing, and the master says, "Now you have made something. Before, you only cut wood."',
    },
    {
      mark: 'T+07',
      title: 'The storehouse',
      text: 'You rent the old rice storehouse and take your first apprentice. Teaching turns out to be mostly watching somebody else make your old mistakes, slowly, with better intentions.',
    },
    {
      mark: 'T+10',
      title: 'The hall roof',
      text: 'You and two neighbours raise the frame of a community hall with no metal plates in sight. A typhoon comes through in September. The roof does not care about the typhoon.',
    },
    {
      mark: 'NOW',
      title: 'The joint in front of you',
      text: 'A low cabinet on the bench, one drawer that will not close true. You will fix it tomorrow. Tonight you leave it unfinished and sleep fine. The master is coming for tea on Friday.',
    },
  ],
  suggestions: [
    'Are you content?',
    'What do you regret?',
    'What should I do when I\'ve cut the wood too short?',
    'What is a normal day like?',
    'Do you think about the version of us who chose another path?',
  ],
  answers: {
    happiness:
      'Content is the better word. I am not cheerful before nine in the morning. But I sit at the bench and the light comes through the window onto the wood, and my hands know what to do. There is a quiet in this life that took me years to notice. I notice it now. Most days I would not trade it.',
    regret:
      'I rushed a table once to prove I could be fast. The top cupped by winter and I remade it for nothing. I never brought my father here properly, and now I cannot. And I turned away an apprentice for dropping a chisel when I should have asked why their hands were shaking. I wrote later. Too late, I think.',
    fear:
      'That I am hiding in sawdust. The shop is quiet and I am good at quiet. But my master is ninety-four, and I notice how few people I speak to in a week. I am afraid I might be building a beautiful shelf to set my life on instead of living it. That is a real fear.',
    advice:
      'You will cut it wrong. Not maybe — you will. So keep a box for the pieces you ruin. Look at what they can still be: a shim, a wedge, kindling, a lesson. Then sharpen your chisel and cut the next one. You do not have to build something that lasts forever to justify the afternoon. Attend to the joint in front of you.',
    love:
      'My widowed neighbour asked me to repair her late husband\'s chair. I fixed the chair. Then I made her a small stool for her tea and stayed for lunch. We eat together on Fridays now. I have not told anyone that, so keep it to yourself. I am better at showing up with a stool than saying a thing.',
    success:
      'I earn less than the people who sell my tables in the city. That used to itch. Success now is a joint that closes with a sound like held breath, an apprentice who stops asking permission and just cuts, a client who sends a photograph of the table with dinner on it. I do not need my name on anything. The joints will say what they say.',
    meaning:
      'I was taught that a tree is not a log. It has a grain that wants to move and a memory of the wind it grew in. You cannot force it straight; you work with what it remembers. People are not so different. Meaning is paying attention to the grain of the thing in front of you, a board or a neighbour, and not asking it to be easier.',
    echo:
      'There is a version of us who stayed in the city and became an architect, or something with drawings. Better shoes. Probably does not smell of pine resin and linseed oil. That version\'s work gets photographed the day it is finished; mine gets scratched by daily use. I think they would like my bench. I am not sure they would know how to sit at it.',
    daily:
      'Up at five-thirty. Sweep, stove, tea. Chisels on the stones until they sing. A morning of planing, which is only listening with your arms. Lunch: cold soba from the corner shop, standing up. Afternoon, joinery, or a client who wants it faster. Stop when the light goes. Rice, fish, soup, early bed. Nothing happens. It is a good nothing.',
    journey:
      'I turned up in the mountains with city clothes and a three-month course, mostly to get away from a screen. The master, who was eighty, watched me plane a board and said my hands were slow but honest. He set me to sharpening for two weeks. I asked to stay a year; he said no. I asked again. Fourteen years later I still ask, in my way, each time I cut a joint.',
    coreLocked:
      'Not yet. That is the piece I keep in the drawer, not on the bench. Ask me about the day I cupped the tabletop, or about my master. If you can sit still through the answer, I will show you the rest.',
    general:
      'I don\'t know. I mostly know about wood, tea, and how to wait. Ask me something I can hold in my hands and I will answer properly. If you need a lecture, the library is across town. The rest I am still planing down, slowly, with a patient hand.',
    again:
      'You are still here. Fine. I will try again with fewer words. I am not naturally patient. I learned that hurrying makes more work, and I have made enough extra work to fill a shed. Most mornings I still want to rush. So I sharpen a chisel instead. It is not wisdom. It is a method.',
  },
  interventions: {
    push: {
      label: 'TELL THEM TO GO FURTHER',
      preview: 'Tell them to build the thing with no use and no future: a small pavilion meant to come down.',
      outcome:
        'You spend six weeks on a summer-festival pavilion: green timber, no metal, a plan that does not survive the first cut. When it stands it is too loud and slightly crooked and smells like a forest after rain. Children eat shaved ice underneath it. In October you take it apart yourself, dowel by dowel. You keep one peg and put it in the "lessons" box, where it is the only thing that makes you smile.',
      event: {
        mark: 'T+14 / SHIFTED',
        title: 'The pavilion that wasn\'t meant to last',
        text: 'Built a festival pavilion meant to come down, took it apart herself, and kept one peg.',
      },
    },
    rest: {
      label: 'TELL THEM TO REST',
      preview: 'Tell them to leave the chisels on the rack for a week and do nothing useful.',
      outcome:
        'You lock the storehouse, hang a note on the door — AWAY UNTIL MONDAY — and leave every chisel on the rack. For two days you are restless, picking at your cuticles, fixing things that are not broken. On the third morning you notice the mountains have a colour between grey and green that you never bothered to name. You sleep after lunch. When you return, the drawer front has not missed you. You close it in ten minutes.',
      event: {
        mark: 'T+14 / SHIFTED',
        title: 'The bench, unattended',
        text: 'Closed the shop, left the tools at home, and came back to find the joint waiting.',
      },
    },
    confess: {
      label: 'TELL THEM THE TRUTH',
      preview: 'Tell them you are afraid you are using the craft to hide from people.',
      outcome:
        'You look at the board you have been avoiding, then at me. "Yes," you say, after a while. "The shop is quiet. I am good at quiet. Too good, maybe." You pick up a chisel and set it down without sharpening it. "My master had students, arguments, a table full of people. I have six chairs and nobody to sit on them." You slide the door open to let the cold in. "Come back Sunday. Bring someone. I will cook."',
      event: {
        mark: 'T+14 / SHIFTED',
        title: 'Six chairs and a Sunday',
        text: 'Said it aloud, slid the workshop door open, and invited people to dinner.',
      },
    },
  },
}

export default carpenter
