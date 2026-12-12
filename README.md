# hash.thomasvn.dev

How hashes and one-way functions work. Play first (find collisions, crack a hash, lock and unlock with toy RSA, clock math), then learn why in short lessons you can check by hand.

## Running locally

```bash
make serve
```

Open http://127.0.0.1:8000. Double-clicking `index.html` won't work: browsers block ES modules from `file://`.

## Deploying

Static site, no build step, no dependencies. SHA-256 comes from the browser's built-in `crypto.subtle`.
