# Stephannie Erb — Out There Somewhere

A mobile-friendly personal website with an editorial/outdoors visual direction, family photo collage, editable favorites and travel entries, a local MP3 player, and a LighterPack modal.

## Publish to GitHub Pages
Upload the **contents** of this folder to the root of your GitHub Pages repository. Keep folder names and capitalization exactly as written. Enable Pages in repository Settings → Pages. The site is static; there is no build step or database.

## Edit the content
- `data/profile.json` — name, intro, about text, facts, and currently-playing / currently-doing notes.
- `data/favorites.json` — five albums and five movies. Optional images can live in `images/favorites/`.
- `data/travel.json` — travel log intro and real entries. It starts empty on purpose; add only real memories.
- `images/family/` — the two supplied family photos.
- `images/hero/mountains.svg` — illustrated hero artwork; replace with a real photo if desired and update `index.html`.

The bracketed prompts are intentionally editable placeholders, not claims about Stephannie's biography. Replace them with her own words before publishing.

## Music player
Put MP3 files inside `MOMaudio/` and edit `MOMaudio/tracks.json`:

```json
[
  {"name":"Song Title One","url":"MOMaudio/track1.mp3","artwork":""},
  {"name":"Song Title Two","url":"MOMaudio/track2.mp3","artwork":"MOMaudio/artwork/cover.jpg"}
]
```

The queue is Fisher–Yates shuffled on page load, advances automatically, and includes play/pause, skip, elapsed/duration, seek, volume, optional artwork, and a Web Audio visualizer initialized on the first Play click. Playback never autostarts. Paths are case-sensitive. Use music you have permission to distribute publicly.

## LighterPack
The “What's in the pack?” panel opens an embedded LighterPack list using the supplied embed ID `pmj7ni`. It loads the LighterPack script only the first time the panel is opened. The embed requires an internet connection.

## Design and code
- `css/style.css` — layout, colors, responsive styles, modal.
- `js/app.js` — loads JSON and renders profile, favorites, and travel content.
- `js/player.js` — audio player and visualizer.
- `js/defaults.js` — fallback content if JSON fetches fail.

Google Fonts are optional enhancements; system fallbacks are provided. For the best experience, view the published GitHub Pages URL over HTTPS rather than opening `index.html` as a local file.
