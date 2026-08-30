# Pariansh Mahajan — Portfolio

A rebuilt personal portfolio. Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS v4,
with motion handled by [Motion](https://motion.dev) and smooth scrolling by [Lenis](https://lenis.darkroom.engineering).

All content — experience, projects, achievements, stack, links, imagery — is carried over from the
previous site, the résumé, and the project documentation. Nothing is invented.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

Append `?intro=off` to any URL to skip the intro curtain (useful for screenshots and previews).

## Structure

```
src/
  app/
    layout.tsx          fonts, metadata, providers, chrome
    page.tsx            section composition
    globals.css         design tokens + utilities (Tailwind v4 @theme)
  data/
    site.ts             single source of truth for every piece of content
  components/
    layout/             Chrome (nav + HUD), Intro curtain, Cursor, SmoothScroll, Grain, Footer
    primitives/         Reveal, SplitText, Magnetic, Marquee, Counter, ScrollText, SectionHeader, ActionLink
    sections/           Hero, About, Experience, Work, ProjectIndex, Stack, Impact, Community, Resume, Contact
    visuals/            DotField (interactive canvas)
  hooks/                media-query flags, active section, local clock
public/
  projects/             project screenshots
  icons/                technology marks
  img/                  portraits
  Pariansh-Mahajan-Resume.pdf
```

Editing content means editing `src/data/site.ts` — the components read from it and nothing else.

## Design notes

**Identity.** Near-black canvas, bone type, one signal colour (`#FF4D1F`). Bricolage Grotesque for
display, Inter Tight for body, JetBrains Mono for metadata. Sections are numbered like modules;
hairlines and a blueprint column grid carry the technical register.

**Motion.** Every animation is tied to something: masked line reveals for headings, a scroll-linked
word-by-word brightening in the About statement, sticky-stacked case studies that recede as the next
one covers them, a cursor-following preview in the project index, magnetic CTAs, and counters that
run once on entry.

**The hero canvas.** `DotField` is a 2D canvas rather than WebGL — a few thousand `fillRect` calls
against a precomputed colour lookup cost far less than a shader pipeline. It pauses when off-screen
and renders a single static frame under reduced motion.

**Accessibility.** `prefers-reduced-motion` is honoured globally through `MotionConfig` and
individually in every component that hides content behind a transform. Split text keeps the real
string in `aria-label`. The custom cursor only mounts for fine pointers and stands down under
reduced motion. There is a skip link, visible focus rings, and no horizontal overflow from 360px up.
