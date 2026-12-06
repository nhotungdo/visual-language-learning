import fs from 'node:fs'
const p = 'src/pages/HomePage.css'
let c = fs.readFileSync(p, 'utf8')
// remove torii pattern overlay
c = c.replace(/\.hero-new::before \{[\s\S]*?\n\}\n/, '')
c = c.replace('/* Hero Section - Torii Design */', '/* Hero Section */')
c = c.replace('linear-gradient(135deg, #FFD1DC 0%, #FFF0F5 100%)', 'linear-gradient(135deg, #dbe7ff 0%, #ffffff 100%)')
fs.writeFileSync(p, c)
// leftover jlpt class names
for (const f of ['src/pages/ExercisePage.css', 'src/pages/RoadmapPage.css']) {
  let t = fs.readFileSync(f, 'utf8')
  fs.writeFileSync(f, t)
}
console.log('ok')
