<p align="center">
  <img src="logo.webp" alt="A smiling padlock with a # on it" width="140" />
</p>

<h1 align="center">Hashes</h1>

<p align="center"><i>Explain and explore hashes simply.</i></p>

<p align="center"><b><a href="https://hash.thomasvn.dev">▶ Play at hash.thomasvn.dev</a></b></p>

A website's password database just leaked. Can you break in? Each level stores passwords a little more cleverly, from shifting letters to salted SHA-256, and each crack you pull off shows why the next trick exists. No math background needed, just a browser and a bit of curiosity.

[![The hash.thomasvn.dev contents page](docs/screenshot.png)](https://hash.thomasvn.dev)

## Run it locally

```bash
make serve   # then open http://127.0.0.1:8000
```

Plain HTML, CSS, and one `app.js`, with no build step or dependencies. SHA-256 comes from the browser's `crypto.subtle`.

## Deploy

Pushes to `main` deploy to https://hash.thomasvn.dev on Netlify (`netlify.toml` publishes the repo root).
