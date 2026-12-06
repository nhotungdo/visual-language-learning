import fs from 'node:fs'
const p = 'src/pages/ProfilePage.css'
let c = fs.readFileSync(p, 'utf8')
c = c.replace(/(\.profile-page \{[^}]*?)background: [^;]+;/, '$1background: var(--bg);')
c = c.replace(/\.profile-header h1 \{([^}]*?)color: white;/, '.profile-header h1 {$1color: var(--text);')
c = c.replace(/\.back-button \{([^}]*?)background: rgba\(255, 255, 255, 0\.\d+\);/, '.back-button {$1background: var(--primary);')
fs.writeFileSync(p, c)
console.log(c.slice(0, 160))
