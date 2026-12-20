# TODO

## Feedback

- [x] **Landing page**: the home page shows a small logo and two sentences on what the site is and why (a dinner party about post-quantum cryptography), with the same nav to Play or Learn, instead of opening on level 1.
- [x] **Level 1 target**: the challenge is to log in as dana, not alice, so the player applies the pattern themselves. Level 2 had the same issue (its 109 mod 100 = 9 example is alice's stored value), so it targets dana too. Levels 3 and 4 attack everyone at once, so they stay.
- [x] **Level 1 password**: dana's password is the three-letter "cat" (stored "dbu"), so decoding the shift takes less mental work.
- [ ] **Logo**: Revisit the logo. Current one is a placeholder; I want something slicker, cooler, and cuter.
- [x] **Shorter intro**: the landing text is "Explain and explore hashes simply. It started at a dinner party about post-quantum cryptography."
- [x] **No beta tag**: removed the "beta" label next to the title.

## Later

- **Math of functions**: lessons that tie each level back to functions in math, at the most basic level. f(x) = x + 1 can be undone (inverse f⁻¹(x) = x − 1, level 1); f(x) = x mod 100 can't, because many x share one output (not one-to-one, level 2); mixing and huge outputs (level 3). Doesn't need to be tied to the games.
- **RSA**: a trapdoor level after the password levels. Reuse the toy RSA calculator (p = 3, q = 11, e = 3, d = 7: 4 → 31 → 4).
- **Quantum**: a short ending that ties the site to the news. Hashed passwords survive quantum computers (Grover only halves the strength), but RSA and elliptic curves don't (Shor).
