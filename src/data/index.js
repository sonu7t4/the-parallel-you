import founder from './founder'
import artist from './artist'
import wanderer from './wanderer'
import operator from './operator'
import scholar from './scholar'
import caretaker from './caretaker'
import anchor from './anchor'
import seeker from './seeker'

export const ARCHETYPES = [
  founder,
  artist,
  wanderer,
  operator,
  scholar,
  caretaker,
  anchor,
  seeker,
]

export const GROUPS = [
  { id: 'reach', label: 'VECTOR I — WHAT YOU CHASE' },
  { id: 'expression', label: 'VECTOR II — WHAT YOU EXPRESS' },
  { id: 'ground', label: 'VECTOR III — WHAT YOU KEEP' },
]

export const ARCHETYPES_BY_ID = Object.fromEntries(
  ARCHETYPES.map((archetype) => [archetype.id, archetype]),
)
