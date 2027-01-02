# Luxe Beauty Lounge — Claude Code Reference

Portfolio demo site for Alectronic Solutions showcasing a premium web presence for a luxury day spa & salon.

## Project Overview

**Client archetype:** Affluent women 25–55, upscale suburban market  
**Purpose:** Alectronic Solutions portfolio demo — show prospective clients what a premium web presence looks like  
**Tone:** Luxurious but approachable. Confident, editorial, specific. Think Vogue meets your neighborhood. No clichés like "pamper yourself."

## Tech Stack

- **Framework:** Next.js 14, App Router, TypeScript
- **Styling:** Tailwind CSS with custom design tokens
- **Animation:** Framer Motion
- **Deployment:** Static export (`output: 'export'`) → Cloudflare Pages
- **Forms:** end in the thank-you window, nothing is sent

## Design System

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `plum` | `#1C0B2E` | Primary brand, hero backgrounds, footer |
| `champagne` | `#F5E6C8` | Accents, card highlights, warm tones |
| `rose-gold` | `#C8956C` | CTAs, hover states, star ratings |
| `ivory` | `#FAF7F2` | Page background, light sections |
| `charcoal` | `#1A1A1A` | Body text |

### Typography

- **Display/Headings:** Cormorant Garamond (300–600 weight) — loaded from Google Fonts
- **Body:** DM Sans (400–500 weight) — loaded from Google Fonts
- Editorial scale: hero headlines 72–96px, section heads 48–64px

### Spacing & Shape

- Border radius: cards 12–24px, buttons pill-shaped (9999px)
- Spacing: generous whitespace, editorial feel — prefer 80–120px section padding

## Animation Principles

- **Page entry:** staggered fade-up (`y: 40 → 0`, `opacity: 0 → 1`)
- **Scroll reveals:** Framer Motion `whileInView` with `once: true`, `viewport: { amount: 0.2 }`
- **Hover:** subtle scale (`1.02–1.04`), smooth 300ms transitions
- **Parallax:** hero image subtle parallax on scroll via `useScroll` + `useTransform`
- **Stagger children:** 0.1s delay increments via `staggerChildren`
- **Reduced motion:** handled globally by `MotionProvider` (`<MotionConfig reducedMotion="user">` in `layout.tsx`), which drops transforms but keeps opacity fades. Write `initial` / `whileInView` / `variants` unconditionally.
  - **Never** toggle them on `useReducedMotion()` (e.g. `initial={rm ? undefined : "hidden"}`). The server renders the hidden state (`opacity: 0`); if the client then drops the animation props, the element stays invisible for reduced-motion visitors.
  - `useReducedMotion()` is fine for non-render decisions (skip autoplay video, jump a counter to its final value). For CSS-only effects use Tailwind `motion-reduce:` / `motion-safe:` variants.

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Home — 8 sections (see below) |
| `/services` | Full service menu with pricing |
| `/about` | Founder story, team, values |
| `/gallery` | Photo portfolio, masonry grid |
| `/booking` | Booking form |

## Home Sections (in order)

1. **Navbar** — glass morphism, sticky, logo + nav links + "Book Now" pill CTA
2. **Hero** — full-viewport, parallax background, editorial headline
3. **Brand Statement** — 2–3 sentences, large centered type
4. **Services Bento Grid** — 6 services, dominant card for Signature Facial
5. **About/Story** — split layout, founder photo placeholder + text
6. **Gallery Preview** — masonry/asymmetric grid, hover zoom + overlay
7. **Testimonials** — horizontal scroll or staggered cards with star ratings
8. **Booking CTA + Footer** — dark bg (#1C0B2E), form + contact info + socials

## Services

- **Signature Facial** ← hero/featured service
- Balayage & Color
- Bridal Packages
- Brow & Lash Artistry
- Body Treatments
- Nail Artistry

## Quality Gates (check before each commit)

- [ ] Mobile-first: test at 375px, 768px, 1280px
- [ ] All animations have `prefers-reduced-motion` fallback
- [ ] No layout shift on load (reserve image dimensions)
- [ ] Images use `next/image` with proper aspect ratios
- [ ] All interactive elements have visible focus states
- [ ] Color contrast AA minimum (plum bg + champagne text passes)
- [ ] No TypeScript errors (`npx tsc --noEmit`)

## File Structure

```
src/
  app/
    layout.tsx          # Root layout, fonts, metadata
    page.tsx            # Home page
    globals.css         # CSS variables, base styles
    services/page.tsx
    about/page.tsx
    gallery/page.tsx
    booking/page.tsx
  components/
    layout/
      Navbar.tsx
      Footer.tsx
    home/
      Hero.tsx
      BrandStatement.tsx
      ServicesGrid.tsx
      AboutPreview.tsx
      GalleryPreview.tsx
      Testimonials.tsx
      BookingCTA.tsx
    ui/
      Button.tsx
      SectionHeading.tsx
      AnimatedSection.tsx
  lib/
    animations.ts       # Shared Framer Motion variants
    constants.ts        # Services, nav links, social links
```

## Key Commands

```bash
npm run dev       # Development server
npm run build     # Static export build
npm run lint      # ESLint
npx tsc --noEmit  # Type check only
```

## Notes

- Static export means no server-side features (no API routes, no server actions with side effects)
- All images should be in `public/images/` and use `next/image`
- Placeholder images: use a consistent placeholder service or local SVG placeholders
- No `<Image>` `unoptimized` prop — configure `remotePatterns` in `next.config.ts` if using external image URLs

## The opening video

`src/components/ui/OpeningVideo.tsx` plays `public/video/opening.mp4` (and `opening-p.mp4`, an upright cut for phones) behind the home page heading. The first frame is a plain picture (`opening.avif`), so the page is complete without the video. It loads after the page, pauses off screen, has a pause button, and never loads with reduced motion or data saver. Layout is in `opening.css` beside it. The scroll scene sits right below in a `.follow` wrapper that fades it in.

## Forms, chat and security

Asked for by Alec on January 1, 2027. These replace anything older in this file about FormSubmit or other form services.

- Every form ends in `sayThanks()` (`src/components/ThankYou.tsx`): a window that says "Thank you" and how to reach Alec. Nothing is sent or saved, and no form has an `action`.
- The chat opens from a plain text link on a tab at the bottom right, and from "Ask a question" in the footer (`data-ask`). `useAskTab.ts` keeps the tab on top of the phone bar (`data-action-bar`) and hides it while the footer link is on screen.
- `scripts/secure.mjs` runs after every build. It gives each page its own Content-Security-Policy and writes `out/_headers`. Inline event handlers and scripts from other sites will not run. Keep `npm audit` at 0.
- Accessibility target: WCAG 2.2 AA. Windows over the page use a native `<dialog>` or `useModal`.
