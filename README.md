# A Little Story of Us

A completely static, single-page first-month anniversary memory book. It uses only HTML, CSS, and vanilla JavaScript—no build step, backend, database, framework, or external runtime service.

The opening begins with a small inline envelope illustration. Clicking it starts a full-screen Kan Daw flower reveal before the journal appears. The blossoms are drawn into one canvas, with flower count and scale adjusted to the viewport; reduced-motion preferences are honored.

The timeline arranges the existing memories along one responsive botanical vine. Its SVG stem grows with scroll progress inside the timeline. Each memory marker independently starts its branch and Kan Daw bloom as it reaches the lower viewport, then reveals its date, text, and photograph in a gentle stagger. Revealed entries remain grown when scrolling back, and reduced-motion preferences show the complete story without staged animation.

## Personalize it

Edit [`js/content.js`](js/content.js) to update all personal content in one place:

- opening name, anniversary date, and Myanmar anniversary subtitle;
- the relationship timeline;
- gallery image paths, captions, and alt text;
- the editable Little Details notes;
- hidden messages attached to selected Kan Daw flowers;
- the dedication below the cassette player;
- music details and song memories; and
- final timeline answer and other relationship memories.

The relationship event dates and details are preserved, and the site displays its personal copy in Burmese. Keep the final timeline answer exactly as written if you want it to remain faithful to the story.

### Add photos

Put image files in [`assets/images/her-photos/`](assets/images/her-photos/), then set each photo's relative `src` in the `gallery.photos` list in [`js/content.js`](js/content.js). Empty `src` values intentionally render as polished placeholders, so you can share a first version before adding photos.

### Add music

Place your personally obtained music file at `assets/audio/hidden-love.mp3`. It starts only after the visitor selects **Open Our Story**. No song is included, downloaded, or redistributed by this project. If the file is absent, the page continues to work and its music control reports that the audio is unavailable.

The cassette Music Memories gift uses the `musicPassword` and `musicMemories` fields in [`js/content.js`](js/content.js). Replace the obvious password placeholder and edit each song's title, artist, audio path, and memory there. Add your own audio files at the configured paths, including `assets/audio/memory-song-03.mp3` for the third song. The password check runs entirely in the browser and is only a playful gate, not secure authentication.

## Run locally

You can open [`index.html`](index.html) directly in a browser. For the closest match to a hosted site, serve the `version_1` folder with any simple static server. For example, if Python is already installed, run this from the `version_1` folder:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`. You can also use a local static-server extension in your editor; no package installation is required by this project.

## Deploy

### GitHub Pages

1. Create a repository and upload the **contents** of this `version_1` folder to the repository root.
2. In the repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select your deployment branch (usually `main`), and select **/(root)**.
4. Save. GitHub will give you a Pages URL after deployment.

All site URLs are relative, so they work from a GitHub Pages project URL such as `https://username.github.io/repository-name/`.

### Netlify

1. Sign in to Netlify and choose **Add new site → Deploy manually**.
2. Drag the `version_1` folder (or a ZIP of its contents) into the deploy area.
3. Open the generated site URL.

There is no build command or publish transformation needed: [`index.html`](index.html) is the entry point.
