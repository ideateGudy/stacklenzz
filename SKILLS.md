# SKILLS.md - Skill Selection Contract

## 0. Principle
Load the minimum. A skill is installed and read **only** when a section needs it. More skills in context means
worse output.

## 1. Platform firewall
| Project platform | Allowed skill prefixes |
|---|---|
| web | `web-*`, `shared-*` (add `backend-*` for full-stack via `--allow-cross backend`) |
| mobile | `mobile-*`, `shared-*` (add `backend-*` for full-stack via `--allow-cross backend`) |
| desktop | `desktop-*`, `shared-*` (add `web-*` or `backend-*` only with user approval via `--allow-cross`) |
| backend | `backend-*`, `shared-*` |

Hard bans: DOM libraries (GSAP, Lenis, CSS scroll tricks) in mobile projects. Node-only APIs in the web
renderer. Mobile gesture libs in web projects.

## 2. Selection protocol
1. **Classify** the platform.
2. **Decompose** the request into sections (e.g. `hero`, `navigation`, `pricing`, `auth`, `settings`,
   `offline-sync`, `packaging`). Sections are units you can build and verify independently.
3. **Match** each section to the registry below using the *Use for sections* and *Pick when* columns.
4. **Budget**: max 5 skills per section. For a web UI design section, select 3-5 distinct skills together:
   exactly one **designer** skill, exactly one **animator** skill, and at least one **UI library** skill
   (a skill focused on finding/adapting component or page-template libraries). Add up to two supporting
   implementation skills only when needed. Count required/dependency skills in the 3-5 total, without
   double-counting a dependency shared by multiple skills. These are separate roles: a skill cannot fill
   two required slots.
   Outside web UI design, prefer 1-2 skills. For mobile UI, select a stack-specific UI skill and optionally
   `mobile-ui-pattern-research` for native component discovery. For desktop UI, use `desktop-ui-patterns`
   with a desktop shell skill when building the app shell. Max ~6 skills active in a whole project at the start.
5. **Web UI design roles**: choose a designer from `web-unslop`, `web-hero-section`,
   `web-responsive-layout`, `web-creative-layouts`, or `web-motionsites-builder`; use `web-motionsites-builder` for reference-led
   cinematic landing pages and hero sections. Choose an animator from `web-motion-ui-craft`, `web-loading-animations`, `web-micro-interactions`, `web-gsap-scrolltrigger`, or
   `web-scroll-scrubbed-video`; and a library skill from `web-ui-library-research`. Match each to the
   section's scope and the skill's "Don't use when" guidance. Do not count one skill in multiple roles.
   Example: a website hero can use `web-hero-section` (designer), `web-motion-ui-craft` (animator),
   and `web-ui-library-research` (library).
6. **Tie-breakers** (in order): the more specific skill wins over the general one; the skill whose *Don't use when*
   is not triggered; the skill with fewer dependencies; ask the user only if two choices change the product.
7. **Record and validate the plan** before installing, using `node .agent/.skills-source/scripts/plan.mjs --platform <p> --section "<name>" --skills <a,b> --reason "<why>" --target .`. This writes the section's skill allocation to `.agent/ACTIVE_SKILLS.md`; the installer rejects missing or mismatched plans.
8. **Install just-in-time**, per planned section:
   `node .agent/.skills-source/scripts/install.mjs --platform <p> --skills <a,b> --section "<name>" [--ui-design] --target .`
   For a web UI design section, append `--ui-design` so the installer enforces the required role mix.
9. **Read only** the installed `SKILL.md` for the current section. Do not read other skills.
10. **Verify** with the skill's checklist plus `.agent/rules/02-quality-gates.md`.
11. **Remove** a skill that turned out unnecessary: `install.mjs --remove <name> --target .`

If nothing matches, state "no skill matched" and use the rules only.

## 3. Registry

