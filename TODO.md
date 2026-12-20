# TODO

## Feedback

- [x] **Landing page**: the home page shows a small logo and two sentences on what the site is and why (a dinner party about post-quantum cryptography), with the same nav to Play or Learn, instead of opening on level 1.
- [x] **Level 1 target**: the challenge is to log in as dana, not alice, so the player applies the pattern themselves. Level 2 had the same issue (its 109 mod 100 = 9 example is alice's stored value), so it targets dana too. Levels 3 and 4 attack everyone at once, so they stay.
- [x] **Level 1 password**: dana's password is the three-letter "cat" (stored "dbu"), so decoding the shift takes less mental work.
- [ ] **Logo**: Revisit the logo. Current one is a placeholder; I want something slicker, cooler, and cuter.
- [x] **Landing page redesign (pick one)**: built 1, the contents page.
  1. Contents page (recommended): small logo beside the title, a one-paragraph dinner-party story, then tracks as small-caps headings with numbered levels and a one-line italic description each. Future tracks greyed out as "coming". One left edge throughout.
  2. Type to hash: the hero is one input showing a live SHA-256 digest ("Type anything. Watch it become a fingerprint."), then one "Start: break into passwords →" link.
  3. Title page: centered frontispiece with a small logo, letter-spaced HASHES, an italic subtitle, a short rule, the story, and roman-numeral tracks.
  - Either way: shrink the inner-page masthead to one line (e.g. "Hashes / Passwords / 1. Disguise"). Pick the logo after the layout; a small flat or line mark fits better than the glossy render.
- [x] **Shorter intro**: the landing text is "Explain and explore hashes simply. It started at a dinner party about post-quantum cryptography."
- [x] **No beta tag**: removed the "beta" label next to the title.
- [x] **One-line masthead**: level and lesson pages show one line, "Hashes / Passwords / 1. Disguise"; the landing page keeps the full header.
- [x] **Easier level 2**: dana's password is "bad" (2 + 1 + 4 = 7), so one letter, "g", collides.
- [x] **One-way first**: "What's a hash" opens with the one-way idea (easy X → Y, very hard Y → X), why sites store password hashes, and that the only attack is guessing.
- [ ] **Coherence**: hook the repo up to Coherence like the user's other repos.

## Later

- **Math of functions**: lessons that tie each level back to functions in math, at the most basic level. f(x) = x + 1 can be undone (inverse f⁻¹(x) = x − 1, level 1); f(x) = x mod 100 can't, because many x share one output (not one-to-one, level 2); mixing and huge outputs (level 3). Doesn't need to be tied to the games.

## Next: cryptography & blockchain

- **Tracks**: restructure so passwords is one track among several; the landing page and nav list tracks.
- **Cryptography track**:
  - RSA: a trapdoor level. Reuse the toy calculator (p = 3, q = 11, e = 3, d = 7: 4 → 31 → 4).
  - Quantum: hashes survive (Grover halves strength); RSA and elliptic curves don't (Shor).
- **Blockchain track** (game ideas):
  - Proof of work: change a nonce until the hash starts with N zeros; each extra zero is 16× the work.
  - Chain of blocks: edit an old block and watch every later hash break.
  - Proof of stake: pick validators in proportion to stake, compared with mining.
  - Merkle tree: prove one transaction is in a block with a few hashes.
