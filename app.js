const $ = (id) => document.getElementById(id)
const letters = (s) => [...s.toUpperCase()].filter((c) => c >= 'A' && c <= 'Z')
const num = (c) => c.charCodeAt(0) - 64
const sha256 = async (s) =>
  [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')

// 1. Clock math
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

// 2. Toy hash lab
const lab = async () => {
  const w = letters($('word').value)
  const sum = w.reduce((s, c) => s + num(c), 0)
  $('toy1').textContent = `${w.map((c) => `${c}=${num(c)}`).join(' + ')} = ${sum}\n${sum} mod 10 = ${sum % 10}`

  let h = 0
  $('toy2').textContent =
    'h = 0\n' +
    w.map((c) => `${c}: (${h} × 31 + ${num(c)}) mod 100 = ${(h = (h * 31 + num(c)) % 100)}`).join('\n') +
    `\nhash = ${h}`

  // Avalanche: change the last letter to the next one (Z wraps to A)
  const word = w.join('')
  const last = w.at(-1) || 'A'
  const twin = word.slice(0, -1) + String.fromCharCode(((num(last) % 26) + 65))
  const [a, b] = await Promise.all([sha256(word), sha256(twin)])
  let flipped = 0
  for (let i = 0; i < 64; i += 8) {
    let x = parseInt(a.slice(i, i + 8), 16) ^ parseInt(b.slice(i, i + 8), 16)
    for (; x; x >>>= 1) flipped += x & 1
  }
  const mark = [...b].map((c, i) => (c === a[i] ? c : `<mark>${c}</mark>`)).join('')
  $('sha').innerHTML = `${word.padEnd(twin.length)}  ${a}\n${twin}  ${mark}\n\n${flipped} of 256 bits flipped`
}

// 3. Break my hash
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

// 4. Toy RSA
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
$('word').oninput = lab
for (const id of ['p', 'q', 'e', 'x']) $(id).oninput = rsa
clock()
lab()
rsa()
