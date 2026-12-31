# The World Between the Moments — Crisilu

A mobile-first interactive memory world built as a static website.

## Run locally
Open `index.html` in a modern browser, or use a local static server.

## Publish
Upload `index.html`, `styles.css`, and `app.js` to the repository root. Keep all three filenames together. GitHub Pages can serve this static project directly.

## Current storage and privacy
- Question answers, awards, and progress are saved in browser `localStorage`.
- Photos are previewed and stored in the same browser's local storage. Large image collections can exceed browser storage limits; use smaller images.
- Nothing is uploaded to a server. Do not assume the site owner can see visitor answers or photos.
- The song is embedded from YouTube and requires the visitor to press play.

## Notes
No backend credentials or private keys are included. A private owner dashboard and cross-device answer/photo storage require a separately configured backend (for example, Supabase) and access policies.
