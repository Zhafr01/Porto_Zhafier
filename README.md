# Muhammad Zhafier — Dev CV Website

A static, zero-build developer portfolio and interactive CV for **Muhammad Zhafier Ardine Yudhistira** (`@Zhafr01`).

## Highlights
- **Cable Rider Scroll Indicator**: An interactive SVG developer rappelling along an Ethernet cable on the right edge, showing the active section, animating with scroll direction, draggable as a scrollbar, and plugging an RJ45 connector into the footer socket at the bottom.
- **Projects on the Line (Belt Machine)**: Live project screenshots pegged along a moving stadium belt driven by two rotating SVG gears and a mini runner inside the left gear, reacting to scroll position and velocity.
- **Terminal Quick-Find (`> open ____`)**: Fuzzy keyword & title search with Levenshtein typo suggestions that opens a project preview card or jumps directly to its cartridge tape.
- **Project Cartridge Tapes**: Filterable project list (`All`, `Web Apps`, `AI & Imaging`, `Graphics & Games`, `UI/UX`) with expandable details, stack chips, CV highlights, and live/repository links.
- **Accessible & Motion-Safe**: Semantic landmarks, keyboard focus states, responsive layout, and full `prefers-reduced-motion` support.

## Run Locally

No build step or dependencies required — serve the directory with any static file server:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

To refresh project cover screenshots from the live deployments (uses Puppeteer with Chrome and ImageMagick `magick`):

```bash
node tools/shoot.mjs
```

## Deploy

### GitHub Pages
1. Create an empty repository on GitHub (e.g., `dev-cv`, or `zhafr01.github.io` for a root user site).
2. Add the remote and push `main`:
   ```bash
   git remote add origin https://github.com/Zhafr01/<repo>.git
   git push -u origin main
   ```
3. In the repository on GitHub, open **Settings → Pages**, set **Source** to **Deploy from a branch**, pick `main` and `/ (root)`, and save.

### Vercel
Import the GitHub repository into Vercel with Framework Preset **Other** and leave Build Command / Output Directory blank (root static files).
