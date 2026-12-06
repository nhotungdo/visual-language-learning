import fs from 'node:fs'
for (const f of ['src/pages/ExercisePage.css', 'src/pages/RoadmapPage.css']) {
  let c = fs.readFileSync(f, 'utf8')
  c = c.replace(/(^|\n)[^{}\n]*jlpt[^{}]*\{[^{}]*\}\n?/gi, '$1')
  fs.writeFileSync(f, c)
}
const p = 'src/components/VocabularyFilterBar.jsx'
let j = fs.readFileSync(p, 'utf8')
j = j.replace(', JLPT: N5..N1', '').replace('EN -> IELTS, JP -> JLPT', 'EN -> IELTS').replace("{ EN: 'IELTS', JP: 'JLPT' }", "{ EN: 'IELTS' }")
fs.writeFileSync(p, j)
