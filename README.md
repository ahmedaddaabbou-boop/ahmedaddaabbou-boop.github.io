# ahmedaddaabbou-boop.github.io

Personal data-analyst portfolio, live at **[ahmedaddaabbou-boop.github.io](https://ahmedaddaabbou-boop.github.io)**.

## Stack

- **React 19 + TypeScript + Vite**
- **Tailwind CSS v4**
- **shadcn/ui** (`radix-nova` preset — Radix primitives, Lucide icons)
- **Framer Motion** for the hero's flowing-path background, letter-by-letter title reveal, and scroll-triggered section animations
- Self-hosted variable fonts via `@fontsource-variable`: **Space Grotesk** (headings), **Inter** (body), **JetBrains Mono** (stats/data)

## Design

- **Light theme**: Swiss-minimal — near-white surfaces, near-black ink, one indigo accent (`#4F46E5`) used sparingly for CTAs and links.
- **Dark theme**: a deliberately non-generic "night" palette — deep indigo-black (`#08080F`, not flat `#000`) with a glowing indigo/violet accent (`#818CF8`) instead of a plain white-on-black inversion. Applied consistently to the hero's animated background paths as well.
- All animation respects `prefers-reduced-motion` (both the hero background and scroll-reveals fall back to static, fully-visible content).
- Fully responsive: collapsing nav under `md`, single-column sections on mobile, tested at 375–1440px.

## Structure

```
src/
  components/
    ui/            shadcn primitives (button, badge, card, separator)
    hero/           animated hero + flowing background paths
    layout/         header, footer, section heading
    sections/       about, skills, projects, experience, education
    theme/          dark/light theme provider + toggle
    motion/         shared scroll-reveal wrapper
    icons/          GitHub mark (lucide-react's current major dropped brand icons)
  data/content.ts   all copy — sourced directly from the CV, no placeholders
```

## Running locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # production build to dist/
npm run preview    # preview the production build
```

## Deployment

Pushes to `main` trigger [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes `dist/` to GitHub Pages via `actions/deploy-pages`.
