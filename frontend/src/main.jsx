import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './game/game.css'
import './game/characters.css'
import './game/backend.css'
import App from './game/App.tsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
