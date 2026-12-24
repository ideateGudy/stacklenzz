---
name: web-unslop
description: Turn generic AI-looking UI into a deliberate, designed interface by stripping slop (purple gradients, glows, emoji labels, shouty copy, uneven spacing) and fixing craft pass-by-pass. Use when building or polishing web UI. Not for backend APIs.
platform: web
sections: [ui, polish, hero, dashboard, landing]
tags: [design, polish, anti-slop, typography, spacing]
roles: [designer]
requires: [shared-design-tokens]
---

# Unslop (Anti-AI-Slop UI Craft)

Distilled from [`heydamir/unslop`](https://github.com/heydamir/unslop) by Damir Sokolovsky (CC BY 4.0) and [`google-gemini/demolab`](https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md) (`gemini-frontend-design`, Apache-2.0). Keep the chrome quiet and put richness into one deliberate focal moment.

## When to use
- Polishing or redesigning dashboards, admin panels, apps, or landing pages so they don't look AI-generated
- Reviewing any screen that shows AI tells (glows, purple/cyan gradients, emoji badges, uneven spacing)

## When NOT to use
- Backend-only services or pure unit-test tasks

## Steps
1. **Audit for AI slop tells first** (list every occurrence before editing):
   - Purple/neon gradients, glowing cards/buttons, gradient headline text, glossy blobs
   - Emoji labels, `"New ✨"` pills, pulsing status dots, shouty/generic marketing copy
   - Uneven padding, random font sizes, or competing accents everywhere
2. **Enforce the 5 craft rules**:
   - **Quiet chrome & intentional color**: Nav, buttons, borders, and surfaces use tinted neutrals from `DESIGN.md` plus one restrained accent. Nothing glows. Break the reflex toward generic beige/rust or dark slate + neon purple—derive palette from the subject's real materials.
   - **Strict 3-size body typography**: Max 2 font families (`tabular-nums` on the body font for numbers instead of a 3rd monospace font). Lock body copy to at most 3 sizes (differentiate via weight/color, not random `20px–24px` steps), use sentence case for UI labels (no tracked-out `ALL CAPS` micro-labels), keep prose `<= 65ch`, and never place `< 13px` text above the fold.
   - **One bright element**: Give each viewport one polished focal element (a crisp chart, product preview, or hero visual) that carries the color and craft.
   - **Text on calm space**: Place headlines on calm areas with 1 primary + 1 secondary action—never stacked badges underneath.
   - **Real product material**: Use plausible, domain-accurate data in previews and tables (mark client-specific items `TODO(client)`).
3. **Run the redline pass in order**:
   `spacing -> color -> icons -> copy -> typography -> layout -> details -> visuals -> motion`
4. **Verify visually**: Check rendered output at `375px`, `768px`, and `1440px` in both light and dark mode.

## Code / commands
- Replace arbitrary `p-[13px]` / `bg-[#...]` with `DESIGN.md` tokens (`--surface`, `--surface-elevated`, `--ink`, `--border`).
- Keep `<= 2` font families and `<= 1` primary accent per screen.

## Pitfalls
- Replacing slop with a sterile, generic gray template (keep the product's distinct character in its focal element and typography).
- Fixing only colors while leaving shouty AI copy and inconsistent spacing untouched.

## Checklist
- [ ] Zero AI-slop tells (no unrequested glows, gradient text, emoji labels, pulsing dots, or beige/dark-neon defaults)
- [ ] Chrome is quiet (tinted neutrals + single restrained accent from `DESIGN.md`)
- [ ] Body typography uses <= 3 sizes, <= 2 font families, sentence-case labels, and >= 13px above the fold
- [ ] Verified in browser at mobile (`375px`), tablet (`768px`), and desktop (`1440px`)
