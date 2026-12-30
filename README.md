# Iterative Improvement — 2027 Vision Board

**Live site:** [iterative-improvement-six.vercel.app](https://iterative-improvement-six.vercel.app)

An interactive cosmic neural-constellation vision board for **2027**, built as a piece of sleek, minimalist digital art blending **Gunmetal & Electric Blue** (`#121619`, `#252D35`, `#53616E`, `#559CFF`, `#E1E8EF`) with **University of Illinois Urbana-Champaign** branding (`#13294B`, `#FF5F05`).

> Spring 2027 transfer to UIUC · Statistics & Computer Science · Turning 20 · *error → feedback → adjustment → growth*

## Highlights

- **Interactive Neural Constellation** — Smooth GPU-accelerated pan, scroll-wheel zoom (cursor-centered), touch drag, two-finger pinch zoom, keyboard navigation (`Arrow` keys, `+`, `-`, `0` reset, `Esc`), hover neighbor highlighting, and animated neural impulses honoring `prefers-reduced-motion`.
- **Central Nexus** — Features `2027`, *Iterative Improvement*, the official UIUC Block I logo, the *Chapter XX · Turning 20* marker, and my actual photograph beside *Computing a Future* ("Grainger Bob") outside Grainger Engineering Library (preserved unmodified).
- **8 Interconnected Themes**
  1. **Spirituality** — Solitary, dignified Lord Ganesha idols (no temples, no crowds) representing inner peace and removing self-placed obstacles.
  2. **Family & Gratitude** — Symbolic empty dining table representing appreciation, togetherness, and compassion for the past.
  3. **Discipline & Healthy Habits** — Prominent **5:30 AM** pre-dawn bedside alarm clock, plant-based vegetarian meal prep, morning desk stillness, and consistent routines.
  4. **Craft · Apple Tech & Creative** — Sleek **Space Black MacBook Pro & iPhone 18 Pro** showcase, chess, books, coding, YouTube/camera editing, and a **Top 3 Artists** soundtrack trio (**Kanye West**, **Lil Tecca · *Dopamine***, **The Kid LAROI**).
  5. **UIUC & Academic Growth** — Grainger Engineering Library, Foellinger Auditorium, Alma Mater, Gaussian PDF $\mathcal{N}(\mu,\sigma^2)$, Gradient Descent contour plot ($\theta_{t+1} = \theta_t - \eta\nabla L$), and a 3-layer Neural Network architecture graphic.
  6. **Career, Research & Leadership** — Prominent **Big Tech Summer 2028 Internship** north-star target (explicitly framed as a goal in progress), NCSA Blue Waters research focus, FinTech & quant exploration, hackathons, and earned leadership.
  7. **Physical Growth** — Tennis, weightlifting, and running endurance with no invented arbitrary fitness targets.
  8. **Meaningful Relationships** — Symbolic shared gathering space and quiet coffee cup for a small, genuine circle and mentorship.
- **4 Core Philosophies**
  - **“1% better every day.”** — Accurate $1.01^t$ exponential curve (`1.01³⁶⁵ ≈ 37.78`) plotted against a flat `1.00` baseline as a metaphor for compounding daily effort.
  - **“Quality over quantity.”** — Signal-vs-noise sparse constellation visualization.
  - **“Complacency is the enemy of change.”** — Typographic **C** vs **C** graphic contrasting a stagnant steel baseline with an ascending Illini-orange trajectory.
  - **“The only way is up.”** — Nonlinear comeback optimization landscape with real setbacks, dips, and recoveries.

## Tech Stack

- **Next.js 15** (App Router, static export `output: 'export'`)
- **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Lucide Icons**
- **Google Fonts** (`Space Grotesk`, `Instrument Serif`, `JetBrains Mono`)
- Custom GPU-accelerated world-space camera (`translate3d` + `scale`) + precision vector SVG neural edges & math diagrams

## Local Development

```bash
npm install
npm run dev
# open http://localhost:3000
```

### Production Static Build

```bash
npm run build
# outputs static site to ./out
```

## How the Constellation Works

- Every node lives in a shared **`3400 × 2150`** world coordinate space centered at `(1700, 1075)`.
- A unified camera state `{ x, y, scale }` renders the entire board via a single GPU-composited CSS transform, keeping zoom and pan smooth across desktop and mobile.
- Curved quadratic Bezier edges connect related themes (`Past Experiences → Present Actions → Future Growth`). Hovering or clicking any node highlights its direct neighbors and dims unrelated clusters.
- All text, goal lists, and image licenses are also accessible via the **Index** dialog in the top-right HUD.

## Modifying Goals & Connections

Everything is driven cleanly by one typed data file:

- **`src/data/constellation.ts`**
  - `THEMES` — Add or edit theme titles, anchors, summaries, and bullet lists.
  - `NODES` — Add, reposition (`x`, `y`, `w`, `h`), re-title, or swap local image references.
  - `EDGES` — Connect any two node IDs with `strength`, `color` (`"orange" | "blue" | "steel"`), `pulse`, and `curveOffset`.
  - `IMAGE_CREDITS` — Keep attribution and licensing up to date.

Custom mathematical and hardware components live in **`src/components/MathVisuals.tsx`**.

## Image Credits & Licensing

All assets are stored locally under `public/images/` — zero external hotlinks.

| File | Subject | Attribution | License |
| --- | --- | --- | --- |
| `uiuc-grainger-bob.jpg` | Personal photo beside Grainger Bob (unmodified) | User photograph | Personal / All rights reserved |
| `uiuc-block-i.svg` | University of Illinois Block I | UIUC / Wikimedia Commons | Public domain / Institutional mark |
| `uiuc-grainger.jpg` | Grainger Engineering Library | Wikimedia Commons | Public Domain |
| `uiuc-foellinger.jpg` | Foellinger Auditorium | Beyond My Ken | CC BY-SA 3.0 |
| `alma-mater.jpg` | UIUC Alma Mater | Daderot | Public Domain |
| `uiuc-bluewaters.jpg` | NCSA Blue Waters | Wikimedia Commons | CC BY-SA 3.0 |
| `ganesha-met.jpg` | Solitary metallic Lord Ganesha idol | Florival fr | CC BY-SA 3.0 |
| `ganesha.jpg` | Four-armed bronze Ganesha (17th c.) | Biswarup Ganguly | CC BY 3.0 |
| `ganesha-black-stone.jpg` | Black stone Ganesha (11th c.) | Biswarup Ganguly | CC BY 3.0 |
| `macbook-pro-clean.jpg` | Space Black MacBook Pro 14″ | AzureSaturn | CC0 |
| `iphone-pro-clean.jpg` | Metallic blue Pro iPhone (reference for iPhone 18 Pro node) | 茅野ふたば | CC BY-SA 4.0 |
| `dining-table.jpg` | Empty dining table | Annie Spratt (Unsplash) | CC0 |
| `dawn-window.jpg` | Pre-dawn window backdrop (5:30 AM node) | Viktoria Hall-Waldhauser (Unsplash) | CC0 |
| `veg-bowl.jpg` | Vegan Buddha Bowl | FitTasteTic | CC BY-SA 2.0 |
| `morning-desk.jpg` | Quiet morning desk | Kari Shea (Unsplash) | CC0 |
| `chess.jpg` | Wooden chess set | Mikkel Houmøller | CC BY-SA 4.0 |
| `oldbooks.jpg` | Stacked books | Eli Francis (Unsplash) | CC0 |
| `camera.jpg` | MacBook, DSLR camera, notebook | Héctor Martínez (Unsplash) | CC0 |
| `code-laptop.jpg` | Coding laptop workspace | Goran Ivos (Unsplash) | CC0 |
| `code-monitor.jpg` | Code monitor display | Markus Spiske (Unsplash) | CC0 |
| `tennis-racket.jpg` | Tennis racket and ball | StockSnap | CC0 |
| `dumbbells.jpg` | Gym dumbbell rack | Rawpixel | CC0 |
| `running-track.jpg` | Empty running track | Rawpixel | CC0 |
| `campus-tables.jpg` | Empty gathering table | Rik van der Kroon (Unsplash) | CC0 |
| `coffee-cups.jpg` | Quiet coffee cup | Daniel Robert (Unsplash) | CC0 |
| `kanye-uc.jpg` | Kanye West live, United Center (2013) | Zavala | CC BY-SA 2.0 |
| `lil-tecca-dopamine.jpg` | *Dopamine* album cover — Lil Tecca (2025) | Galactic / Republic Records | Fair use / editorial reference |
| `kid-laroi.jpg` | The Kid LAROI live (2022) | Jack Hayes | CC BY 3.0 |

## Handshake Challenge Assets

- `deliverables/handshake-cover-1800x1200.png` — 3:2 landscape cover image captured from the finished site design.
- `deliverables/site-screenshot-desktop.png` — Full desktop screenshot.
- `deliverables/site-screenshot-mobile.png` — Mobile screenshot.
- `deliverables/iterative-improvement-standalone.html` — Self-contained standalone HTML export with inlined assets.
