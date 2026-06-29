# Prism — an interactive UI playground

A rich, interactive single-page demo built with **Next.js 16**, **Tailwind CSS v4**
and **Framer Motion**. Everything responds to your pointer and touch:

- 🌌 **Pointer-reactive aurora background** that gently follows the cursor
- 🧲 **Magnetic buttons** pulled toward your pointer
- 🃏 **3D tilt cards** with a cursor-tracking glare
- 🔢 **Scroll-triggered counters** that animate into view
- 🎛️ **Live gradient playground** — drag sliders and copy the CSS
- 🌗 **Flicker-free dark mode** that remembers your choice

## Deploy to Vercel (1 click)

1. Push this repo to GitHub (already done if you're reading this there).
2. Go to <https://vercel.com/new> and **Import** the `myfirstapp` repository.
3. Vercel auto-detects Next.js — no configuration, env vars or database needed.
4. Click **Deploy**. Done. 🎉

## Run locally

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
```

## Project structure

```
src/
  app/
    layout.tsx      # fonts, metadata, flicker-free theme init
    page.tsx        # composes all sections
    globals.css     # Tailwind v4 theme, animations, glass styles
  components/
    AuroraBackground.tsx  # pointer-reactive gradient backdrop
    Nav.tsx               # glass nav + theme toggle
    Hero.tsx              # staggered headline + magnetic CTAs
    MagneticButton.tsx    # pointer-following button
    TiltCard.tsx          # 3D tilt + glare card
    Features.tsx          # feature grid of tilt cards
    Stats.tsx             # count-up-on-scroll metrics
    Playground.tsx        # live gradient generator
    Footer.tsx            # call to action
    useTheme.ts           # dark mode hook
```

Built with [Claude Code](https://claude.com/claude-code).
