<p align="center">
  <img src="logo.webp" alt="A smiling padlock with a # on it" width="140" />
</p>

<h1 align="center">Hashes</h1>

<p align="center"><i>Explain and explore hashes simply.</i> ▶ <a href="https://hash.thomasvn.dev">hash.thomasvn.dev</a></p>

[![The hash.thomasvn.dev contents page](docs/screenshot.png)](https://hash.thomasvn.dev)

## Run it locally

```bash
make serve   # then open http://127.0.0.1:8000
make test    # phone layout check in headless Chrome (or open /tests/layout.html)
```

Plain HTML, CSS, and one `app.js`, with no build step or dependencies. SHA-256 comes from the browser's `crypto.subtle`.

## Deploy

Pushes to `main` deploy to https://hash.thomasvn.dev on Netlify (`netlify.toml` publishes the repo root).
