import { TENSES_SECTION } from './tenses'
import { PARTS_OF_SPEECH_SECTION } from './partsOfSpeech'
import { SENTENCE_STRUCTURES_SECTION } from './sentenceStructures'
import { QUESTION_TYPES_SECTION } from './questionTypes'
import { COMMON_STRUCTURES_SECTION } from './commonStructures'
import { GRAMMAR_IMPORTANCE, GRAMMAR_ROADMAP } from './roadmap'
import { GRAMMAR_EXERCISES } from './exercises'

export const THEORY_SECTIONS = [
  TENSES_SECTION,
  PARTS_OF_SPEECH_SECTION,
  SENTENCE_STRUCTURES_SECTION,
  QUESTION_TYPES_SECTION,
  COMMON_STRUCTURES_SECTION,
]

// Flat map of every grammar lesson item by id for search, roadmap jumps & mastery tracking
export const ALL_LESSONS = THEORY_SECTIONS.flatMap((section) =>
  section.groups.flatMap((group) =>
    group.items.map((item) => ({
      ...item,
      sectionId: section.id,
      sectionNumber: section.number,
      sectionTitle: section.shortTitle,
      groupId: group.id,
      groupCode: group.code,
      groupTitle: group.title,
    })),
  ),
)

export const LESSON_BY_ID = Object.fromEntries(ALL_LESSONS.map((l) => [l.id, l]))

export {
  TENSES_SECTION,
  PARTS_OF_SPEECH_SECTION,
  SENTENCE_STRUCTURES_SECTION,
  QUESTION_TYPES_SECTION,
  COMMON_STRUCTURES_SECTION,
  GRAMMAR_IMPORTANCE,
  GRAMMAR_ROADMAP,
  GRAMMAR_EXERCISES,
}
