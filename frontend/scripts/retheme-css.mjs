import fs from 'node:fs'
import path from 'node:path'

const dirs = process.argv.slice(2)
const map = [
  [/#667eea/gi, 'var(--primary)'],
  [/#5568d3/gi, 'var(--primary-hover)'],
  [/#764ba2/gi, 'var(--primary-hover)'],
  [/#e74c3c/gi, 'var(--primary)'],
  [/#c0392b/gi, 'var(--primary-hover)'],
  [/#8a250c/gi, 'var(--primary-hover)'],
  [/var\(--torii-red-dark\)/g, 'var(--primary-hover)'],
  [/var\(--torii-red\)/g, 'var(--primary)'],
  [/var\(--sakura-pink-light\)/g, 'var(--primary-soft)'],
  [/var\(--sakura-pink\)/g, 'var(--primary-soft)'],
  [/var\(--ink-black\)/g, 'var(--text)'],
  [/var\(--paper-white\)/g, 'var(--bg)'],
  [/#2d3748/gi, 'var(--text)'],
  [/#2c3e50/gi, 'var(--text)'],
  [/#4a5568/gi, 'var(--text-muted)'],
  [/#718096/gi, 'var(--text-muted)'],
  [/#e2e8f0/gi, 'var(--border)'],
  [/#f7fafc/gi, 'var(--bg)'],
  [/#f0f4ff/gi, 'var(--primary-soft)'],
  [/#ffb8c6|#f472b6|#fb7185|#db2777/gi, 'var(--primary)'],
  [/#ffd89b|#ffecb3/gi, 'var(--warning)'],
  [/#f0fff4|#dcfce7/gi, 'var(--success-soft)'],
  [/#48bb78|#15803d|#2f855a/gi, 'var(--success)'],
  [/#fff5f5|#ffe5e5/gi, 'var(--danger-soft)'],
  [/rgba\(\s*(231,\s*76,\s*60|230,\s*74,\s*25|102,\s*126,\s*234)\s*,/g, 'rgba(59, 111, 216,'],
  [/rgba\(\s*(255,\s*117,\s*140|244,\s*114,\s*182)\s*,/g, 'rgba(59, 111, 216,'],
  [/rgba\(\s*0,\s*0,\s*0,/g, 'rgba(31, 42, 68,'],
]
for (const d of dirs) {
  for (const f of fs.readdirSync(d).filter((x) => x.endsWith('.css'))) {
    const p = path.join(d, f)
    let c = fs.readFileSync(p, 'utf8')
    for (const [re, to] of map) c = c.replace(re, to)
    fs.writeFileSync(p, c)
  }
}
