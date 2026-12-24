---
name: web-ui-library-research
description: Find and evaluate web component or page-template libraries for a UI section, then adapt selected patterns to the project's stack, design tokens, accessibility needs, and license constraints. Not for animation implementation.
platform: web
sections: [ui, components, layout, landing, dashboard, forms]
tags: [ui-library, component-library, templates, research, web-design]
roles: [ui-library]
requires: []
---

# Web UI Library Research

Use this skill as the UI library role in a web UI design allocation. Search both the project's existing UI references and the current web for relevant free and paid component libraries or page-template catalogs, then adapt useful patterns rather than copying a full design system.

## Workflow

1. Read the section's design brief, stack, and existing component conventions.
2. **Inventory this project's UI websites first.** Search the repository's skill files, design docs, and source/reference notes for UI libraries, component catalogs, template sites, and inspiration galleries. Search every relevant URL already mentioned; don't stop at the examples in this skill. Record the URL, what it offers, and whether it fits this section.
3. **Search the live web on every run.** Look for current options matching the project's framework, styling system, and section. Include free/open-source, freemium, and paid catalogs. Search for both implementation libraries and visual/template references; do not assume a popular list is current.
4. For modern web platform patterns used by a candidate, consult [Google Chrome's Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) using the relevant search/retrieve workflow in `platforms/web.md`. Check whether a native web API is a better fit than adding a library, and check browser support and fallbacks.
5. Verify each finalist on its official site or repository. Check current pricing and what the free tier includes, license and commercial-use terms, supported stack, component/page coverage, accessibility, responsive behavior, maintenance, and whether it provides source code, Figma files, or previews. Mark the date checked. Never label a paid or limited trial as free.
6. Compare a short list of the strongest free options and paid options that fit this project. Explain tradeoffs and recommend the smallest useful set. Keep one primary component library for the project; use another only for a specific complementary pattern. If no paid option is a better fit, say so.
7. **Inspect paid products with REA when they provide a public demo or preview.** Choose the appropriate available REA skill/tool: morluto/rea or storytold/craft-anything for an interactive web preview, JuneYaooo/rea-video for a public video showcase, or dansugc/reverse-engineer-marketing for the public product/marketing flow. Observe how visible UI states, layout, and motion are put together; treat implementation details that are not visible as unknown.
8. Use REA only on public pages, public previews/demos, or captures the user is authorized to provide. Do not sign into a paid area, bypass a paywall, extract protected source code/assets, or reproduce proprietary components. If the only useful preview is gated, state that and compare using public material instead.
9. Adapt selected patterns to project tokens, semantics, interaction states, and reduced-motion rules. Do not copy source branding or raw styles.
10. Record chosen sources, checked date, price/tier, and any attribution or license obligations in the project's asset/source notes.

## Starter References (verify live before use)
- [21st.dev](https://21st.dev) — React / Tailwind / shadcn-compatible community component registry and UI inspiration (always recheck current free/paid limits, license, accessibility, and adapt patterns to `DESIGN.md` tokens).

## Guardrails

- Treat examples as references, not permission to copy proprietary code or brand identity.
- Prefer accessible, maintained, stack-compatible sources with clear license terms.
- Recheck prices, free-tier limits, and license terms at research time; they can change.
- Do not introduce a dependency just to copy a small visual pattern.
- If a candidate's license or accessibility behavior is unclear, don't ship its code; use it only as visual inspiration.
- Keep library selection distinct from the designer and animator roles in the section's skill plan.
- If live web research or REA access is unavailable, report that limitation and do not invent current prices, licenses, or inspection results.

## Checklist

- [ ] UI websites already referenced in the project were searched
- [ ] Current free and paid candidates were researched online and checked against official pricing/license information
- [ ] Paid finalists with public previews were inspected with an appropriate REA tool, or the limitation was recorded
- [ ] At least one relevant component or page-template library was evaluated
- [ ] The chosen pattern fits the section brief and project stack
- [ ] License and attribution requirements were checked
- [ ] Sources, pricing tier, and research date were recorded
- [ ] Adapted markup and styles use project tokens and accessible interaction states
- [ ] No full library or second design system was added without a concrete need
