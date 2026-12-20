# TODO

## Next time

1. **Close review of levels 3, 4, and 5**: play each one precisely, line by line, and check every number, message, and win text against what the screen shows.
   - **Make Level 3's win math easier to follow**: the user doesn't fully follow the "h = (h × 31 + letter) mod N … N = 2²⁵⁶ ≈ 10⁷⁷ tries" block or the brute-force paragraph; make both simpler.
2. **Rebuild Learn** in level order with the definition last; fix its errors (2^256 ≈ 10^77 is fewer than ~10^80 atoms, where mod loses information, the Luhn comparison) and use one letter notation (a = 0 in L1 vs a = 1 in L2).
3. **Show the payoff**: scroll to the win text (below the fold on phones), make wrong answers teach ("dbu → ecv"), and stop L2's win text saying "without her password" when the player types "bag".

## Open

- **L2 passwords readable in L1**: alice and bob reuse sunshine and dragon, which level 1 decodes.
- **L5 intro names "salt"** before the win text teaches it (the user agreed to this wording on Coherence).
- **Unanswered Coherence comments** on PR #3, all wording; the user answers them by hand.
- **Logo**: the current one is a placeholder; the user wants something slicker, cooler, and cuter (a small flat or line mark).
- **Math of functions**: lessons tying each level to functions: f(x) = x + 1 has an inverse (L1), f(x) = x mod 10 doesn't (not one-to-one, L2), mixing and huge outputs (L3).
- **Cryptography track**: RSA as a trapdoor level (toy p = 3, q = 11, e = 3, d = 7: 4 → 31 → 4); quantum: hashes survive (Grover halves strength), RSA and elliptic curves don't (Shor).
- **Blockchain track**: proof of work (each extra leading zero is 16× the work), chain of blocks (edit one, later hashes break), proof of stake, Merkle tree proofs.

## Done

- Contents-page home: logo, the user's intro, tracks with numbered levels, a `Learn:` line, greyed-out future tracks, no nav.
- One-line breadcrumb on inner pages ("Hashes / Passwords / 2. Last digit (mod 10)"), wrapping on phones.
- Five levels, one idea each: Shift letters, Last digit (mod 10) with a dial, Bigger outputs, Guess common passwords, Salt and slow.
- Play first: every concept is named only in the win text, with a roots-of-cryptography paragraph and a small math block.
- Guess box for L4/L5 that tries every account, unlocks a leaked list after 3 misses, and shows the salt cost.
- Logins forgive capitals and spaces; empty passwords never log in.
- README with logo, link, and screenshot; Coherence connected and agreed replies applied.
