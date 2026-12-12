const $ = (id) => document.getElementById(id)
const letters = (s) => [...s.toUpperCase()].filter((c) => c >= 'A' && c <= 'Z')
const num = (c) => c.charCodeAt(0) - 64
const sha256 = async (s) =>
  [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')

// Tabs: show only the section named in the URL
const show = () => {
  const id = location.hash.slice(1) || 'collide'
  document.querySelectorAll('main > section').forEach((s) => (s.hidden = s.id !== id))
  document.querySelectorAll('nav a').forEach((a) => a.classList.toggle('active', a.hash === `#${id}`))
  scrollTo(0, 0)
}
addEventListener('hashchange', show)
show()

// Clock
$('face').innerHTML =
  '<circle r="48" fill="none" stroke="currentColor" />' +
  [...Array(12)]
    .map((_, i) => {
      const a = ((i + 1) * Math.PI) / 6
      return `<text x="${38 * Math.sin(a)}" y="${-38 * Math.cos(a) + 3}" text-anchor="middle" font-size="9">${i + 1}</text>`
    })
    .join('') +
  '<line id="hand" y2="-30" stroke="var(--accent)" stroke-width="3" />'
const clock = () => {
  const h = Math.max(0, Math.floor(+$('hours').value))
  $('hand').setAttribute('transform', `rotate(${(h % 12) * 30})`)
  $('clock-out').textContent = `${h} = ${Math.floor(h / 12)} × 12 + ${h % 12}\n${h} mod 12 = ${h % 12}\n\nKept: ${h % 12}\nThrown away: ${Math.floor(h / 12)}`
}

// Collide
const toy1 = (w) => w.reduce((s, c) => s + num(c), 0) % 10
const toy2 = (w) => w.reduce((h, c) => (h * 31 + num(c)) % 100, 0)
const math = (w) => {
  const sum = w.reduce((s, c) => s + num(c), 0)
  let h = 0
  const steps = w.map((c) => `(${h} × 31 + ${num(c)}) mod 100 = ${(h = (h * 31 + num(c)) % 100)}`)
  return `${w.join('')}\n  Toy #1: ${w.map(num).join(' + ')} = ${sum}, mod 10 = ${sum % 10}\n  Toy #2: ${steps.join(' → ')}`
}
const collide = async () => {
  const [a, b] = ['a', 'b'].map((id) => letters($(id).value))
  const [sa, sb] = await Promise.all([a, b].map((w) => sha256(w.join(''))))
  let flipped = 0
  for (let i = 0; i < 64; i += 8) {
    let x = parseInt(sa.slice(i, i + 8), 16) ^ parseInt(sb.slice(i, i + 8), 16)
    for (; x; x >>>= 1) flipped += x & 1
  }
  const same = a.join('') === b.join('')
  const row = (name, x, y, note = '') =>
    `<tr><td>${name}</td><td>${x}</td><td>${y}</td><td>${!same && x === y ? '<mark>collision!</mark>' : note}</td></tr>`
  $('collide-out').innerHTML =
    '<tr><th>Hash</th><th>Word 1</th><th>Word 2</th><th></th></tr>' +
    row('Toy #1 (10 outputs)', toy1(a), toy1(b)) +
    row('Toy #2 (100 outputs)', toy2(a), toy2(b)) +
    row('SHA-256 (2<sup>256</sup> outputs)', sa.slice(0, 10) + '…', sb.slice(0, 10) + '…', `${flipped} of 256 bits differ`)
  $('collide-math').textContent = same ? 'Use two different words.' : `${math(a)}\n\n${math(b)}`
}

// Crack
const secret = 'pizza'
const target = await sha256(secret)
$('target').textContent = target
document.querySelectorAll('[data-digits]').forEach((btn) => {
  btn.onclick = async () => {
    const prefix = target.slice(0, +btn.dataset.digits)
    const start = performance.now()
    let tries = 0
    let found
    while (found === undefined) {
      const guesses = Array.from({ length: 2000 }, (_, i) => String(tries + i))
      const hashes = await Promise.all(guesses.map(sha256))
      const i = hashes.findIndex((h) => h.startsWith(prefix))
      if (i >= 0) found = [guesses[i], hashes[i]]
      tries += i >= 0 ? i + 1 : 2000
      $('break-out').textContent = `Looking for ${prefix}… ${tries.toLocaleString()} guesses`
      await new Promise((r) => setTimeout(r)) // let the page redraw between batches
    }
    const secs = (performance.now() - start) / 1000
    const rate = tries / secs
    const years = Math.log10(2 ** 256 / rate / 3.15e7)
    $('break-out').textContent =
      `Found: SHA-256("${found[0]}") = ${found[1]}\n` +
      `${tries.toLocaleString()} guesses in ${secs.toFixed(1)}s (expected about 16^${prefix.length} = ${(16 ** prefix.length).toLocaleString()})\n\n` +
      `At ${Math.round(rate).toLocaleString()} guesses/s, all 64 digits would take about 10^${Math.round(years)} years.\n` +
      `The universe is about 10^10 years old.`
  }
})

// Unlock
const isPrime = (n) => n > 1 && [...Array(n).keys()].slice(2).every((i) => n % i)
const powMod = (b, e, m) => {
  let r = 1
  for (let i = 0; i < e; i++) r = (r * b) % m
  return r
}
const rsa = () => {
  const [p, q, e, x] = ['p', 'q', 'e', 'x'].map((id) => Math.floor(+$(id).value))
  const n = p * q
  const phi = (p - 1) * (q - 1)
  const d = [...Array(phi).keys()].find((d) => (e * d) % phi === 1)
  const out = $('rsa-out')
  if (!isPrime(p) || !isPrime(q) || p === q || n > 10000) return (out.textContent = 'Pick two different primes under 100.')
  if (d === undefined) return (out.textContent = `e = ${e} shares a factor with (p−1)(q−1) = ${phi}. Try another e, like 3, 5, or 7.`)
  if (x < 0 || x >= n) return (out.textContent = `The message must be a number from 0 to ${n - 1}.`)
  const y = powMod(x, e, n)
  out.textContent =
    `Public:  n = ${p} × ${q} = ${n},  e = ${e}\n` +
    `Secret:  d = ${d}, because ${e} × ${d} = ${e * d} = 1 more than a multiple of (${p}−1)(${q}−1) = ${phi}\n\n` +
    `Lock:    y = ${x}^${e} mod ${n} = ${y}\n` +
    `Unlock:  ${y}^${d} mod ${n} = ${powMod(y, d, n)}  ✓`
}

$('hours').oninput = clock
for (const id of ['a', 'b']) $(id).oninput = collide
for (const id of ['p', 'q', 'e', 'x']) $(id).oninput = rsa
clock()
collide()
rsa()