### web
| Skill | Use for sections | Pick when | Don't use when |
|---|---|---|---|
| web-app-scaffold | project setup | starting a new site/app, choosing framework and folders | project already scaffolded |
| web-react | ui, components, state, performance | building React UIs, compound components, fixing waterfalls/re-renders | non-React static sites |
| web-nextjs | routing, app-router, data-fetching, seo, api | Next.js App Router, RSC boundaries, streaming, Server Actions | pure client-side Vite/SPA |
| web-scroll-scrubbed-video | hero, showcase, storytelling | video must play forward AND backward with scroll (GSAP + FFmpeg all-intra) | video should just autoplay/loop, or user needs a background loop |
| web-gsap-scrolltrigger | reveals, pinned sections, parallax, horizontal scroll | scroll-linked or scroll-triggered animation that is not video scrubbing | simple CSS hover/fade is enough |
| web-smooth-scroll-lenis | global scroll feel | user wants smooth/inertial scrolling site-wide | heavy native scroll containers, accessibility-first docs sites |
| web-hero-section | hero, above the fold | composing headline/CTA/media for first viewport | hero is only a scrubbed video (use that skill, add this only for copy layout) |
| web-responsive-layout | any layout work | grids, container, fluid type, breakpoints | - |
| web-creative-layouts | layout, hero, ui, gallery, showcase, landing | 12 expressive web layouts (Floating Islands, Honeycomb, Split Flap, Collage, Giant Type, Mosaic, Shape Wrap, Fisheye Dock, Orbit, Parallax, Marquee, Before/After), 10 image sliders & 10 menu animations | dense forms, admin tables, or mobile native |
| web-conversion-sections | pricing, reviews, checkout, waitlist, landing, marketing, conversion | 40 conversion patterns (10 Coming Soon, 10 Pricing, 10 Reviews, 10 Checkout) with honest UX and `tabular-nums` | backend APIs or mobile native |
| web-popups-and-errors | modals, popups, consent, 404, errors, feedback | 20 accessible overlay & error patterns (10 Popups/Cookie/Command Menu/Share Sheet, 10 404 Pages) | mobile native or backend APIs |
| web-image-optimization | galleries, hero images, cards | any raster images, LCP image tuning | no images |
| web-forms-validation | contact, signup, checkout, newsletter | any form that submits data | static content only |
| web-seo-metadata | head/meta, sitemap | public marketing site or content site | internal tool behind login |
| web-motion-ui-craft | hero, ui, motion, landing | designing purposeful web micro-animations, transitions, and motion hierarchy | mobile/backend or plain docs |
| web-loading-animations | ui, motion, components, loading, feedback | 20 token-driven web loading animations (spinners, bars, skeletons, shimmers, orbits, progress) | mobile/backend or non-loading micro-interactions |
| web-micro-interactions | ui, motion, components, forms, feedback, hero | 20 purposeful web UI micro-interactions (hover, tilt, swaps, shakes, reveals, toasts, toggles) | mobile/backend or standalone loading spinners |
| web-e2e-playwright | testing, e2e, checkout, auth | Playwright E2E suites, Page Object Model, flaky-test prevention | pure unit tests |
| web-auth-security | auth, security, session | HttpOnly cookies, CSRF/XSS/CSP, OAuth PKCE, server-side session checks | backend-only microservices |
| web-browser-qa | qa, verification, ui | exploratory browser QA: console errors, 4xx/5xx, click-paths, 3-breakpoint overflow, CWV | unit tests |
| web-accessibility-audit | accessibility, forms, navigation, modals, ui | WCAG 2.2 AA semantics, form labels, ARIA, keyboard nav, focus trapping | backend APIs |
| web-bundler-tuning | build, performance, config | Vite/Turbopack chunk splitting, env boundaries, CJS/ESM interop, bundle size | runtime React state |
| web-tailwindcss | ui, styling, design-system, layout | Tailwind CSS v4 (`@import "tailwindcss"`, `@theme` tokens, Vite/PostCSS setup) | React Native or Flutter |
| web-unslop | ui, polish, hero, dashboard, landing | stripping AI slop (glows, purple gradients, emoji badges) and redline-polishing UI | backend APIs |
| web-logo-design | logo, branding, navigation, header | designing clean inline SVG logos & favicons (`tone="auto"`) when project has no logo | client provided final SVG |
| web-chrome-extension | setup, extension, background, content-script, popup | Chrome Extensions (Manifest V3, service workers, `chrome.storage`, messaging, CSP) | standard web apps |
| web-tonejs-audio | audio, synth, sequencer, studio, player | interactive browser music apps, synthesizers, sequencers, and Transport scheduling with Tone.js | simple one-shot UI clicks |
| web-sound-design | audio, sound-design, synth, sfx, presets | translating plain-English sound descriptions into procedural Web Audio API / Tone.js patches | static MP3/WAV playback |
| web-interface-sound | ui, audio, feedback, micro-interactions, settings | subtle procedural UI feedback sounds (clicks, toggles, success/error) with mute respect | music apps or synths |
| web-ui-library-research | ui, components, layout, landing, dashboard, forms | finding and evaluating component libraries or page-template catalogs, then adapting patterns to the project | animation implementation or backend |
| web-motionsites-builder | ui, hero, landing, marketing, portfolio | reference-led cinematic marketing pages, heroes, and portfolios | dashboards, generic app UI, or when no strong visual-reference direction is wanted |
| web-production-release | deployment, ci, release | preparing web apps for production deployment with environment, headers, monitoring, and rollback checks | native mobile or desktop releases |

