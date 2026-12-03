let context: AudioContext | null = null
let muted = false
export function setMuted(value: boolean) { muted = value; if (value) window.speechSynthesis?.cancel() }
export function unlockAudio() { try { context ??= new AudioContext(); void context.resume() } catch { /* Audio is optional. */ } }
export function speak(word: string) {
  if (muted || !('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(word)
  utterance.lang = 'en-US'; utterance.rate = .82
  window.speechSynthesis.speak(utterance)
}
export function playSound(kind: 'slash' | 'hit' | 'ultimate' | 'victory' | 'click') {
  if (muted) return
  try {
    unlockAudio()
    if (!context) return
    const ctx = context
    const tone = (frequency: number, delay: number, duration: number, type: OscillatorType = 'sine', volume = .09) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain(), now = ctx.currentTime + delay
      osc.type = type; osc.frequency.setValueAtTime(frequency, now)
      osc.frequency.exponentialRampToValueAtTime(kind === 'victory' ? frequency : Math.max(30, frequency / 5), now + duration)
      gain.gain.setValueAtTime(0, now); gain.gain.linearRampToValueAtTime(volume, now + .015); gain.gain.exponentialRampToValueAtTime(.001, now + duration)
      osc.connect(gain); gain.connect(ctx.destination); osc.start(now); osc.stop(now + duration)
    }
    if (kind === 'victory') [392, 494, 587, 784].forEach((f, i) => tone(f, i * .14, .45, 'triangle'))
    else if (kind === 'ultimate') { tone(85, 0, 1, 'sawtooth', .12); tone(700, .16, .6, 'triangle'); tone(45, .25, .8, 'sine', .2) }
    else if (kind === 'hit') { tone(120, 0, .25, 'square'); tone(55, .04, .35, 'sine', .16) }
    else if (kind === 'slash') { tone(1100, 0, .22, 'sawtooth', .055); tone(180, .12, .2, 'triangle') }
    else tone(650, 0, .08, 'sine', .04)
  } catch { /* A browser without audio can still play the game. */ }
}
