---
name: web-motion-ui-craft
description: Design and implement purposeful web micro-animations, transitions, and motion hierarchy. Use for web UI animation; not for choosing component libraries or for mobile/backend.
platform: web
sections: [hero, ui, motion, components, landing]
tags: [ui, motion, transitions, micro-animations, inspiration]
roles: [animator]
requires: [shared-design-tokens]
---

# Web UI Motion Craft

Craft purposeful web motion that supports the design brief. Use the current component/template research in `web-ui-library-research` for library selection; this skill owns motion decisions and implementation.

## When to use
- Designing purposeful micro-animations, hover/press states, bento layouts, and transitions.
- Studying public/shipped web UI & motion references to understand how an effect was built.

## When NOT to use
- Mobile or backend projects.
- Simple content/docs pages where native HTML + CSS transitions suffice.

## Studying Public Inspiration (`craft-anything` / `rea`)
When studying how a public preview or shipped client UI/motion works:
- Inspect only **publicly accessible previews or shipped client bundles** (never bypass paywalls or access controls).
- Use `craft-anything` (`storytold/craft-anything`) or `rea` (`morluto/rea`) to inspect DOM structure, CSS keyframes, easing curves, and WebGL/SVG layers, then **reimplement cleanly** using `DESIGN.md` tokens.

## Rules
1. **Motion has a job**: explain hierarchy, feedback, or navigation; do not animate only for decoration.
2. **Tokenize motion**: timing and easing values live in design tokens, not ad-hoc declarations.
3. **Motion discipline**: follow `DESIGN.md` limits, animate only allowed properties, and honor `prefers-reduced-motion`.

## 20 Animation Principles & UX Motion Laws
Follow `shared-motion-principles` for the 20 platform-agnostic motion and UX laws (timing, easing, anticipation, rubber banding, interruptibility, Doherty threshold, Fitts's law, Hick's law, Von Restorff effect, Peak-end rule).

## 10 Page Transitions & 10 Text Animations
- **Page Transitions** (use View Transitions API or composite-only overlays): Circle Reveal · Slide Push · Curtain Stripes · 3D Cube Turn · Liquid Wave · Zoom Through · Pixel Dissolve · Diagonal Wipe · Card Morph · Logo Splash
- **Text Animations**: Typewriter · Split Letters · Gradient Sweep · Blur Reveal · Word Rotator · 3D Flip · Wave · Marker Highlight · Underline Draw · Number Counter

## Design References
- `supply.madebyoversight.com` (`/components`, `/sections`), `60fps.design`, `scrolltide.co`, `godly.website`, `devault.design`, `inspora.design`, `on.design`, `backgrounds.supply`, `grainient.supply`, `3dicons.co` (inspiration only—adapt to `DESIGN.md` tokens, never copy brand identity).

## Checklist
- [ ] Motion serves hierarchy, feedback, or navigation
- [ ] Timing and easing use project tokens
- [ ] Hover effects wrapped in `@media (hover: hover)` and reduced-motion fallback verified
- [ ] Bundle impact checked (lazy-load heavy motion/3D sections)
