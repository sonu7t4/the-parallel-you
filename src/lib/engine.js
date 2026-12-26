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
    'empire', 'pitch', 'ceo', 'scale', 'sell my', 'market', 'product', 'hire',
  ],
  operator: [
    'developer', 'develop', 'engineer', 'coding', 'code', 'software', 'tech', 'program',
    'data', 'computer', 'product', 'an app', 'the app', 'mobile app', 'apps',
    'app developer', 'app idea', 'app design', 'system', 'machine learning', 'artificial intelligence',
    'devops', 'security', 'backend', 'frontend', 'cyber', 'automat',
  ],
  scholar: [
    'study', 'studies', 'research', 'phd', 'doctorate', 'doctora', 'doctoral', 'academ',
    'scientist', 'science', 'professor', 'university', 'degree', 'physics', 'biolog', 'history',
    'mathemat', 'laboratory', 'lab work', 'in a lab', 'in the lab',
    'thesis', 'learn', 'education', 'college', 'scholarship', 'experiment',
  ],
  artist: [
    'art', 'artist', 'paint', 'painter', 'draw', 'drawing', 'illustrat', 'sculpt', 'photo',
    'photograph', 'tattoo', 'animat', 'creative', 'music', 'musician', 'composer', 'compose',
    'composition', 'sound', 'soundtrack', 'mural', 'canvas', 'ceramics', 'pottery', 'printmaking',
  ],
  wanderer: [
    'travel', 'move to', 'moving', 'abroad', 'city', 'country', 'nomad', 'freedom', 'free',
    'leave', 'escape', 'world', 'backpack', 'flight', 'journey', 'anywhere', 'foreign',
    'emigrat', 'visa', 'road', 'sabbatical', 'live overseas', 'new york', 'london', 'berlin',
  ],
  caretaker: [
    'family', 'families', 'child', 'children', 'parent', 'mother', 'father', 'love', 'partner',
    'marri', 'home', 'son ', 'son.', 'son?', 'son!', 'son,', "son's",
    'daughter', 'community', 'adopt', 'raise',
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
    'faith', 'god', 'retreat', 'minimal', 'enough', 'wellbeing', 'well-being', 'resting',
    'rested', 'restful', 'need rest', 'a rest ', 'a rest.', 'a rest?', 'to rest ', 'to rest.',
    'to rest?', 'some rest ', 'some rest.', 'rest day', 'rest more', 'rest up', 'rest well',
    'rest in peace', 'take a rest', 'time to rest',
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
    'actor', 'actress', 'acting', 'to act', 'act in film', 'act in films', 'act in', 'act on',
    'act ', 'audition', 'theatre',
    'theater', 'drama', 'stage', 'screen', 'casting', 'shakespear', 'improv', 'monologue',
    'backstage', 'curtain call',
  ],
  teacher: [
    'teach', 'teacher', 'teaching', 'school', 'classroom', 'student', 'pupil', 'lesson',
    'curriculum', 'principal', 'headteacher', 'mentor', 'tutor', 'homework', 'faculty',
  ],
  surgeon: [
    'surgeon', 'surgery', 'surgical', 'operate', 'operating', 'operation', 'operating room',
    'operating theatre', 'physician', 'doctors', 'a doctor', 'doctor ', 'doctor.', 'doctor?',
    'doctor!', 'doctor,', 'medical doctor', 'medical',
    'medical school', 'medicine', 'study medicine', 'hospital', 'clinic', 'cardiac', 'cardio',
    'transplant', 'bypass',
    'heart surgeon', 'brain surgeon', 'neurosurgeon', 'neurosurgery', 'paediatric', 'pediatric',
    'residency', 'scrubs', 'stethoscope', 'healthcare', 'icu', 'intensive care',
  ],
  architect: [
    'architect', 'architecture', 'study architecture', 'building', 'buildings', 'public housing',
    'housing', 'house',
    'houses', 'library', 'libraries', 'concrete', 'blueprint', 'drafting', 'urban', 'urbanism',
    'urban planning', 'city planning', 'city planner', 'staircase', 'stair', 'stairs', 'facade',
    'construction', 'contractor', 'builder', 'built environment', 'scale model', 'model making',
    'planning', 'design', 'studio', 'spatial', 'floor plan', 'floorplan', 'housing estate',
    'affordable housing',
  ],
  lawyer: [
    'lawyer', 'law', 'legal', 'attorney', 'advocate', 'barrister', 'solicitor', 'court',
    'courtroom', 'judge', 'justice', 'constitution', 'constitutional', 'rights', 'human rights',
    'civil rights', 'litigation', 'lawsuit', 'sue', 'prosecutor', 'defense', 'defence',
    'counsel', 'law school', 'study law', 'llb', 'jd', 'magistrate', 'advocacy', 'brief', 'case', 'client',
    'criminal law', 'housing case', 'water case', 'public interest',
  ],
  pilot: [
    'pilot', 'piloting', 'aviator', 'aviation', 'airline', 'aircraft', 'airplane', 'cockpit',
    'flight', 'flying', 'fly', 'airport', 'runway', 'takeoff', 'take off', 'layover',
    'logbook', 'first officer', 'airline captain', 'flight captain', 'flight school',
    'aviation school', 'study aviation', 'airspace', 'air traffic', 'departures', 'long-haul',
    'long haul',
  ],
  diplomat: [
    'diplomat', 'diplomacy', 'diplomatic', 'ambassador', 'embassy', 'consulate', 'negotiat',
    'treaty', 'treaties', 'summit', 'united nations', 'delegate', 'delegation', 'envoy',
    'foreign service', 'foreign affairs', 'peace talks', 'disarmament', 'climate talks',
    'climate negotiat', 'mediator', 'mediation', 'international relations', 'ceasefire',
    'sanctions', 'protocol', 'bilateral', 'multilateral', 'peace accord', 'climate accord',
    'study diplomacy', 'study international relations',
  ],
  inventor: [
    'inventor', 'invent', 'invention', 'inventions', 'patent', 'patents', 'prototype', 'hardware',
    'robotics', 'robot', 'robots', 'prosthetic', 'prosthetics', 'prosthesis', 'maker',
    'makerspace', 'electronics', 'gadget', 'gadgets', 'workshop', '3d printing',
    'microcontroller', 'solder', 'soldering', 'drone', 'drones', 'device', 'devices',
    'contraption', 'tinker', 'tinkering', 'build things',
  ],
  journalist: [
    'journalist', 'journalism', 'reporter', 'reporting', 'report', 'investigat', 'corruption',
    'corrupt', 'scandal', 'newspaper', 'magazine', 'newsroom', 'news', 'headline', 'byline',
    'correspondent', 'broadcast', 'interview', 'editor', 'columnist', 'column', 'freelance journalist',
    'war reporter', 'foreign correspondent', 'scoop', 'fact-check', 'fact check', 'source',
    'sources', 'go-bag', 'press pass',
  ],
  investor: [
    'investor', 'to invest', 'invest ', 'invest.', 'invest?', 'invest!', 'invest,',
    'investing', 'investment', 'investments', 'venture capital',
    'private equity', 'hedge fund', 'stock', 'stocks', 'stock market', 'shares', 'shareholder',
    'equity', 'trading', 'trader', 'wall street', 'finance', 'financial', 'banker', 'banking',
    'fintech', 'valuation', 'term sheet', 'capital', 'angel investor', 'returns', 'dividend',
    'dividends', 'portfolio', 'fund manager', 'a fund', 'the fund', 'my fund', 'mutual fund',
    'pension fund', 'investment fund', 'raise a fund', 'start a fund',
  ],
  commander: [
    'commander', 'captain', 'coast guard', 'coastguard', 'coast guard captain', 'rescue',
    'rescuer', 'ship', 'ships', 'vessel', 'vessels', 'maritime', 'navy', 'sailor', 'sailing',
    'sail', 'lifeboat', 'helicopter', 'port', 'harbor', 'harbour', 'dock', 'deck', 'crew',
    'storm', 'lifeguard', 'search and rescue', 'admiral', 'fleet', 'ensign', 'deckhand',
    'tugboat', 'ferry', 'navigation', 'navigate', 'distress call', 'man overboard',
  ],
  chef: [
    'chef', 'chef-owner', 'chef owner', 'head chef', 'chef at', 'chef in', 'line cook', 'cook',
    'cook in', 'cooking', 'culinary', 'kitchen', 'work in a kitchen',
    'work in a restaurant', 'recipe', 'recipes', 'sous',
    'sous-chef', 'pastry', 'bake', 'baking', 'baker', 'bakery', 'cuisine',
    'dish', 'dishes', 'menu', 'fish station', 'broth', 'stockpot', 'flavour', 'flavor', 'cater',
    'catering', 'food truck', 'farm to table', 'sourdough', 'restaurant', 'restaurant kitchen',
    'open a restaurant', 'run a restaurant', 'own a restaurant', 'restaurant owner', 'food',
  ],
  curator: [
    'curator', 'curate', 'curation', 'curatorial', 'museum', 'gallery', 'galleries', 'exhibition',
    'exhibitions', 'biennale', 'installation', 'art collection', 'collector', 'collectors',
    'contemporary art', 'art history', 'art fair', 'acquisitions', 'wall label', 'wall text',
    'rehang', 'retrospective', 'commission', 'commissioning', 'catalog', 'public programme',
    'public program', 'artist talk',
  ],
  dancer: [
    'danc', 'dancer', 'dancing', 'choreograph', 'choreographer', 'choreography', 'ballet',
    'ballroom', 'salsa', 'tango', 'flamenco', 'hip hop', 'hip-hop', 'contemporary dance',
    'troupe', 'pirouette', 'pointe', 'duet', 'dance company', 'dance school', 'dance floor',
  ],
  director: [
    'director', 'direct', 'directing', 'film', 'films', 'filmmak', 'filmmaker', 'filmmaking',
    'movie', 'movies', 'cinema', 'cinematic', 'screenplay', 'script', 'screenwriter',
    'producer', 'camera', 'editing', 'edit', 'film school', 'reel', 'footage', 'documentary',
    'feature film', 'short film', 'storyboard', 'shot list', 'on set',
  ],
  writer: [
    'writ', 'writer', 'wrote', 'novel', 'novelist', 'book', 'books', 'author', 'essay',
    'essayist', 'manuscript', 'memoir', 'prose', 'fiction', 'short story', 'short stories',
    'poetry', 'poem', 'poems', 'poet', 'longhand', 'publish', 'publisher', 'publishing',
    'literary', 'literature', 'chapter', 'chapters', 'draft', 'drafts', 'typewriter',
    'notebook', 'notebooks', 'story', 'stories', 'rewrite', 'rewriting',
  ],
  singer: [
    'sing', 'singer', 'singing', 'song', 'songs', 'a song', 'songwriter', 'vocal', 'vocalist',
    'vocals', 'choir', 'microphone', 'band', 'album', 'albums', 'record', 'recording', 'gig',
    'gigs', 'afro-soul', 'afrobeat', 'setlist', 'lyrics', 'melody', 'melodies', 'harmony',
    'harmonies', 'live show', 'backing vocals', 'lead vocals',
  ],
  comedian: [
    'comedian', 'comedy', 'stand-up', 'standup', 'stand up', 'stand-up comedy', 'comic',
    'joke', 'jokes', 'joking', 'funny', 'punchline', 'punchlines', 'open mic', 'open-mic',
    'satire', 'satirist', 'humour', 'humor', 'crowd work', 'laugh', 'laughs', 'comedy club',
  ],
  designer: [
    'design', 'designer', 'designing', 'furniture', 'furnishings', 'textile', 'textiles',
    'atelier', 'chair', 'chairs', 'interior', 'interiors', 'industrial design', 'graphic design',
    'fashion', 'clothes', 'clothing', 'hinge', 'pattern', 'patterns',
  ],
  boxer: [
    'boxer', 'boxers', 'boxing', 'boxing ring', 'in the ring', 'the ring', 'flyweight',
    'prizefight', 'prizefighter', 'punches', 'punching', 'punching bag',
    'throw a punch', 'sparring', 'sparring partner', 'knockout', 'heavyweight', 'welterweight',
    'featherweight', 'bantamweight', 'lightweight', 'middleweight', 'gym', 'trainer',
    'cornerman', 'jab', 'uppercut', 'gloves', 'training camp', 'title fight', 'fight',
    'fighter', 'fighting', 'fights', 'to box', 'boxing career', 'boxing gym', 'boxing match',
    'boxing club',
  ],
  magician: [
    'magician', 'magic', 'illusion', 'illusions', 'illusionist', 'sleight', 'sleight of hand',
    'card trick', 'card tricks', 'trick', 'tricks', 'conjur', 'misdirection', 'stage magic',
    'wand', 'mentalist', 'escape artist', 'levitat', 'prestidigitation', 'showman',
    'close-up magic',
  ],
  skateboarder: [
    'skate', 'skater', 'skateboard', 'skateboarder', 'skateboarding', 'skatepark', 'skate park',
    'halfpipe', 'half-pipe', 'ramp', 'ollie', 'kickflip', 'vert ramp', 'street skating',
    'pro skater', 'grind', 'grinds', 'handrail', 'skate school', 'skate trick', 'skate tricks',
    'skate video', 'skate videos', 'concrete park',
  ],
  conductor: [
    'conductor', 'conducting', 'orchestra', 'orchestral', 'symphony', 'philharmonic',
    'chamber orchestra', 'baton', 'downbeat', 'score', 'scores', 'concert', 'concerts',
    'concerto', 'concertmaster', 'classical', 'classical music', 'symphonic', 'maestro',
    'podium', 'crescendo', 'tempo', 'dynamics', 'rehearse', 'rehearsal', 'premiere',
    'overture', 'opera', 'string section', 'brass', 'woodwind', 'first violin',
  ],
  farmer: [
    'farm', 'farmer', 'farming', 'farmland', 'farm land', 'agriculture', 'agricultural', 'crop',
    'crops', 'wheat', 'paddy', 'rice', 'harvest', 'tractor', 'livestock', 'cattle', 'buffalo',
    'plough', 'plow', 'sow', 'sowing', 'irrigation', 'tubewell', 'monsoon', 'village',
    'seed library', 'seed saver', 'kheti', 'kisan', 'acre', 'acres', 'the land', 'my land',
    'family land', 'own land', 'work the land', 'keep the land', 'grow food', 'grow wheat',
    'fields', 'third-generation farmer',
  ],
  nurse: [
    'nurse', 'nursing', 'palliative', 'hospice', 'hospice ward', 'hospital ward', 'patients',
    'patient care', 'clinic', 'hospital', 'midwife', 'midwifery', 'caregiver', 'care home',
    'night shift', 'triage', 'end of life', 'terminally ill', 'the sick', 'sick', 'illness',
    'medical care', 'health worker', 'healthcare',
  ],
  pastor: [
    'pastor', 'pastoral', 'priest', 'priesthood', 'minister', 'ministry', 'clergy', 'church',
    'congregation', 'sermon', 'sermons', 'preach', 'preacher', 'preaching', 'bible', 'biblical',
    'seminary', 'worship', 'pray', 'prayer', 'praying', 'religion', 'religious', 'theology',
    'theological', 'chaplain', 'parish', 'gospel', 'salvation', 'blessing', 'baptism',
  ],
  librarian: [
    'librar', 'librarian', 'archivist', 'archive', 'oral history', 'book club', 'reading room',
    'catalog', 'storytime', 'literacy', 'reading', 'books', 'a book', 'the book', 'my book',
    'literature', 'public library', 'school library', 'index', 'indexing', 'microfilm',
    'information science', 'reference desk', 'due date', 'overdue', 'bookmobile', 'book sale',
    'story hour', 'history project',
  ],
  mechanic: [
    'a mechanic', 'the mechanic', 'my mechanic', 'be a mechanic', 'become a mechanic',
    'as a mechanic', 'neighbourhood mechanic', 'garage', 'engines', 'an engine', 'the engine',
    'my engine', 'engine ', 'engine.',
    'engine?', 'engine!', 'engine,', 'engine repair', 'engine swap',
    'engine rebuild', 'classic car', 'classic cars', 'cars', 'my car', 'the car', 'car repair',
    'car restoration', 'car mechanic', 'fix cars', 'restore cars', 'restore a car', 'fix a car',
    'repair a car', 'work on cars', 'auto repair', 'auto shop', 'vehicle', 'vehicles',
    'motorcycle', 'motorcycles', 'transmission', 'piston', 'pistons', 'bodywork', 'restore',
    'restoring', 'restoration', 'repair', 'repairs', 'wrench', 'spanner', 'coupe', 'sedan',
    'tailpipe', 'carburettor', 'carburetor', 'oil change', 'two-bay',
  ],
  gardener: [
    'gardener', 'garden', 'gardening', 'gardens', 'botanical', 'botany', 'fynbos', 'protea',
    'proteas', 'seed bank', 'greenhouse', 'nursery', 'horticulture', 'pruning', 'prune',
    'compost', 'soil', 'mulch', 'weeding', 'weed', 'allotment', 'plant', 'plants', 'planting',
    'flowers', 'flower', 'bloom', 'blossom', 'seeds', 'seed saving', 'landscaping',
    'landscape garden', 'shade house', 'vegetable patch', 'vegetable garden', 'grow vegetables',
    'grow plants', 'raised beds', 'cutting', 'cuttings',
  ],
  organizer: [
    'organizer', 'organize', 'organizing', 'organiser', 'organise', 'tenant', 'tenants',
    'tenant union', 'tenants union', 'tenant rights', 'tenants rights', 'rent', 'rents',
    'rental', 'renting', 'eviction', 'evictions', 'evict', 'landlord', 'landlords', 'housing',
    'affordable housing', 'public housing', 'housing rights', 'union', 'unions',
    'community organizing', 'community organising', 'mutual aid', 'activist', 'activism',
    'campaign', 'petition', 'door knocking', 'door-knocking', 'city hall', 'lease', 'leases',
    'strike', 'mobilize', 'mobilise', 'grassroots', 'canvass', 'canvassing', 'clipboard',
    'tenant meeting', 'union meeting', 'community meeting', 'block club',
  ],
  carpenter: [
    'carpenter', 'carpentry', 'wood', 'woodwork', 'woodworking', 'woodworker', 'joinery',
    'joiner', 'timber', 'timber frame', 'furniture', 'furniture making', 'sawdust', 'chisel',
    'chisels', 'hand tools', 'hand tool', 'cabinet', 'cabinetry', 'cabinetmaker', 'mortise',
    'tenon', 'dovetail', 'workbench', 'wooden', 'hand plane', 'sanding', 'hand saw',
    'japanese saw', 'apprentice', 'apprenticeship', 'craft', 'craftsman', 'craftsmanship',
    'shavings', 'lathe', 'grain', 'workshop', 'build furniture', 'make furniture',
    'build a table', 'dining table', 'coffee table', 'a chair', 'the chair', 'chairs',
    'chair maker', 'chairmaking',
  ],
  ranger: [
    'ranger', 'park ranger', 'national park', 'trail', 'trails', 'trailhead', 'hiking', 'hike',
    'trek', 'trekking', 'mountaineer', 'mountaineering', 'mountain', 'mountains', 'climb',
    'climbing', 'summit', 'wilderness', 'wildlife', 'forest', 'forests', 'glacier', 'puma',
    'pumas', 'rescue', 'search and rescue', 'conservation', 'conservationist', 'ecolog',
    'backcountry', 'base camp', 'camping', 'outdoors', 'outdoor', 'tracker', 'tracking',
    'mountain rescue', 'park service', 'avalanche',
  ],
  tailor: [
    'tailor', 'tailoring', 'tailored', 'bespoke', 'a suit', 'the suit', 'suits', 'bespoke suit',
    'wedding suit', 'three-piece suit', 'three-piece', 'tuxedo', 'sew', 'sewing', 'seamstress',
    'seamster', 'garment', 'garments', 'fabric', 'fabrics', 'cloth', 'clothes', 'clothing',
    'alteration', 'alterations', 'needle', 'needles', 'thread', 'waistcoat', 'jacket', 'jackets',
    'dressmaker', 'suit fitting', 'final fitting', 'measurements', 'measurement', 'buttonhole',
    'lapel', 'lapels', 'sartorial', 'tailor shop', 'pinstripe', 'linen', 'wool', 'silk', 'hem',
    'hemming', 'embroidery', 'pattern cutting', 'pattern cutter',
  ],
  innkeeper: [
    'innkeeper', 'guesthouse', 'guest house', 'bed and breakfast', 'b&b', 'b and b', 'tavern',
    'publican', 'public house', 'pint', 'pints', 'pouring pints', 'behind the bar', 'bartender',
    'barkeep', 'bartending', 'pubs', 'pub owner', 'pub life', 'pub quiz', 'pub crawl',
    'pub ', 'pub?', 'pub.', 'pub!', 'pub,', 'local pub', 'village pub', 'country pub',
    'my local', 'run a pub', 'running a pub', 'inn ', 'inn?', 'inn.', 'inn!', 'inn,',
    "inn's", 'hospitality', 'hostel', 'hostelry', 'hotel', 'hotels', 'own a bar', 'run a bar',
    'buy a bar', 'work in a bar', 'work at a bar', 'tend bar', 'tending bar', 'bar owner',
    'bar staff', 'tuesday session', 'music session', 'music sessions', 'landlady', 'spare key',
  ],
}

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function countMatches(text, stem) {
  if (!stem) return 0
  const phraseBoundary = /\s/.test(stem) && /[a-z0-9]$/i.test(stem) ? '(?![a-z0-9])' : ''
  const pattern = new RegExp(`(?:^|[^a-z])${escapeRegExp(stem)}${phraseBoundary}`, 'g')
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
