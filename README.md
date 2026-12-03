# Yousef Hesham — Portfolio

Personal portfolio website for **Yousef Hesham**, a backend-focused Full Stack
JavaScript developer based in Cairo, Egypt.

**Live:** https://yousefheshamportfolio.vercel.app

## About

A fast, dependency-free static portfolio built with semantic HTML5, CSS3, and
vanilla JavaScript. No frameworks, no build step — just open it in a browser.

- Dark professional theme with subtle gradients
- Responsive layout (mobile → desktop)
- Scroll-spy navigation, reveal animations, animated stat counters
- El-DoD PlayStation Café case study with screenshot gallery (WebP + JPG fallback)
- Working contact form (mailto fallback) — no backend required
- Two downloadable ATS-friendly CVs (Backend & Full Stack versions)

## Tech Stack

- HTML5 (semantic markup)
- CSS3 (custom properties, grid, flexbox, media queries)
- Vanilla JavaScript (IntersectionObserver, DOM APIs)
- Font Awesome 6.5 (CDN icons)
- Google Fonts (Inter, JetBrains Mono)

## Project Structure

```
├── index.html          # Single-page markup (all sections)
├── style.css           # Design system & responsive styles
├── script.js           # Interactions: nav, gallery, animations, contact
├── assets/
│   └── images/eldod/   # El-DoD case-study screenshots (.jpg + .webp)
├── image/              # Profile photo & other project screenshots
├── Yousef_Hesham_Backend_Developer_CV.pdf
└── Yousef_Hesham_FullStack_Developer_CV.pdf
```

## Local Development

No build tools required. Either:

```bash
# Option 1 — open directly
open index.html        # macOS
start index.html       # Windows

# Option 2 — local static server (recommended)
npx http-server -p 8080
# then visit http://localhost:8080
```

## GitHub Pages

The site uses only relative paths, so it works on GitHub Pages out of the box:

1. Push this repo to GitHub.
2. Repo **Settings → Pages → Source: Deploy from a branch → `main` / root**.
3. Site will be available at `https://<username>.github.io/<repo-name>/`.

> The CV download links are relative (`Yousef_Hesham_..._CV.pdf`), so they keep
> working under the Pages sub-path automatically.

## Contact

The contact form composes a pre-filled email via `mailto:` — no backend or API
keys needed. Direct: adhamh430@gmail.com · +20 109 541 9595 · Cairo, Egypt

## License

© Yousef Hesham. All rights reserved.
