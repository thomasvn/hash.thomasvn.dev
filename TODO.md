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
  - Either way: shrink the inner-page masthead to one line (e.g. "Hashes / Passwords / 1. Shift letters"). Pick the logo after the layout; a small flat or line mark fits better than the glossy render.
- [x] **Shorter intro**: the landing text is "Explain and explore hashes simply. It started at a dinner party about post-quantum cryptography."
- [x] **No beta tag**: removed the "beta" label next to the title.
- [x] **One-line masthead**: level and lesson pages show one line, "Hashes / Passwords / 1. Shift letters"; the landing page keeps the full header.
- [x] **One-way first**: "What's a hash" opens with the one-way idea (easy X → Y, very hard Y → X), why sites store password hashes, and that the only attack is guessing.
- [x] **Coherence**: connected; its GitHub app reviews every PR.
- [x] **Coherence replies (PR #2)**: applied the agreed fixes ("Learn:", "hash is a one-way function…" on level 2, "get cracked", "blockchains", no comma in the cryptography line).
- [x] **Inviting README**: centered logo, a prominent link to hash.thomasvn.dev, a short playful intro, a screenshot (`docs/screenshot.png`), and trimmed dev and deploy notes.
- [x] **Level names**: level 1 is "Shift letters" and level 2 is "Last digit (mod 10)".
- [x] **Five levels, one aha each**: Shift letters (can be undone), Last digit (mod 10) (many inputs share an output), Bigger outputs (collision search grows hopeless), Guess common passwords (dictionary attack; identical passwords fall together), Salt and slow (each user and each guess costs more).
- [x] **Teach after play**: every win text adds a short roots-of-cryptography paragraph (Caesar cipher, pigeonhole principle, brute force, dictionary attack, salting and key stretching) and a small monospace math block.
- [x] **Level 2 dial (mod 10)**: keep the last digit. dana's "bag" = 10 → 0, which only wrapping reaches, so "j" solves it. alice (sunshine, 109) and bob (dragon, 59) both store 9, a collision in plain sight. A 10-tick dial under the password box turns as you type and shares one notch for alice and bob. Intro no longer names mod; the win text does, with N = 10. Level 3's math calls each size a dial with more ticks.
- [x] **No nav**: the landing page drops the Play/Learn nav; the contents list is the way in, and level pages keep the "Hashes / Passwords / N. Name" breadcrumb.

## Later

- **Math of functions**: lessons that tie each level back to functions in math, at the most basic level. f(x) = x + 1 can be undone (inverse f⁻¹(x) = x − 1, level 1); f(x) = x mod 10 can't, because many x share one output (not one-to-one, level 2); mixing and huge outputs (level 3). Doesn't need to be tied to the games.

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

## Pedagogy (review, in priority order)

1. [x] **Play before explaining**: cut the pre-play explanations and the home-page morals; name each concept only in the win text.
2. [x] **Make salt visible**: L3 hashes each guess once for all rows; L4 redoes it per user and shows the cost difference, projected to 10 million passwords. Today both make 76 guesses, so L4's win text contradicts the screen.
3. [x] **Guess box**: replace the L3/L4 buttons with a box that tries every account; unlock the leaked list after a few misses; win on cracks, not clicks. New L3/L4 passwords, since sunshine and dragon are decoded in L1.
4. **Show the payoff**: scroll to the win text (below the fold on phones); make wrong answers teach ("dbu → ecv"); accept capitals; fix L3's stale "logs in as alice" text and L2's "different password" message when the player types "bag".
5. **Rebuild Learn** in level order with the definition last, and fix its errors: 2^256 ≈ 10^77 is fewer than ~10^80 atoms, where mod loses information, and the Luhn comparison.

Decided: L3 split into Bigger outputs and Guess common passwords. Decided: L2 is "Last digit (mod 10)" with a 10-tick dial, so players discover the wrap themselves.
