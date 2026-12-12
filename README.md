# hash.thomasvn.dev

How hashes and one-way functions work, explained with toy examples you can check by hand: clock math, two toy hashes next to SHA-256, a brute-force game, toy RSA, and what quantum computers change.

## Running locally

```bash
make serve
```

Open http://127.0.0.1:8000. Double-clicking `index.html` won't work: browsers block ES modules from `file://`.

## Deploying

Static site, no build step, no dependencies. SHA-256 comes from the browser's built-in `crypto.subtle`.
