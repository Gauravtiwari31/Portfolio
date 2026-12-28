# Gaurav Tiwari — Portfolio

Personal site of Gaurav Tiwari — backend and AI/ML engineer, B.Tech Electronics
at RGIPT with a CS minor from IIT Mandi. Built with React, TypeScript,
Three.js and GSAP.

**Live:** [portfolio-c5yw.vercel.app](https://portfolio-c5yw.vercel.app/)

![Portfolio Preview](./public/screenshots/Gauravpf.png)

---

## 🎨 Design — "NThing UI"

A NothingOS-inspired system: dot-matrix numerals, a single red accent on black
and paper, and rounded widget tiles with hairline borders.

| | |
|---|---|
| **Palette** | Black `#000000` · paper `#F1F0F6` · accent red `#E2201F` |
| **Numerals** | Ndot 55, and Nothing 5×7 for small live readouts |
| **Headings** | NType 82 |
| **Dates and PR numbers** | NType Mono |
| **Everything else** | Inter |
| **Structure** | Black sections, with About and Experience on paper for contrast |

Dots mean data, and red means live or the one figure that matters.

The centrepiece is a **blown-glass torus knot wrapped around a glowing core**.
`GAURAV` is set in dot-matrix beside it, `TIWARI` in front of it, solid.

The signature is the **dot-matrix panel** ([`Matrix.tsx`](./src/components/Matrix.tsx)):
a canvas that runs small programs from [`glyphs.ts`](./src/lib/glyphs.ts). Each one
acts out something true about the project beside it, such as fifty clicks racing for
one seat, an append-only log filling up, or one dot per hundred teams on a leaderboard.

A second 3D scene closes the page: a point grid displaced by layered sine waves,
with a ripple that chases the pointer.

Both scenes degrade on touch and low-core devices (the transmission pass is
swapped for an iridescent metal, point density is halved) and only run while
their section is near the viewport.

---

## ⚙️ Tech Stack

| Category | Technologies |
|---|---|
| **Frontend** | React 18, TypeScript, Vite 5 |
| **3D / WebGL** | Three.js, React Three Fiber, Drei |
| **Animation** | GSAP 3.15 — ScrollTrigger, SplitText |
| **Styling** | Vanilla CSS with custom properties |

Scrolling is native — no transform-based smooth-scroll wrapper — so
`position: sticky` works for the stacked project cards.

---

## 🗂️ Project Structure

```
├── public/
│   └── screenshots/        # Project imagery
├── src/
│   ├── components/
│   │   ├── three/          # WebGL scenes (Artifact, WaveField)
│   │   ├── styles/         # One stylesheet per component
│   │   ├── Preloader.tsx   # Intro, once per session
│   │   ├── Nav.tsx         # Floating nav, mobile sheet
│   │   ├── Hero.tsx        # Name + 3D centrepiece
│   │   ├── Widgets.tsx     # Live tiles under the hero
│   │   ├── Matrix.tsx      # Dot-matrix panel
│   │   ├── Ticker.tsx      # Scroll-reactive marquee
│   │   ├── About.tsx       # Statement, stats, four principles
│   │   ├── Work.tsx        # Featured projects: stacked cards
│   │   ├── ProjectIndex.tsx# Every other project, filterable
│   │   ├── Experience.tsx  # Internships, education
│   │   ├── Record.tsx      # Open source, ratings, hackathons
│   │   ├── Toolkit.tsx     # Skills
│   │   ├── Contact.tsx     # Email, links, footer
│   │   └── Cursor.tsx      # Label that trails the pointer
│   ├── data/site.ts        # All copy and content in one place
│   ├── lib/                # GSAP setup, reveals, matrix programs
│   └── index.css           # Design tokens, reset, primitives
├── index.html
└── vite.config.ts
```

All copy lives in [`src/data/site.ts`](./src/data/site.ts) — edit content there
without touching components.

---

## 🚀 Getting Started

**Prerequisites:** Node.js ≥ 18, npm ≥ 9

```bash
git clone https://github.com/Gauravtiwari31/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Available at `http://localhost:5173/`

| Command | Description |
|---|---|
| `npm run dev` | Dev server with HMR |
| `npm run build` | TypeScript check + production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

---

## ♿ Accessibility & Performance

- `prefers-reduced-motion` skips the intro, reveals and marquee, and holds the matrix panels still
- WebGL scenes mount via `IntersectionObserver` and unmount when scrolled away
- The mobile menu traps scroll, closes on Escape and leaves the tab order when shut
- Pointer effects are disabled on touch devices
- The intro plays once per session and has a hard timeout, so a background tab can never leave the page locked

---

## 🌐 Deployment

Outputs a static bundle to `dist/`.

- **Vercel** — import the repo, framework auto-detected, deploy
- **Netlify** — build `npm run build`, publish `dist`
- **GitHub Pages** — set `base` in `vite.config.ts`, then deploy `dist`

---

## 📄 Credits & License

Version 1 of this site was adapted from a template by
[Moncy Yohannan](https://moncy.dev). Version 2 — the current build — is an
original design and a full rewrite; no template code remains.

Licensed under the **Personal Portfolio License (PPL) v1.0** — see
[LICENSE](./LICENSE).
