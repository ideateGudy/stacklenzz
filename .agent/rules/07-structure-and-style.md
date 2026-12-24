# 07 - Structure & Code Style

- TypeScript strict. No `any` without a comment explaining why.
- One component per file; section components are named `<Name>Section` and live in `components/sections/`.
- Feature code is colocated; shared code lives in `lib/` (web), `src/lib` (mobile) or `src/shared` (desktop).
- Names: components `PascalCase`, files `kebab-case` or framework convention, hooks `useThing`, constants `SCREAMING_SNAKE`.
- Pure functions for logic; side effects in effects/handlers; always clean up listeners, timers, tickers and animation contexts.
- **Human-readable, manually refactorable code above all**: Keep functions small and single-purpose with shallow nesting, early returns, and clear names—never write clever one-liners or deeply nested ternaries.
- **Comment complex lines & non-obvious logic**: Add a concise inline comment explaining *why* (and how, if subtle) on every complex or non-obvious line (regexes, state transitions, edge-case guards, ordering constraints, workarounds). Never comment trivial self-evident lines, and never leave commented-out dead code.
- Formatter + linter configured (Biome or ESLint + Prettier) and run before every commit.
- Document non-obvious decisions in `docs/decisions.md` (3 lines each).
- **Simplicity first**: never write 100 lines when 5 clear lines or a standard-library primitive (`Set`, `Map`, `Intl`, `URLSearchParams`, `structuredClone`) does it better. No premature abstractions.
- **Pick the right data structure**: match each section to the simplest structure with the right complexity (e.g. `Map`/`Set` for $O(1)$ lookup instead of nested `.find()` loops, cursor pagination instead of `OFFSET`).

## Anti-AI-Slop UI Baseline (Every UI Project)
- **Quiet chrome, one focal moment**: Keep navigation, cards, borders, and surfaces in tinted neutrals from `DESIGN.md` with **one** restrained accent. Put visual richness into one deliberate focal element—never spread glows or gradients across everything.
- **No AI-slop tells**: Never use unrequested purple/cyan gradients, glowing cards/buttons, gradient headline text, emoji labels, `"New ✨"` pills, pulsing status dots, glossy blobs, shouty generic copy, or fake vanity metrics (`"10,000+ teams"`, `"99.99% AI-powered"`).
- **Right layout for the data**: Don't force a wall-of-cards bento grid when a clean table, list, or single-column layout communicates faster.
- **Deliberate hierarchy & spacing**: Use a consistent spacing scale, `<= 2` font families, crisp alignment, and plausible domain data (no `"Lorem ipsum"`).

## Anti-AI-Flop & Over-Engineering Guardrails (All Skills)
- **Don't solve easy tasks the hard way**: Never build factories, `Base*` wrappers, or multi-layer abstractions for a 10-line function or simple CRUD. Use stdlib primitives (`Set`, `Map`, `Intl`, `URLSearchParams`, `structuredClone`, `crypto.randomUUID()`) instead of adding dependencies for trivial helpers.
- **No speculative "future-proofing"**: Never add unrequested config flags, plugin registries, or dead extension points for hypothetical future requirements.
- **Surgical diffs only**: Never refactor, reformat, or rename unrelated files while fixing a bug or building a section.
- **No fake-green shortcuts**: Never silence errors with `as any`, `@ts-ignore`, `# type: ignore`, `!` force-unwraps, empty `catch {}` / `except: pass`, or `.skip` / relaxed test assertions.
- **No stubbed or hallucinated deliverables**: Never leave `// TODO: implement` stubs in shipped paths, and never guess package versions, CLI flags, or API signatures—verify in `package.json`, `pyproject.toml`, or docs first.
