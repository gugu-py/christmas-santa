#!/usr/bin/env sh
# Bundle the static scene into dist/ and deploy it to Cloudflare Workers.
set -eu
cd "$(dirname "$0")"

rm -rf dist
mkdir -p dist
cp index.html style.css script.js santa-face-data.js santa-face.png santa-face.webp dist/
cp -r audio vendor sound.js dist/

npx --yes wrangler deploy
