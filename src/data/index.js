import founder from './founder'
import operator from './operator'
import scholar from './scholar'
import entrepreneur from './entrepreneur'
import artist from './artist'
import wanderer from './wanderer'
import cricketer from './cricketer'
import footballer from './footballer'
import actor from './actor'
import caretaker from './caretaker'
import anchor from './anchor'
import seeker from './seeker'
import teacher from './teacher'

export const ARCHETYPES = [
  founder,
  operator,
  scholar,
  entrepreneur,
  artist,
  wanderer,
  cricketer,
  footballer,
  actor,
  caretaker,
  anchor,
  seeker,
  teacher,
]

export const GROUPS = [
  { id: 'reach', label: 'VECTOR I — WHAT YOU CHASE' },
  { id: 'expression', label: 'VECTOR II — WHAT YOU EXPRESS' },
  { id: 'ground', label: 'VECTOR III — WHAT YOU KEEP' },
]

export const ARCHETYPES_BY_ID = Object.fromEntries(
  ARCHETYPES.map((archetype) => [archetype.id, archetype]),
)
