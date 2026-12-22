# Ironman Hub

Shared training vault for our Ironman WhatsApp group — swimming, cycling and running resources.

Live: https://andreagarretta.github.io/ironman-hub/

Pure static site (`index.html`, `styles.css`, `app.js`, `resources.json`), served by GitHub Pages from `main` root. No build step.

## Add a resource

Append an object to `resources.json` and push to `main`:

```json
{
  "title": "Video or episode title",
  "creator": "Channel / author",
  "discipline": "swimming | cycling | running",
  "format": "YouTube Video | YouTube Documentary | Podcast Episode",
  "url": "https://www.youtube.com/watch?v=VIDEO_ID",
  "embedUrl": "https://www.youtube.com/embed/VIDEO_ID",
  "thumbnail": "https://i.ytimg.com/vi/VIDEO_ID/hqdefault.jpg"
}
```

- Spotify: `url` = `https://open.spotify.com/episode/ID`, `embedUrl` = `https://open.spotify.com/embed/episode/ID`.
- Keep the JSON valid (check with `python3 -m json.tool resources.json`). Counts update automatically.
- `app.js` has an inline fallback copy used only if `resources.json` fails to load.
