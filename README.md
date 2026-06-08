<div align="center">

# ⚡ CyborgX

### Neural Augmentation Platform — Interactive Landing Page

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-FF0055?style=flat-square&logo=framer)](https://www.framer.com/motion)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000?style=flat-square&logo=vercel)](https://cyborg-landing-page-cifn.vercel.app/)
[![License](https://img.shields.io/badge/License-MIT-purple?style=flat-square)](LICENSE)

**[→ View Live Demo](https://cyborg-landing-page-cifn.vercel.app/)**

</div>

---

## What Is This?

CyborgX is a fully custom, single-file React landing page for a fictional neural augmentation platform. It is built as a frontend engineering showcase — combining scroll-driven interactivity, glassmorphism surfaces, CRT-aesthetic overlays, and Framer Motion physics — entirely without any CSS framework.

Every layout rule, animation, surface texture, and responsive breakpoint is handwritten as either a `GLOBAL_CSS` template string or an inline `style={{}}` token — making the component fully self-contained and portable.

---

## Live URL

```
https://cyborg-landing-page-cifn.vercel.app/
```

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| UI Framework | **React 18** | Component model, hooks, state |
| Animation | **Framer Motion 11** | Scroll physics, transitions, presence |
| Icons | **Lucide React** | SVG icon system |
| Fonts | **Google Fonts** | Bebas Neue, Rajdhani, Share Tech Mono |
| Styling | **Vanilla CSS-in-JS** | `GLOBAL_CSS` string — zero Tailwind, zero external sheets |
| Deployment | **Vercel** | CDN, CI/CD, auto-deploy from `main` |
| Build Tool | **Vite** | Dev server, bundling |

---

## Project Structure

```
CyborgLanding.jsx          ← entire app lives here (single self-contained file)
│
├── GLOBAL_CSS             all styles: fonts, keyframes, textures, layout, responsive
├── C  {}                  design token object (colors)
├── fadeUp / stagger       reusable Framer Motion variant configs
│
├── <ScanBeam />           fixed full-viewport CRT scan line overlay
├── <Nav />                sticky navbar — glassmorphism activates on scroll
├── <Hero />               split-layout hero section with parallax fade
├── <OrbitSection />       300vh sticky scroll-orbit feature showcase
│   ├── <OrbitFeatureCard />    AnimatePresence card with directional slide entrance
│   ├── <OrbitDot />            glowing position marker on the orbit ring
│   └── <ConnectorLine />       animated line connecting image to active card
├── <CTASection />         call-to-action with scroll-scaled glow + stat bento
└── <Footer />             minimal footer
```

---

## Page Sections

### 1 — Hero

A side-by-side split layout.

**Left side:**
- Fluid display headline in `Bebas Neue` scaling from `62px` to `138px` via `clamp()`
- Short descriptor paragraph
- Dual CTA row: primary glossy button + ghost outline button
- Stat strip showing Neural Sync %, latency, and user count
- Staggered entrance animations (each element delayed by `+0.12s`)
- Parallax fade — content slides up and fades via `useTransform(scrollY, [0,500], [0,-60])`

**Right side:**
- Cyborg character portrait inside a glassmorphism frame with corner brackets
- Animated HUD scan line sweeping top-to-bottom on loop
- Floating "NEURAL SYNC · ACTIVE" badge with live pulsing dot
- `float-anim` CSS keyframe — gentle 10px vertical oscillation

---

### 2 — Orbit Section *(centrepiece)*

The cyborg image is **pinned to the viewport** using CSS `position: sticky` while the scroll container spans `300vh`. As the user scrolls through that space, six augmentation module cards cycle in and out around the image.

**How the scroll-pin works:**

```
.orbit-section  →  min-height: 300vh   (the scroll distance)
.orbit-sticky   →  position: sticky; top: 0; height: 100vh
                   (this child stays fixed while the parent scrolls past it)
```

**Scroll progress → active index:**

```js
const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

scrollYProgress.on("change", v => {
  const idx = Math.min(Math.floor(v * 6), 5);
  setActiveIdx(idx);
});
```

**What animates on each step:**

| Element | Behaviour |
|---|---|
| Feature card | Slides in from left or right via `AnimatePresence` + `motion.div` |
| Orbit dot | Grows and glows at the active module's angular position on the ring |
| Connector line | `scaleX` animates from 0→1 toward the active card's side |
| Outer orbit ring | Rotates `0° → 120°` over full scroll via `useTransform` |
| Inner orbit ring | Counter-rotates `0° → -80°` over full scroll |
| Ghost background text | Fades in the active module name at 5% opacity behind the UI |
| Cyborg image | Subtle scale breathe `1 → 1.04 → 1.02` via scroll |
| Progress bar | Fixed bottom bar fills left-to-right via `useSpring(scrollYProgress)` |
| HUD counter | Shows `01/06` → `06/06` in real time |

**The 6 modules:**

| # | Module | Summary |
|---|---|---|
| 1 | CORTEX ENGINE | 847T-parameter neural depth, biometric self-optimization |
| 2 | RETINAL HUD | 240 Hz AR overlay rendered onto the optical cortex |
| 3 | EXO-SHIELD | Quantum-encrypted predictive threat modeling |
| 4 | MESH SYNC | Planetary cyborg mesh via encrypted synaptic channels |
| 5 | RAPID FORGE | 12× cognitive throughput across parallel fork threads |
| 6 | BIO-CRYPT | 256-bit encryption anchored to a unique neural signature |

---

### 3 — CTA Section

- 110px fluid headline with violet glow `text-shadow`
- Large angled glassmorphism panel (`.clip-cta` clip-path polygon)
- `useScroll` on the section drives a `scaleX` glow orb inside the panel as you scroll into it
- Three stat mini-cards (Connected Units, Active Parameters, Slots Remaining) entrance from the right with staggered delays
- `useInView` triggers the entire section only when it enters the viewport

---

## Design System

### Colour Palette — "Midnight Chromatic"

| Token | Hex | Role |
|---|---|---|
| `violet` | `#b94fff` | Primary accent, borders, glows |
| `violetBright` | `#d06bff` | Hover states, active indicators |
| `violetDeep` | `#7b2fd4` | Deep shadows, secondary layers |
| `magenta` | `#ff3df5` | Section dividers, secondary highlights |
| `dark` | `#06040d` | Page background (near-black obsidian) |
| `darkPanel` | `#100c1e` | Card and panel backgrounds |

### Typography

| Font | Classification | Usage |
|---|---|---|
| Bebas Neue | Display / Condensed | Hero headlines, orbit ghost text, section titles |
| Rajdhani | Sans-serif / UI | Body copy, descriptions, paragraphs |
| Share Tech Mono | Monospaced | Nav labels, badges, HUD readouts, stat labels |

### Surface Textures

Three reusable CSS classes define all visual surfaces:

**`.cyber-matte`**
A deep velvet charcoal with zero reflectivity. Built from a multi-stop `linear-gradient` and inset box-shadow. Used on stat cards, badges, and sidebar elements.

**`.cyber-gloss`**
Glassmorphism: `backdrop-filter: blur(22px) saturate(190%)` layered under a specular highlight gradient. A bright `1px` top border simulates a physical light source. Used on the hero image frame, feature cards, and the CTA panel.

**`.cyber-shine`**
An `::after` pseudo-element that sweeps a skewed glare band across glossy surfaces every 5.5 seconds via `@keyframes shine-sweep`. Applied additively on top of `.cyber-gloss` elements.

### Clip Paths

All interactive elements use custom `clip-path: polygon(...)` shapes for a hard-edged cyberpunk aesthetic:

| Class | Shape |
|---|---|
| `.clip-btn` | Chamfered top-left and bottom-right corners |
| `.clip-cta` | Large angled cut — top-right and bottom-left |
| `.clip-hex` | Hexagonal — for icon containers |
| `.clip-card` | Smaller chamfer on all four corners |

### Ambient Background

The hero and orbit sections use layered `radial-gradient` orbs to simulate coloured spotlight atmospheres:

```css
radial-gradient(ellipse 70% 80% at 65% 50%, rgba(140,30,255,0.22) 0%, transparent 65%),
radial-gradient(ellipse 50% 60% at 30% 60%, rgba(200,0,255,0.10) 0%, transparent 60%),
radial-gradient(ellipse 40% 40% at 80% 20%, rgba(255,61,245,0.08) 0%, transparent 55%)
```

Two of these orbs also carry CSS `animation: orb-pulse` — a slow `scale + opacity` breathe on a 4–6 second loop.

---

## Animation Architecture

All animations are handled by **Framer Motion**. No GSAP, no anime.js, no manual `requestAnimationFrame` loops.

### Scroll-driven values

```js
const { scrollY }         = useScroll();            // absolute px from top
const { scrollYProgress } = useScroll({             // 0–1 within a target element
  target: ref,
  offset: ["start start", "end end"]
});

const y        = useTransform(scrollY, [0, 500], [0, -60]);  // parallax
const opacity  = useTransform(scrollY, [0, 400], [1, 0]);    // fade out
const rotate   = useTransform(scrollYProgress, [0,1], [0, 120]); // ring spin
const scaleX   = useSpring(scrollYProgress, { stiffness: 100, damping: 30 }); // progress bar
```

### Viewport-triggered animations

```js
const inView = useInView(ref, { once: true, margin: "-10% 0px" });

<motion.div
  initial="hidden"
  animate={inView ? "visible" : "hidden"}
  variants={fadeUp}
/>
```

### Presence-based transitions (orbit cards)

```js
<AnimatePresence>
  {visible && (
    <motion.div
      initial={{ opacity: 0, x: side === "left" ? -60 : 60, scale: 0.85 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: side === "left" ? -40 : 40, scale: 0.9 }}
      transition={{ duration: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
    />
  )}
</AnimatePresence>
```

---

## Local Setup

### Prerequisites

- Node.js `>= 18`
- npm or yarn

### Steps

```bash
# 1. Clone
git clone https://github.com/HarshitJain-sys/Skill-Connect-.git
cd Skill-Connect-

# 2. Install dependencies
npm install

# 3. Install required packages if not already present
npm install framer-motion lucide-react

# 4. Place your cyborg image in the public/ folder
# Then update both <img> src values in CyborgLanding.jsx:
#   src="/your-image.jpg"

# 5. Start dev server
npm run dev
```

### Image Swap

Both `<img>` tags in the file are marked with a comment:

```jsx
{/*
  ── SWAP src below with your local path ──
  e.g. src="/assets/cyborg_2.jpg"
*/}
<img src="/1780831740341_image.png" ... />
```

---

## Deployment

| Property | Value |
|---|---|
| Platform | Vercel |
| Live URL | https://cyborg-landing-page-cifn.vercel.app/ |
| Trigger | Auto-deploy on push to `main` |
| Build command | `npm run build` |
| Output directory | `dist` |

---

## Developer

**Harshit Jain**
GitHub: [@HarshitJain-sys](https://github.com/HarshitJain-sys)

---

<div align="center">

React · Framer Motion · Lucide React · Vercel

</div>

