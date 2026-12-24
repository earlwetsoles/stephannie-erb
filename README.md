# Stephannie Erb — A life in the works

## Upload
Upload the CONTENTS of this folder (index.html, css, js, data, images, MOMaudio, pages) to the root of your GitHub Pages repository. Keep folder names and capitalization exactly as written. Enable GitHub Pages in Settings → Pages. Test the live Pages URL rather than relying on a local file preview. The homepage has fallback content if data files cannot be fetched; the player requires HTTP(S) hosting.

## Edit content
- data/profile.json: replace bracketed prompts with Stephannie's own words.
- data/favorites.json: edit album/movie titles and optional images. Image paths are relative to the repository root, e.g. images/favorites/album.jpg.
- data/travel.json: start with an empty entries array. Add real memories only when ready.

Example travel entry (replace ALL placeholder values; do not publish as a real story):
{"intro":"My real road stories.","entries":[{"title":"[Your real trip title]","place":"[Real place]","date":"[Real date]","story":"[Your own memory]","image":"images/travel/photo.jpg"}]}

## Music
Put audio files inside MOMaudio and edit MOMaudio/tracks.json:
[
  {"name":"Your song title","url":"MOMaudio/track1.mp3","artwork":"MOMaudio/artwork/cover.jpg"},
  {"name":"Another song","url":"MOMaudio/track2.mp3","artwork":""}
]
Paths are case-sensitive. Use simple filenames without spaces or special characters. Artwork is optional. Use music you have permission to distribute publicly. Playback begins only after pressing play. The player uses same-origin files and Web Audio; browser support or decoding can vary.

## Photos
The supplied photos are in images/family as optimized JPGs. Replace the illustrated images/hero/mountains.svg with your own real photograph if desired (either overwrite the file with an SVG, or add hero.jpg and change the image src in index.html). The current hero is an original SVG illustration, not a real location or travel claim. No external fonts, images, or JavaScript libraries are required.

## Customize
Colors and layout are in css/style.css. Player behavior is in js/player.js. Content is separate from the main page. No database or build process required.
