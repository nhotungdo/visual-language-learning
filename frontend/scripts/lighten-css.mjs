// One-off: convert dark game stylesheet colors into a light study palette.
import fs from 'node:fs'

const files = process.argv.slice(2)

function hexToRgba(h) {
  h = h.slice(1)
  if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('')
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16)
  const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1
  return [r, g, b, a]
}
function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  let h = 0, s = 0
  const l = (max + min) / 2
  const d = max - min
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1))
    if (max === r) h = ((g - b) / d) % 6
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
    h *= 60
    if (h < 0) h += 360
  }
  return [h, s, l]
}
function hslToRgb(h, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2
  let [r, g, b] = [0, 0, 0]
  if (h < 60) [r, g, b] = [c, x, 0]
  else if (h < 120) [r, g, b] = [x, c, 0]
  else if (h < 180) [r, g, b] = [0, c, x]
  else if (h < 240) [r, g, b] = [0, x, c]
  else if (h < 300) [r, g, b] = [x, 0, c]
  else [r, g, b] = [c, 0, x]
  return [r, g, b].map((v) => Math.round((v + m) * 255))
}
function fmt(r, g, b, a) {
  const hx = (n) => n.toString(16).padStart(2, '0')
  let s = '#' + hx(r) + hx(g) + hx(b)
  if (a < 1) s += hx(Math.round(a * 255))
  return s
}
function convert(r, g, b, a) {
  // neutral black/white overlays -> navy tint
  if (r === g && g === b && (r === 0 || r === 255)) {
    return a < 1 ? fmt(31, 42, 68, a * (r === 0 ? 0.45 : 1)) : fmt(31, 42, 68, 1)
  }
  let [h, s, l] = rgbToHsl(r, g, b)
  if (h > 170 && h < 200) h = 218 // cyan -> blue
  if (h > 260 && h < 300) h = 255 // purple -> indigo
  let nl
  if (l < 0.3) nl = 0.93 - l * 0.6 // dark surfaces -> light surfaces
  else if (l > 0.55) nl = Math.min(0.42, 1.05 - l) // light text/accents -> readable dark
  else nl = 0.9 - l * 0.8
  s = Math.min(s, 0.7) * (nl > 0.8 ? 0.45 : 0.9)
  const [R, G, B] = hslToRgb(h, s, nl)
  return fmt(R, G, B, a)
}

for (const f of files) {
  let css = fs.readFileSync(f, 'utf8')
  css = css.replace(/#[0-9a-fA-F]{8}\b|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3,4}\b/g, (m) => {
    const [r, g, b, a] = hexToRgba(m)
    return convert(r, g, b, a)
  })
  css = css.replace(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)(?:[\s,/]+([\d.]+))?\s*\)/g, (_, r, g, b, a) =>
    convert(+r, +g, +b, a === undefined ? 1 : +a))
  css = css.replace(/color-scheme:dark/g, 'color-scheme:light')
  fs.writeFileSync(f, css)
  console.log('converted', f)
}
