# Merry Christmas — a winter night

An interactive 3D winter scene: a decorated Christmas tree, warm fairy lights, falling snow, and ornaments, gifts and lights that come alive as the cursor moves over them.

Built with Three.js r146 — no build step, no external assets, no network calls beyond Google Fonts.

## Run locally

Serve the folder over HTTP (opening `index.html` from `file://` also works):

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

Requires WebGL. A `fatal` panel explains what to do if it is unavailable.

## Interactions

- **Drag / scroll** — orbit and zoom around the tree (`vendor/OrbitControls.js`).
- **Move the cursor over the tree** — wake the ornaments, lights and gifts. Santa waves and says hello, the gingerbread men pipe up using bundled voice clips.
- **Speaker button** (top right, or <kbd>M</kbd>) — sound on/off for *everything*: a looping music-box recording of "Silent Night" and two spoken greetings. Sound starts automatically where allowed; if the browser blocks autoplay, click or tap the scene to start it. `sound.js` plays the MP3 files in `audio/` through one HTML audio player; character lines briefly interrupt the music, then it resumes.
- `prefers-reduced-motion` is respected.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | Page shell, overlay, loader, script tags |
| `style.css` | Layout, typography, grain/vignette overlays |
| `script.js` | Scene, geometry, lighting, snow, interactions, audio |
| `santa-face-data.js` | Santa face texture inlined as a base64 WebP data URI |
| `santa-face.png` / `.webp` | The same texture as files, used when available |
| `vendor/` | Three.js r146 and OrbitControls (vendored, offline) |

## Deploy

Static site served by a Cloudflare Worker (see `wrangler.jsonc`):

```sh
./deploy.sh   # copies the static files into dist/ and runs npx wrangler deploy
```

Live at <https://christmas-santa.gu33gu.workers.dev>.
