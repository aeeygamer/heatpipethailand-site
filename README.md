# Heat Pipe and Heat System Association (HPA), Thailand — Official Website (Next.js)

Complete redesign and zero-data-loss migration of `https://www.heatpipethailand.org/` built with **Next.js 15 (App Router, Static Export)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lucide React**, and **Recharts**.

## Key Features
- **Clean Futuristic Lab Aesthetic:** Crisp lab white surfaces, architectural dot-matrix grid, glassmorphic cards, and thermal accent gradients (`#0284C7` Condenser Cyan → `#4F46E5` Adiabatic Indigo → `#F97316` / `#EF4444` Evaporator Amber/Coral).
- **Interactive Heat Pipe Thermal Flow Hero:** Lightweight HTML5 Canvas thermal vapor/liquid visualizer reacting smoothly to cursor movement on desktop and respecting `prefers-reduced-motion`.
- **Bilingual System (`EN` Default / `TH` Secondary):** Instant client-side language toggle in the top navbar and mobile drawer, persisted in `localStorage` and `?lang=en|th` without losing scroll position.
- **Global Quick Search (`Ctrl+K` / `Cmd+K`):** Instant search across pages, STISWB topics, proceedings, committees, and external portals.
- **100% Localized & Optimized Media:** All 132 crawled images converted to WebP (`80.60 MB → 15.14 MB`, zero `lh3`/`lh7.googleusercontent.com` hotlinks).
- **Interactive STISWB Hub:** Prominently features live **STISWB 2027** (`https://stiswb.org`) & **HS-STISWB 2027** (`https://hs.stiswb.org`) portals while preserving 100% of **STISWB 2026**, **HS-STISWB 2026**, **STISWB 2025 Archives**, searchable **Proceedings (2009–2026)**, and interactive **Recharts Statistics (1,515+ papers)**.

## Solo-AI-Friendly Data Architecture
To update content or add future conferences (e.g., STISWB 2028), edit only the centralized data files:
- `src/data/shared.ts` — Contact info, 2027 flagship portals, committees, 15 CFP topics, proceedings list, statistics dataset, and verified external links.
- `src/data/en.ts` — English primary copy.
- `src/data/th.ts` — Thai secondary copy.
- `src/data/media.ts` — Typed local WebP media catalog.

## Zero-Code News Updates via Google Sheets (Optional)
You can publish association news directly from a Google Sheet without editing code:
1. Create a Google Sheet with row 1 headers:
   `date, badge_en, badge_th, title_en, title_th, desc_en, desc_th, url, cta_en, cta_th, published`
2. Go to **File → Share → Publish to web → Sheet1 → Comma-separated values (.csv)** and copy the public CSV URL.
3. Add `NEXT_PUBLIC_NEWS_SHEET_CSV_URL=<your-csv-url>` in Cloudflare Pages → Settings → Environment variables (and trigger one rebuild). Thereafter, every row you edit in Google Sheets updates live on the Home page automatically!

## Local Development & Build
```bash
npm install
npm run dev         # Local dev server
npm run typecheck   # TypeScript verification
npm run build       # Builds static export into ./out
node scripts/verify-export.mjs  # Verifies all routes, images, and zero hotlinks
```

## Deployment Instructions (Free Static Hosting)

### Option 1: Cloudflare Pages (Recommended — Free Tier)
1. Push this repository to GitHub (e.g. `heatpipethailand-site`).
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**:
   - **Framework preset:** `Next.js (Static HTML Export)`
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Node version env var:** `NODE_VERSION = 20`
3. `public/_redirects` is automatically copied into `out/_redirects` and handles all legacy 301 redirects (`/home` → `/`, `/registration` → `/archive/stiswb-2025/registration/`, `/conference-program` → `/archive/stiswb-2025/conference-program/`, `/high-school-stiswb` → `/stiswb-conference/high-school-stiswb/`).
4. Preview on `*.pages.dev` first; when ready to switch from Google Sites, attach custom domain `www.heatpipethailand.org` and `heatpipethailand.org` in Cloudflare Pages.

### Option 2: Vercel (Free Hobby Tier)
1. Import the GitHub repository in [Vercel](https://vercel.com/new).
2. Vercel auto-detects Next.js (`output: 'export'` builds to `out/`). Click **Deploy**.

### Option 3: Netlify (Free Starter Tier)
1. Import the GitHub repository in Netlify.
2. **Build command:** `npm run build` | **Publish directory:** `out` (Netlify also reads `out/_redirects` automatically).
