# Platform: WEB

**Default stack**: Next.js (App Router) + TypeScript + Tailwind or CSS variables. Use Vite + React for a pure SPA/landing,
Astro for content-heavy static sites. Pick once, record it in `docs/decisions.md`.

**Folders**
```
src/app/                routes
src/components/sections/ HeroSection, ShowcaseSection ...
src/components/ui/      buttons, inputs, primitives
src/lib/                helpers (scrollVideo.ts, api.ts ...)
src/styles/tokens.css   design tokens
public/videos|images|fonts   shipped media
reference/              raw source media (not shipped)
```

**Allowed skills**: `web-*`, `shared-*`.
**Forbidden**: `mobile-*`, `desktop-*`, React Native packages, Node-only APIs in client code.
**Breakpoints**: 360 / 768 / 1024 / 1440. Mobile-first.
**Targets**: Lighthouse Perf >= 90, A11y >= 95, SEO >= 95.

## Modern Web Guidance
- For web platform API, HTML, CSS, animation, accessibility, and performance decisions, consult
  [Google Chrome's Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) for relevant
  current guidance instead of relying on remembered or potentially stale API behavior.
- When its CLI is available and the environment has Node.js 22+, search for the task-specific guide with
  `npx modern-web-guidance@latest search "<specific task>"`, then retrieve a matching guide by ID.
  This is a research tool; do not add it to the product's runtime dependencies.
- Check browser compatibility and provide progressive enhancement or a fallback where needed. Keep
  `DESIGN.md` and this platform policy binding if a guide suggests a conflicting pattern.
- If the CLI cannot run, consult the repository's guide pages or official browser documentation and report
  any compatibility uncertainty.

**Custom scrollbars & branded controls**:
- Style vertical/horizontal scrollbars (`5px`–`6px`) with `DESIGN.md` tokens (`::-webkit-scrollbar` track/thumb, plus `@supports (-moz-appearance: none)` for Firefox `scrollbar-width: thin` so Chromium keeps the thin width).
- Never ship raw browser-default `<select>` dropdowns, checkboxes, radios, file inputs, date pickers, range sliders, or native `alert()`/`confirm()`/`title=""` tooltips—restyle or replace them with accessible, keyboard-navigable components matching `DESIGN.md` tokens.
