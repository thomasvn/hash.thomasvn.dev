# hash.thomasvn.dev

Explain and explore hashes simply. The site opens on a contents page; the first track is how websites store passwords, as four levels you break into: a disguise (shift letters), a lossy hash (sum mod 100), more outputs (mixing up to SHA-256), then salt and slow hashing. Each break shows what the next level fixes.

## Running locally

```bash
make serve
```

Open http://127.0.0.1:8000. Double-clicking `index.html` won't work: browsers block ES modules from `file://`.

## Deploying

Static site, no build step, no dependencies. SHA-256 comes from the browser's built-in `crypto.subtle`. Netlify serves the repo root (`netlify.toml`) at https://hash.thomasvn.dev, and pushes to `main` deploy.
