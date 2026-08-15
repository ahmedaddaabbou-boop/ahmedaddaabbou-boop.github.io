# ahmedaddaabbou-boop.github.io

Personal data-analyst portfolio, live at **[ahmedaddaabbou-boop.github.io](https://ahmedaddaabbou-boop.github.io)**.

## Sections

About · Skills · Projects · Experience & Achievements · Education — each project card links out to its own verified, runnable GitHub repo.

## Stack

Plain HTML5, CSS3 (custom properties, Grid/Flexbox, `color-mix()`), and vanilla JS — no framework, no build step. Font: [Manrope](https://fonts.google.com/specimen/Manrope) + [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) via Google Fonts.

## Features

- **Dark / light mode** — respects OS preference by default, manual toggle persisted in `localStorage`.
- **Responsive** — collapses to a mobile nav under 720px; fluid type via `clamp()`.
- **Scroll-spy nav** + reveal-on-scroll animations via `IntersectionObserver` (skipped entirely for `prefers-reduced-motion`).

## Structure

```
index.html
css/styles.css
js/main.js
```

## Running locally

No build step — just serve the directory:

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Deployment

Served directly from the `main` branch via GitHub Pages (repo name matches `<username>.github.io`, so no extra Pages configuration is needed beyond enabling it once in Settings).
