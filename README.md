# Singgah — Team JohorGo

**Break your ETS journey, discover small-town Johor.**
Future Ready Johor Innovation Challenge 2026 · Problem Statement 4: *Connecting Visitors in Johor*

Singgah is a clickable mobile-web mockup. A visitor boarding ETS at JB Sentral picks a town on the Johor line, a stop length and interests. The app ranks stops by fit, shows a wayfinding map from the station gate, swaps outdoor visits for indoor ones when rain is forecast, and issues a confirmed stopover pass. Local operators join by WhatsApp voice note and confirm visits with one tap.

> This is a **mockup**. Operators, owners, prices, hours, voice notes, weather and train times are fictional or illustrative. No real person's data is used. There is no backend.

## Run it

- **No install:** open `singgah_mockup.html` in any modern browser. It is one file with all CSS, JS and photos embedded, and works offline.
- **Edit the source:** open this folder in any editor. The source is `index.html`, `styles.css`, `data.js` and `app.js`. Open `index.html` in a browser, or serve the folder (for example `python -m http.server`).
- **Rebuild the single-file bundle** after editing the source (Node.js 18+):

  ```
  node scripts/build-bundle.mjs . singgah_mockup.html
  ```

## Controls

- **Story rail** (left): jump to any step, or **Auto-play** to step through the demo for recording.
- **Arrow keys** step forward and back.
- **Numbered pins** on the map (or Enter on a focused pin) show the walking or Grab route for that stop.

## Files

| File | What it is |
|---|---|
| `index.html` | Page shell: story rail, visitor phone, operator WhatsApp phone |
| `styles.css` | Design system and responsive layout |
| `data.js` | Stations, stop windows, weather, wayfinding layouts, operators, daily plans |
| `app.js` | The interactive flow (no framework, no build step) |
| `singgah_mockup.html` | Generated single-file bundle |
| `singgah_submission_pack.md` | Problem and solution text, roles, video script and the pre-submission checklist |
| `img/` | Seven photographs from Wikimedia Commons. Licence and author credits are required before submission (see the checklist in the pack). |

## Team

- Abdulrahman Sheikh: Web & Cybersecurity
- Jun Qi: Mechanical / Research
- Doaa: Architecture (last-mile spatial UX)
