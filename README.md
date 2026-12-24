# Heat Pipe and Heat System Association (HPA), Thailand — Official Portal

Static bilingual (EN / TH) website for the **Heat Pipe and Heat System Association (HPA), Thailand** (`heatpipethailand.org`), built with zero external runtime dependencies and deployed on Cloudflare Pages.

## Architecture

- `data/` — Bilingual JSON content (`site.json`, `committee.json`, `programs.json`, `proceedings.json`)
- `assets/` — Two-Phase Precision design system (`styles.css`), bilingual toggle & archive filter (`app.js`), official HPA circular emblem (`hpa-logo.png`, `favicon.png`)
- `build.mjs` — Zero-dependency Node static site generator producing `dist/`
- `verify.mjs` — Automated verification (HTML tag balance, EN/TH span parity, internal link integrity, `_redirects` targets, responsive logo rules)

## Build & Verify

```bash
node build.mjs
node verify.mjs
```

Cloudflare Pages settings:
- **Build command:** `node build.mjs`
- **Build output directory:** `dist`
