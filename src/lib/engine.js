import { ARCHETYPES } from '../data/index.js'

/* -------------------------------------------------------------------------- */
/* Deterministic randomness                                                    */
/* -------------------------------------------------------------------------- */

export function mulberry32(seed) {
  let a = seed >>> 0
  return function random() {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function hashString(value) {
  let h = 2166136261
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

/* -------------------------------------------------------------------------- */
/* Meaning extraction                                                          */
/* -------------------------------------------------------------------------- */

const KEYWORDS = {
  founder: [
    'business', 'startup', 'start-up', 'founder', 'found a', 'company',
    'brand', 'agency', 'launch', 'risk', 'money', 'rich', 'wealth', 'own my', 'ownership',
    'empire', 'invest', 'pitch', 'ceo', 'scale', 'sell my', 'market', 'product', 'hire',
  ],
  operator: [
    'developer', 'develop', 'engineer', 'coding', 'code', 'software', 'tech', 'program',
    'data', 'computer', 'product', 'app', 'system', 'machine learning', 'artificial intelligence',
    'devops', 'security', 'backend', 'frontend', 'cyber', 'automat',
  ],
  scholar: [
    'study', 'studies', 'research', 'phd', 'doctorate', 'academ', 'scientist', 'science',
    'professor', 'university', 'degree', 'physics', 'biolog', 'history', 'mathemat', 'lab',
    'thesis', 'learn', 'education', 'college', 'scholarship', 'experiment',
  ],
  artist: [
    'music', 'musician', 'art', 'artist', 'paint', 'film', 'writ', 'creative', 'design',
    'dance', 'photo', 'poetry', 'poem', 'novel', 'sing', 'song', 'band', 'draw', 'illustrat',
    'tattoo', 'fashion', 'theater', 'theatre', 'sculpt', 'animat', 'album',
  ],
  wanderer: [
    'travel', 'move to', 'moving', 'abroad', 'city', 'country', 'nomad', 'freedom', 'free',
    'leave', 'escape', 'world', 'backpack', 'flight', 'journey', 'anywhere', 'foreign',
    'emigrat', 'visa', 'road', 'sabbatical', 'live overseas', 'new york', 'london', 'berlin',
  ],
  caretaker: [
    'family', 'families', 'child', 'children', 'parent', 'mother', 'father', 'love', 'partner',
    'marri', 'home', 'teach', 'son', 'daughter', 'community', 'nurse', 'adopt', 'raise',
    'baby', 'relationship', 'friend', 'wife', 'husband', 'caring', 'look after',
  ],
  anchor: [
    'stay', 'safe', 'stable', 'stability', 'normal', 'comfort', 'routine', 'hometown', 'settle',
    'quiet', 'ordinary', 'secure', 'same', 'job', 'salary', 'mortgage', 'predictable', 'steady',
    'small town', 'local',
  ],
  seeker: [
    'peace', 'meaning', 'purpose', 'spiritual', 'meditat', 'monk', 'burnout', 'burn out',
    'burnt out', 'happiness', 'simple', 'slow', 'nature', 'therapy', 'heal', 'yoga', 'silence',
    'faith', 'god', 'retreat', 'minimal', 'enough', 'wellbeing', 'well-being', 'rest',
  ],
  entrepreneur: [
    'entrepreneur', 'business', 'business owner', 'small business', 'own business', 'shop',
    'store', 'restaurant', 'cafe', 'franchise', 'self-employed', 'freelance', 'hustle',
    'e-commerce', 'dropship', 'real estate', 'logistics', 'company owner', 'found a company',
    'side business', 'start a company',
  ],
  cricketer: [
    'cricket', 'cricketer', 'batsman', 'batter', 'bowler', 'batting', 'wicket', 'innings',
    'test match', 't20', 'ipl', 'ranji', 'cover drive', 'googly', 'seamer', 'spinner',
    'stumps', 'maidan',
  ],
  footballer: [
    'football', 'footballer', 'soccer', 'striker', 'midfielder', 'goalkeeper', 'defender',
    'world cup', 'fifa', 'uefa', 'transfer', 'stadium', 'number 10', 'matchday', 'offside',
    'penalty', 'hat-trick', 'derby',
  ],
  actor: [
    'actor', 'actress', 'acting', 'audition', 'theatre', 'theater', 'drama', 'stage',
    'screen', 'casting', 'shakespear', 'improv', 'monologue', 'backstage', 'curtain call',
  ],
  teacher: [
    'teach', 'teacher', 'teaching', 'school', 'classroom', 'students', 'pupil', 'lesson',
    'curriculum', 'principal', 'headteacher', 'mentor', 'tutor', 'homework', 'faculty',
  ],
}

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function countMatches(text, stem) {
  if (!stem) return 0
  const pattern = new RegExp(`(?:^|[^a-z])${escapeRegExp(stem)}`, 'g')
  return text.match(pattern)?.length ?? 0
}

function scoreArchetype(archetype, situation, divergence) {
  const stems = KEYWORDS[archetype.id] ?? []
  let score = 0
  for (const stem of stems) {
    score += countMatches(situation, stem) * 1
    score += countMatches(divergence, stem) * 1.7
  }
  return score
}

/* -------------------------------------------------------------------------- */
/* Reality generation                                                          */
/* -------------------------------------------------------------------------- */

function instantiate(archetype, letter, random) {
  const stats = {}
  for (const [key, value] of Object.entries(archetype.stats)) {
    stats[key] = clamp(value + Math.round(random() * 6 - 3), 8, 99)
  }

  return {
    ...archetype,
    letter,
    stats,
    stability: 88 + Math.floor(random() * 10),
  }
}

export function generateRealities(seed, situation, divergence) {
  const random = mulberry32(seed ^ hashString(`${situation}|${divergence}`))
  const chosen = []
  const groups = ['reach', 'expression', 'ground']
  const letters = ['A', 'B', 'C']

  groups.forEach((group, groupIndex) => {
    const candidates = ARCHETYPES.filter((archetype) => archetype.group === group)
    let best = candidates[0]
    let bestScore = -Infinity

    candidates.forEach((candidate) => {
      const score = scoreArchetype(candidate, situation, divergence) + random() * 1.45
      if (score > bestScore) {
        bestScore = score
        best = candidate
      }
    })

    chosen.push(instantiate(best, letters[groupIndex], random))
  })

  return chosen
}

/* -------------------------------------------------------------------------- */
/* Session creation                                                            */
/* -------------------------------------------------------------------------- */

export function makeMessageId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `msg-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function makeChatMessage(from, text, extra = {}) {
  return {
    id: makeMessageId(),
    from,
    text,
    ts: Date.now(),
    ...extra,
  }
}

export function createSession(situation, divergence) {
  const seed = (Math.random() * 0xffffffff) >>> 0
  const realities = generateRealities(seed, situation, divergence)
  const createdAt = Date.now()
  const chats = {}
  const unlocked = {}

  realities.forEach((reality) => {
    chats[reality.id] = [makeChatMessage('them', reality.greeting, { kind: 'greeting' })]
    unlocked[reality.id] = false
  })

  return {
    version: 1,
    sessionId: `run-${createdAt}`,
    createdAt,
    seed,
    situation: situation.trim(),
    divergence: divergence.trim(),
    realities,
    chats,
    unlocked,
    interventions: {},
    finaleSeen: false,
    commitment: '',
  }
}

/* -------------------------------------------------------------------------- */
/* Conversation engine                                                         */
/* -------------------------------------------------------------------------- */

const INTENT_RULES = [
  {
    id: 'core',
    stems: ['overlook', 'blind spot', 'missing', 'not seeing', "what do i need", 'core signal', 'what should i know', 'the truth'],
  },
  {
    id: 'happiness',
    stems: ['happy', 'happiness', 'content', 'satisfied', 'fulfil', 'joy', 'worth', 'good life', 'glad'],
  },
  {
    id: 'regret',
    stems: [
      'regret', 'mistake', 'wrong', 'wish', 'undo', 'miss ', 'sorry', 'change anything', 'do over',
      'lose', 'lost', 'sacrific', 'settle', 'gave up', 'give up', 'giving up', 'never said', 'never told',
    ],
  },
  {
    id: 'fear',
    stems: ['afraid', 'scared', 'fear', 'doubt', 'worry', 'anxious', 'risk', 'fail', 'terrified', 'nervous'],
  },
  {
    id: 'love',
    stems: ['love', 'lonely', 'alone', 'relationship', 'partner', 'family', 'friend', 'children', 'child',
      'connection', 'loneliness', 'dating', 'married', 'marriage'],
  },
  {
    id: 'success',
    stems: ['success', 'money', 'rich', 'work', 'career', 'job', 'achieve', 'accomplish', 'salary',
      'famous', 'fame', 'wealth', 'enough money'],
  },
  {
    id: 'meaning',
    stems: ['meaning', 'purpose', 'why', 'alive', 'point', 'empty', 'soul', 'identity', 'who am i',
      'real', 'important', 'matter', 'mean to you'],
  },
  {
    id: 'advice',
    stems: ['should i', 'what should', 'advice', 'help', 'tell me what', 'how do i', 'recommend',
      'my life', 'should we', 'would you', 'do you think i'],
  },
  {
    id: 'daily',
    stems: ['a day', 'daily', 'routine', 'morning', 'tuesday', 'normal day', 'what do you do',
      'weekend', 'apartment', 'eat', 'sleep', 'hobby', 'what is your life like'],
  },
  {
    id: 'journey',
    stems: ['how did you', 'your story', 'what happened', 'tell me about yourself', 'your life',
      'how did it', 'where did you', 'how you got'],
  },
  {
    id: 'echo',
    stems: ['other you', 'version of us', 'version of you', 'version of me', 'parallel', 'other life',
      'alternate', 'who stayed', 'other version', 'the one who', 'think about me', 'about me',
      'miss me', 'choice', 'decision', 'chose', 'choose', 'path not', 'this life', 'that life'],
  },
]

export function classifyMessage(text) {
  const normalized = ` ${text.toLowerCase().replace(/\s+/g, ' ')} `
  for (const rule of INTENT_RULES) {
    if (rule.stems.some((stem) => normalized.includes(stem))) return rule.id
  }
  return 'general'
}

export function getReply(reality, text, priorMessages = [], { unlocked = true } = {}) {
  const category = classifyMessage(text)
  const earlierCategories = priorMessages
    .filter((message) => message.from === 'you')
    .map((message) => classifyMessage(message.text))
  const repeated = earlierCategories.includes(category)

  if (category === 'core') {
    if (!unlocked) {
      return {
        category,
        text: reality.answers.coreLocked ?? reality.answers.general,
      }
    }

    return {
      category,
      text: repeated
        ? `${reality.coreSignal}\n\nYou already have it. The question is what you do next.`
        : `${reality.coreSignal}\n\nI didn't know I knew that until you asked.`,
    }
  }

  if (repeated) {
    return { category, text: reality.answers.again }
  }

  const answer = reality.answers[category] ?? reality.answers.general
  return { category, text: answer }
}

/* -------------------------------------------------------------------------- */
/* Derived state                                                               */
/* -------------------------------------------------------------------------- */

export const RESONANCE_TARGET = 3

export function userMessageCount(messages = []) {
  return messages.filter((message) => message.from === 'you').length
}

export function realityResonance(session, realityId) {
  return userMessageCount(session.chats[realityId] ?? [])
}

export function isUnlocked(session, realityId) {
  return Boolean(session.unlocked[realityId])
}

export function allResonant(session) {
  return session.realities.every((reality) => isUnlocked(session, reality.id))
}

export function formatClock(timestamp) {
  return new Date(timestamp).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

export function formatDate(timestamp) {
  return new Date(timestamp).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}
