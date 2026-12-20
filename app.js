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
  document.querySelectorAll('nav a').forEach((a) => a.classList.toggle('active', a.hash === `#${id}`))
  // Inner pages get a one-line masthead: Hashes / Passwords / 1. Disguise
  document.body.classList.toggle('home', id === 'home')
  const page = document.querySelector(`nav a[href="#${id}"]`)
  $('crumb').innerHTML = page ? ` / <a href="#">${id.startsWith('level') ? 'Passwords' : 'Learn'}</a> / ${page.textContent}` : ''
  scrollTo(0, 0)
}
addEventListener('hashchange', show)
show()

// Every level stores f(password) and logs you in when f(your guess) matches what's stored
const level = (id, users, f, explain = f) => {
  const q = (sel) => $(id).querySelector(sel)
  const stored = {}
  const draw = async () => {
    for (const u in users) stored[u] = await f(users[u], u)
    q('.db').innerHTML =
      '<tr><th>User</th><th>Stored</th></tr>' +
      Object.entries(stored).map(([u, s]) => `<tr><td>${u}</td><td>${String(s).length > 24 ? s.slice(0, 24) + '…' : s}</td></tr>`).join('')
    q('.out').textContent = await explain(q('.try').value)
  }
  q('.try').oninput = async () => (q('.out').textContent = await explain(q('.try').value))
  q('.login').onclick = async () => {
    const u = q('.user').value
    const ok = u in stored && (await f(q('.pass').value, u)) === stored[u]
    q('.result').textContent = ok ? `Logged in as ${u} ✓` : `Wrong password for ${u}.`
    // Levels without a guess attack are solved by logging in as the user the login box starts with
    if (ok && !q('.guess') && u === q('.user').defaultValue) q('.win').hidden = false
  }
  // Attacker's shortcut: hash each common password and compare with every stored value
  if (q('.guess'))
    q('.guess').onclick = async () => {
      const start = performance.now()
      const found = {}
      let tries = 0
      for (const u in stored)
        for (const p of common) {
          tries++
          if ((await f(p, u)) === stored[u]) {
            found[u] = p
            break
          }
          q('.attack').textContent = `Guessing… ${tries} guesses`
        }
      const secs = (performance.now() - start) / 1000
      q('.attack').textContent =
        Object.keys(stored).map((u) => `${u}: ${found[u] ? `"${found[u]}"` : 'not in the list'}`).join('\n') +
        `\n\n${tries} guesses in ${secs.toFixed(3)}s = ${Math.round(tries / secs).toLocaleString()} guesses/s`
      if (id !== 'level3' || $('size').value === 'sha') q('.win').hidden = false
    }
  draw()
  return { stored, draw }
}

// Level 1: shift each letter by one
const shift = (s) => s.replace(/[a-z]/g, (c) => String.fromCharCode(((num(c) % 26) + 97)))
level('level1', { alice: 'sunshine', bob: 'dragon', carol: 'monkey', dana: 'cat' }, shift, (s) => `${s} → ${shift(s)}`)

// Level 2: add the letters, mod 100
const sum = (s) => letters(s).reduce((t, c) => t + num(c), 0) % 100
level('level2', { alice: 'sunshine', bob: 'dragon', carol: 'monkey', dana: 'bad' }, sum, (s) => {
  const t = letters(s).reduce((t, c) => t + num(c), 0)
  return `${letters(s).map((c) => `${c}=${num(c)}`).join(' + ')} = ${t}\n${t} mod 100 = ${t % 100}`
})

// Level 3: multiply as you go with a bigger remainder, then SHA-256
const users = { alice: 'sunshine', bob: 'dragon', carol: 'dragon', dave: 'correct horse battery staple' }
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
  const out = $('level3').querySelector('.attack')
  const m = $('size').value
  if (m === 'sha')
    return (out.textContent =
      'SHA-256 has 2^256 outputs. Trying a million a second, a search would take about 10^63 years.\nThe universe is about 10^10 years old. Nobody has ever found a SHA-256 collision.')
  const start = performance.now()
  let i = 0
  while (mix(word(i), +m) !== l3.stored.alice) i++
  $('level3').querySelector('.pass').value = word(i)
  out.textContent = `Found "${word(i)}" after ${(i + 1).toLocaleString()} tries in ${((performance.now() - start) / 1000).toFixed(2)}s.\nIt's in the login box: it logs in as alice.`
}

// Level 4: per-user salt, then SHA-256 repeated 1,000 times
const salts = { alice: 'k3p9', bob: 'z81q', carol: 'm4tw', dave: 'q0xe' }
const slow = async (s, u) => {
  let h = salts[u] + s
  for (let i = 0; i < 1000; i++) h = await sha256(h)
  return `${salts[u]}:${h}`
}
level('level4', users, slow, async (s) => `"${salts.alice}" + "${s}", hashed 1,000 times → ${(await slow(s, 'alice')).slice(5)}`)
