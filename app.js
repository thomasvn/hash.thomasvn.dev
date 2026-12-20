const $ = (id) => document.getElementById(id)
const sha256 = async (s) =>
  [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
const letters = (s) => [...s.toLowerCase()].filter((c) => c >= 'a' && c <= 'z')
const num = (c) => c.charCodeAt(0) - 96
const common = ['123456', 'password', '123456789', 'qwerty', '12345678', '111111', 'iloveyou', 'princess', 'admin', 'welcome',
  'monkey', 'football', 'letmein', 'abc123', 'master', 'shadow', 'baseball', 'sunshine', 'dragon', 'trustno1']

// Tabs: show only the section named in the URL
const show = () => {
  const id = location.hash.slice(1) || 'home'
  document.querySelectorAll('main > section').forEach((s) => (s.hidden = s.id !== id))
  // Inner pages get a one-line masthead: Hashes / Passwords / 1. Shift letters
  document.body.classList.toggle('home', id === 'home')
  const page = document.querySelector(`#home a[href="#${id}"]`)
  const level = id.startsWith('level')
  $('crumb').innerHTML = page ? ` / <a href="#">${level ? 'Passwords' : 'Learn'}</a> / ${level ? id.slice(5) + '. ' : ''}${page.textContent}` : ''
  scrollTo(0, 0)
}
addEventListener('hashchange', show)
show()

// Every level stores f(password) and logs you in when f(your guess) matches what's stored
const level = (id, users, f, explain = f) => {
  const q = (sel) => $(id).querySelector(sel)
  const stored = {}
  const cracked = new Set()
  const cell = (u, s) => {
    s = String(s).length > 24 ? s.slice(0, 24) + '…' : s
    return cracked.has(u) ? `<s>${s}</s> cracked` : s
  }
  const table = () =>
    (q('.db').innerHTML = '<tr><th>User</th><th>Stored</th></tr>' + Object.entries(stored).map(([u, s]) => `<tr><td>${u}</td><td>${cell(u, s)}</td></tr>`).join(''))
  const draw = async () => {
    for (const u in users) stored[u] = await f(users[u], u)
    table()
    q('.out').textContent = await explain(q('.try').value)
  }
  q('.try').oninput = async () => (q('.out').textContent = await explain(q('.try').value))
  if (q('.login'))
    q('.login').onclick = async () => {
      const u = q('.user').value
      const ok = u in stored && letters(q('.pass').value).length > 0 && (await f(q('.pass').value, u)) === stored[u]
      q('.result').textContent = ok ? `Logged in as ${u} ✓` : `Wrong password for ${u}.`
      // Solved by logging in as the user the login box starts with
      if (ok && u === q('.user').defaultValue) q('.win').hidden = false
    }
  draw()
  return { q, stored, cracked, table, draw }
}

// Level 1: shift each letter by one
const shift = (s) => s.replace(/[a-z]/g, (c) => String.fromCharCode(((num(c) % 26) + 97)))
level('level1', { alice: 'sunshine', bob: 'dragon', carol: 'monkey', dana: 'cat' }, shift, (s) => `${s} → ${shift(s)}`)

// Level 2: add the letters, keep the last digit (mod 10). Alice and bob collide in plain sight: 109 and 59.
const total = (s) => letters(s).reduce((t, c) => t + num(c), 0)
const users2 = { alice: 'sunshine', bob: 'dragon', carol: 'monkey', dana: 'bag' }
level('level2', users2, (s) => total(s) % 10, (s) =>
  `${letters(s).map((c) => `${c}=${num(c)}`).join(' + ')} = ${total(s)}\nlast digit: ${total(s) % 10}`)

// The dial: ticks 0–9, a notch per stored value, and a hand that turns 36° per letter point as you type the password, keeping whole laps
const pt = (v, r) => [150 + r * Math.sin(v * Math.PI / 5), 95 - r * Math.cos(v * Math.PI / 5)]
const line = ([x1, y1], [x2, y2], w = 1) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#000" stroke-width="${w}"/>`
const notches = {}
for (const [u, p] of Object.entries(users2)) (notches[total(p) % 10] ||= []).push(u)
let svg = '<circle cx="150" cy="95" r="62" fill="none" stroke="#000"/>'
for (let v = 0; v < 10; v++) {
  const [x, y] = pt(v, 47)
  svg += line(pt(v, 62), pt(v, 56)) + `<text x="${x}" y="${y + 5}" text-anchor="middle">${v}</text>`
  if (!notches[v]) continue
  const [lx, ly] = pt(v, 80)
  svg += line(pt(v, 62), pt(v, 70), 3) +
    `<text x="${lx}" y="${ly + 5}" text-anchor="${lx < 140 ? 'end' : lx > 160 ? 'start' : 'middle'}" font-style="italic">${notches[v].join(', ')}</text>`
}
const dial = $('level2').querySelector('.dial')
dial.innerHTML = svg + line([150, 95], [150, 60], 2).replace('<line', '<line class="hand"')
const turn = (s) => (dial.querySelector('.hand').style.transform = `rotate(${total(s) * 36}deg)`)
$('level2').querySelector('.pass').oninput = (e) => turn(e.target.value)

// Level 3: multiply as you go with a bigger remainder, then SHA-256 (collision search only)
// New passwords: sunshine and dragon were already decoded in level 1. Bob and carol share one.
const users = { alice: 'letmein', bob: 'football', carol: 'football', dave: 'velvet otter tax mailbox' }
const mix = (s, m) => letters(s).reduce((h, c) => (h * 31 + num(c)) % m, 0)
const hash3 = async (s) => ($('size').value === 'sha' ? sha256(s) : mix(s, +$('size').value))
const l3 = level('level3', users, hash3)
$('size').onchange = l3.draw
const word = (i) => {
  let s = ''
  for (i++; i; i = Math.floor((i - 1) / 26)) s = String.fromCharCode(97 + ((i - 1) % 26)) + s
  return s
}
$('search').onclick = () => {
  const out = $('level3').querySelector('.found')
  const m = $('size').value
  if (m === 'sha') {
    out.textContent =
      'SHA-256 has 2^256 outputs. Trying a million a second, this search would take about 10^63 years.\nThe universe is about 10^10 years old. Nobody has ever found a SHA-256 collision.'
    return ($('level3').querySelector('.win').hidden = false)
  }
  const start = performance.now()
  let i = 0
  while (mix(word(i), +m) !== l3.stored.alice) i++
  out.textContent = `Found "${word(i)}" after ${(i + 1).toLocaleString()} tries in ${((performance.now() - start) / 1000).toFixed(2)}s.\nIt hashes to the same value as alice's password, so it would log in as her.`
}

// Level 4: SHA-256, attacked by guessing
const l4 = level('level4', users, sha256)

// Level 5: per-user salt, then SHA-256 repeated 1,000 times
const salts = { alice: 'k3p9', bob: 'z81q', carol: 'm4tw', dave: 'q0xe' }
const slow = async (s, u) => {
  let h = salts[u] + s
  for (let i = 0; i < 1000; i++) h = await sha256(h)
  return `${salts[u]}:${h}`
}
const l5 = level('level5', users, slow, async (s) => `"${salts.alice}" + "${s}", hashed 1,000 times → ${(await slow(s, 'alice')).slice(5)}`)

// Guess box: hash each guess and check it against every account. Without salt, one hash covers every row;
// with salt, every user needs their own slow hash (1,000 SHA-256 rounds).
const time = (secs) =>
  secs < 120 ? `${Math.round(secs)} seconds` : secs < 7200 ? `${Math.round(secs / 60)} minutes`
    : secs < 172800 ? `${Math.round(secs / 3600)} hours` : secs < 3.15e7 ? `${Math.round(secs / 86400)} days` : `${Math.round(secs / 3.15e7)} years`
const crack = (l, f, { salted, win }) => {
  const { q } = l
  let guesses = 0, hashes = 0, misses = 0
  const attempt = async (words) => {
    q('.attack').textContent = 'Hashing…'
    const start = performance.now()
    const hits = []
    let cost = 0
    for (const p of words) {
      const memo = {}
      for (const u in l.stored) {
        const key = salted ? u : ''
        if (!(key in memo)) (memo[key] = await f(p, u)), (cost += salted ? 1000 : 1)
        if (memo[key] === l.stored[u] && !l.cracked.has(u)) l.cracked.add(u), hits.push(`${u} ("${p}")`)
      }
    }
    const secs = (performance.now() - start) / 1000
    guesses += words.length
    hashes += cost
    misses += hits.length ? 0 : 1
    l.table()
    const plural = (n, w) => `${n.toLocaleString()} ${w}${n === 1 ? '' : 'es'}`
    q('.attack').textContent =
      (hits.length ? `Cracked ${hits.join(', ')}!` : 'No matches found.') +
      `\n${words.length === 1 ? 'That guess' : `Those ${words.length} guesses`} cost ${salted ? `${Object.keys(l.stored).length} users × 1,000 = ` : ''}${plural(cost, 'hash')} (${secs.toFixed(2)}s).` +
      (salted ? ` In level 4 ${words.length === 1 ? 'it' : 'they'} cost ${plural(words.length, 'hash')}.` : '') +
      `\nSo far: ${plural(guesses, 'guess')}, ${plural(hashes, 'hash')}.` +
      `\nAt this speed, the 10 million most common passwords would take ${time((secs / words.length) * 1e7)}.`
    if (misses >= 3) q('.unlock').hidden = false
    if (win()) q('.win').hidden = false
  }
  q('.guessbox').onsubmit = (e) => {
    e.preventDefault()
    const p = q('.guessword').value.trim().toLowerCase()
    if (p) attempt([p])
  }
  q('.list').onclick = () => attempt(common)
}
crack(l4, sha256, { salted: false, win: () => l4.cracked.size >= 3 })
crack(l5, slow, { salted: true, win: () => l5.cracked.size >= 1 })
