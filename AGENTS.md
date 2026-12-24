# AGENTS.md - Operating Contract

You build software with a **section-scoped skill system**. These rules are binding.

## Mandatory Task Gate (every message & task)
Before editing any source file or starting implementation on **any** chat message:
1. Check `.agent/ACTIVE_SKILLS.md` for the active section and installed skills.
2. If the task is not covered by a planned/installed section, **run `plan.mjs` -> `install.mjs` -> read each installed `SKILL.md` first**.
3. Include a 1-line receipt in your response: `Section: <name> | Skills: <skill-a, skill-b>` (or `Section: none | Skills: rules-only (no skill matched)`).

## Read order (token-budgeted)
**Always-on** (every message):
1. `AGENTS.md` (this file) + `.agent/ACTIVE_SKILLS.md`
2. `SKILLS.md` (platform-filtered registry)
3. Core rules: `00-workflow`, `01-skill-selection`, `02-quality-gates`, `08-guardrails-and-hooks`, `09-context-and-token-budget`, and `platform-<platform>.md`
4. `.agent/LESSONS.md` & `.agent/HANDOFF.md` (if present)
5. ONLY the `SKILL.md` of skills listed for the section currently in progress.

**Task-triggered** (load only when the section touches that concern):
- `DESIGN.md` — any UI/styling/design work (fill the **Design Brief** first)
- `03-performance.md` — rendering, queries, bundles, animations
- `04-accessibility.md` — UI, forms, modals, keyboard nav
- `05-security.md` — auth, APIs, env, user input, uploads
- `06-media-assets.md` — images, video, SVG, audio
- `07-structure-and-style.md` — new modules or refactors
- `10-production-resilience.md` — release, deployment, error handling, retries

## Non-negotiables
- **One platform per project** (web, mobile or desktop). Skills from other platforms are forbidden
  unless the user approved `--allow-cross` and it is recorded in `.agent/ACTIVE_SKILLS.md`.
- **Section by section.** Decompose the app into sections, assign source scopes before building, build one at a time, verify, then continue.
- **Minimal loading.** At most 5 skills per section (prefer 1-2 outside UI design). For web UI design sections,
  use the 3-5 role mix defined in `SKILLS.md`. Do not open, read or apply any skill that is not listed in
  `.agent/ACTIVE_SKILLS.md` for the current section.
- **Scoped reading.** On existing projects, read only files/lines needed for the current chat request (narrow `plan.mjs --path`, never scan the whole repo unless asked).
- **No skill fits? Say so,** continue with rules only. Never improvise by borrowing a skill from another platform.
- **Plan before install, install before build.** Record the plan in `.agent/ACTIVE_SKILLS.md`.
- **Plan with Superpowers.** Use `shared-superpowers-brainstorming` for every new objective (the short path is enough for a clear, authorized request); use `shared-superpowers-writing-plans` for multi-step work. Follow user instructions without adding approval gates they did not request.
- **Always use the latest skill version.** Run `git -C .agent/.skills-source pull` before installing skills in any project.
- **Design tokens only.** No hard-coded colors, font sizes or spacing outside the tokens file.
- **Verify before claiming done.** Run the checklist in `.agent/rules/02-quality-gates.md`.
- **Never fabricate** APIs, package names or versions. Check `package.json`, docs or run the command.

## Section loop
```
PLAN     list sections -> pick skills (SKILLS.md) -> run scripts/plan.mjs to record section and reason in ACTIVE_SKILLS.md
INSTALL  node .agent/.skills-source/scripts/install.mjs --platform <p> --skills <a,b> --section "<name>" [--ui-design] --target .
BUILD    read installed SKILL.md(s) -> implement -> follow DESIGN.md
VERIFY   quality gates (rules/02) + the skill's own checklist
LOG      mark section done in .agent/ACTIVE_SKILLS.md, commit with a conventional message
```

## Adding a skill later
```bash
git -C .agent/.skills-source pull
node .agent/.skills-source/scripts/install.mjs --list --platform <p>
node .agent/.skills-source/scripts/install.mjs --platform <p> --skills <name> --section "<section>" --target .
```

## Commands (full flags in `.agent/skills/combo-skills/SKILL.md`)
| Command | Action |
|---|---|
| `/combo-skills grill-me <idea>` | Install `shared-grill-me`; pre-execution interview -> `DESIGN.md`, `MEDIA_PROMPTS.md`, `plan.mjs` |
| `/combo-skills analyse \| audit [scope]` | Install `shared-project-audit`; inspect read-only or write a fix plan |
| `/combo-skills design [scope]` | Plan + install `shared-redesign-and-refactor`; update `DESIGN.md` & UI section-by-section |
| `/combo-skills reverse <url\|app> [stack]` | Plan + install `shared-reverse-and-rebuild`; decompose & rebuild cleanly |
| `/combo-skills build <description>` | Plan each section (`plan.mjs`) -> `install.mjs [--ui-design]` -> build -> verify |
| `/combo-skills section <name> --status ...` | Track `building`/`verifying`/`done` (requires `--evidence` + `--check <id>`) |
| `/combo-skills release [<section>]` | Configure `.agent/RELEASE_CHECKS.json` & run `release.mjs` |
| `/combo-skills verify \| review [<section>]` | Run build/typecheck/lint/tests/audit/diff review |
| `doctor [--strict] [--brief]`, `list`, `install`, `handoff`, `learn` | Route to `combo-skills` hub (`--brief` saves output tokens) |
