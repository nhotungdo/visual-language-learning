import { createContext, useContext } from 'react'
import { defaultCharacters } from './characterData'
import type { Side } from './types'

export const CharacterContext = createContext<{
  selected: [string, string]
  choose: (side: Side, id: string) => void
  openPicker: (side?: Side) => void
}>({ selected: defaultCharacters, choose: () => {}, openPicker: () => {} })
export const useCharacters = () => useContext(CharacterContext)
