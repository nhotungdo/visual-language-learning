import { GameBackendProvider } from './game/BackendContext'
import ArenaExperience from './game/ArenaExperience'

export default function ArenaRoute({ onFullscreenChange, userName }) {
  return (
    <GameBackendProvider>
      <ArenaExperience onFullscreenChange={onFullscreenChange} userName={userName} />
    </GameBackendProvider>
  )
}
