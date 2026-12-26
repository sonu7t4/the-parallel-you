import founder from './founder'
import operator from './operator'
import scholar from './scholar'
import entrepreneur from './entrepreneur'
import surgeon from './surgeon'
import architect from './architect'
import lawyer from './lawyer'
import pilot from './pilot'
import diplomat from './diplomat'
import inventor from './inventor'
import journalist from './journalist'
import investor from './investor'
import commander from './commander'
import chef from './chef'
import curator from './curator'
import artist from './artist'
import wanderer from './wanderer'
import cricketer from './cricketer'
import footballer from './footballer'
import actor from './actor'
import dancer from './dancer'
import director from './director'
import writer from './writer'
import singer from './singer'
import comedian from './comedian'
import designer from './designer'
import boxer from './boxer'
import magician from './magician'
import skateboarder from './skateboarder'
import conductor from './conductor'
import caretaker from './caretaker'
import anchor from './anchor'
import seeker from './seeker'
import teacher from './teacher'
import farmer from './farmer'
import nurse from './nurse'
import pastor from './pastor'
import librarian from './librarian'
import mechanic from './mechanic'
import gardener from './gardener'
import organizer from './organizer'
import carpenter from './carpenter'
import ranger from './ranger'
import tailor from './tailor'
import innkeeper from './innkeeper'

export const ARCHETYPES = [
  founder,
  operator,
  scholar,
  entrepreneur,
  surgeon,
  architect,
  lawyer,
  pilot,
  diplomat,
  inventor,
  journalist,
  investor,
  commander,
  chef,
  curator,
  artist,
  wanderer,
  cricketer,
  footballer,
  actor,
  dancer,
  director,
  writer,
  singer,
  comedian,
  designer,
  boxer,
  magician,
  skateboarder,
  conductor,
  caretaker,
  anchor,
  seeker,
  teacher,
  farmer,
  nurse,
  pastor,
  librarian,
  mechanic,
  gardener,
  organizer,
  carpenter,
  ranger,
  tailor,
  innkeeper,
]

export const GROUPS = [
  { id: 'reach', label: 'VECTOR I — WHAT YOU CHASE' },
  { id: 'expression', label: 'VECTOR II — WHAT YOU EXPRESS' },
  { id: 'ground', label: 'VECTOR III — WHAT YOU KEEP' },
]

export const ARCHETYPES_BY_ID = Object.fromEntries(
  ARCHETYPES.map((archetype) => [archetype.id, archetype]),
)