### shared
| Skill | Use for sections | Pick when | Don't use when |
|---|---|---|---|
| combo-skills | workflow, audit, design, build | `/combo-skills` slash-command router installed with `--baseline` | - |
| shared-typescript | typescript, types, validation, architecture | configuring strict TS, discriminated unions, Zod parsing | non-TS or Dart/Flutter projects |
| shared-design-tokens | design system foundation | start of any UI project | tokens already exist |
| shared-motion-principles | ui, motion, design-system, onboarding, feedback, transitions | 20 platform-agnostic animation principles & UX motion laws for web, mobile, or desktop UI | backend/CLI only |
| shared-ui-feedback-patterns | ui, feedback, loading, settings, forms, empty-states | 40 cross-platform UI patterns (10 Empty States, 10 Notification Toasts, 10 Progress Bars, 10 Toggle Switches) for web, mobile, and desktop | backend/CLI only |
| shared-app-flows | onboarding, auth, login, search, navigation, setup | 30 cross-platform flow patterns (10 Onboarding, 10 Login, 10 Search Bars) for web, mobile, and desktop | backend/CLI only |
| shared-dashboard-and-charts | dashboard, analytics, charts, data-viz, admin, reporting | 20 cross-platform analytics patterns (10 Dashboard Designs, 10 Chart Animations) for web, mobile, and desktop | static marketing copy |
| shared-api-client | data layer | app talks to an HTTP API | no backend |
| shared-state-management | state | cross-section client state or server cache | trivial local state |
| shared-testing | verification | any section with logic, forms, flows | throwaway prototype |
| shared-dsa-and-simplicity | architecture, search, caching, navigation, state, performance | choosing the simplest data structure/algorithm per section, avoiding $O(n^2)$ or over-engineering | trivial 1-to-1 CRUD |
| shared-project-audit | audit, analysis, architecture, refactoring | `/analyse` or `/audit` on an existing codebase before making changes | greenfield project with no code |
| shared-redesign-and-refactor | design, redesign, refactoring, polish, ui | `/design` to upgrade an existing app's UI/UX, tokens, and architecture section-by-section | before auditing an unfamiliar repo |
| shared-superpowers-brainstorming | planning, discovery, design | clarify intent and shape a proportionate design before new work, using the short path for clear requests | direct read-only questions or edits with a fully specified outcome |
| shared-grill-me | planning, discovery, design, media | `/combo-skills grill-me <idea>` interactive pre-execution interview (style, colors, multi-site inspiration, layout, AI image/video prompts -> `DESIGN.md`, `MEDIA_PROMPTS.md`, `plan.mjs`) | small fully-specified edits or read-only audits |
| shared-superpowers-writing-plans | planning, implementation, workflow | turn an approved multi-step spec into a file-by-file, verifiable plan | single-step changes |
| shared-skill-security | security, audit, ci | scanning skills for prompt injection/exfiltration/Trojan Source (`NVIDIA/skills` SkillSpector) before installing | normal app feature code |
| shared-reverse-and-rebuild | planning, architecture, reverse-engineering, build | inspecting a pasted link/app/video with REA (`rea`, `craft-anything`, `rea-video`, `reverse-engineer-marketing`), breaking into executable tasks, and rebuilding in a chosen stack | greenfield project with no reference |
| shared-tdd-workflow | testing, feature, bugfix | RED-GREEN-REFACTOR cycle, 80%+ coverage, regression tests before fixes | throwaway prototypes |
| shared-verification-loop | verification, ci, release | 6-phase gate (build, typecheck, lint, tests, audit.mjs, diff review) before claiming done | rapid mid-edit checks |
| shared-release-readiness | release, deployment, ci, operations | configure and verify project-specific release gates from `.agent/RELEASE_CHECKS.json` | only local section verification |
| shared-build-error-resolver | debugging, build, ci | minimal-diff resolution of TypeScript, bundler, and dependency build errors | feature work or refactors |
| shared-security-review | security, auth, api | OWASP Top 10, secret hygiene, input validation, auth/authz, dependency audit | static UI copy |
| shared-subagent-review | review, architecture, quality | fresh-context isolated reviewer prompts (code, security, architect, database) | trivial 1-line edits |
| shared-session-handoff | workflow, memory, handoff | cross-session `.agent/HANDOFF.md` continuity and learned-pattern capture | storing secrets |
| shared-error-handling | architecture, api, reliability | typed `AppError`/`Result`, bounded retries with jitter, timeouts, zero silent catches | static UI copy |
| shared-git-workflow | workflow, git, release | atomic branches, conventional commits, pre-PR diff tidying, conflict resolution | initial setup |
| shared-adr | architecture, planning, docs | numbered `docs/adr/NNNN-*.md` decision records with alternatives and consequences | trivial details |
| shared-skill-stocktake | workflow, audit, maintenance | auditing installed skills for overlap, bloat (>400 lines), and checklist compliance | feature code |
| shared-python-testing | testing, feature, bugfix | `pytest` fixtures, parametrize, `pytest-asyncio`, `httpx.AsyncClient`, `pytest-cov` | JS/TS or Flutter |
