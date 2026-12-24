---
name: combo-skills
description: Section-scoped skill router and command hub for building new apps or upgrading existing projects. Use when the user invokes /combo-skills (analyse, audit, design, build, list, install).
platform: shared
sections: [workflow, audit, design, build]
tags: [router, commands, slash-command, workflow]
requires: []
user-invocable: true
argument-hint: "[grill-me | analyse | audit | design | reverse | build | plan | section | release | verify | review | handoff | learn | doctor | list | install] [full project | <section> | <url>]"
---

# `/combo-skills` Command Hub

Routes `/combo-skills <command> [target]` to the right section-scoped workflow and skills.

## Commands

| Command | Action | Target / Scope |
|---|---|---|
| `grill-me <idea>` | Install & run `shared-grill-me`. Interview missing decisions one-at-a-time (style, colors, multi-site inspiration, layout, AI image/video prompts) -> `DESIGN.md`, `assets/MEDIA_PROMPTS.md`, and `plan.mjs` section plan before execution. | New project or major feature |
| `analyse [full project \| <section>]` | Alias `analyze`. Install & run `shared-project-audit` in **read-only** Mode 1 (stack, module map, complexity/perf hotspots). | Whole repo or named section |
| `audit [full project \| <section>]` | Install & run `shared-project-audit` in Mode 2 (architecture, security, perf, a11y, `DESIGN.md` compliance) and log a section fix plan in `.agent/ACTIVE_SKILLS.md`. | Whole repo or named section |
| `design [full project \| <section>]` | Install & run `shared-redesign-and-refactor` + `shared-design-tokens`. Lock `DESIGN.md` Brief and upgrade UI/UX, tokens, and architecture section-by-section. | `full project` runs the section loop across every section sequentially |
| `reverse <url-or-app> [stack]` | Install & run `shared-reverse-and-rebuild`. Use the right REA tool (`rea`, `craft-anything`, `rea-video`, `reverse-engineer-marketing`) to inspect public/shipped behavior, break it into executable section tasks, and rebuild in the user's preferred stack. | Any pasted link or reference software |
| `build <description>` | Use `shared-superpowers-brainstorming` (short path for clear requests) and `shared-superpowers-writing-plans` for multi-step work; record each section with `plan.mjs` in `.agent/ACTIVE_SKILLS.md` before installing skills (web UI design uses 3–5 designer/animator/library roles and `--ui-design`), build, verify, and commit. | New feature or project |
| `plan <section> --skills <a,b> --reason <why>` | Record a section allocation in `.agent/ACTIVE_SKILLS.md`; skill installation must match this plan. | Before installing a section's skills |
| `section <name> --status building\|verifying\|done [--evidence <summary>] [--check <name>=passed]... [--path <relative-path>]...` | Advance an installed section through implementation and verification; `done` records named check results and scoped source and skill-lock fingerprints that doctor can recheck. Use `--path .` for a project-wide check. | Section progress tracking |
| `release [<section>]` | Install `shared-release-readiness`, configure `.agent/RELEASE_CHECKS.json` from real scripts and CI, preview with `release.mjs --dry-run`, then run declared gates and report evidence. A required live gate skipped in the selected environment blocks release; other environments remain visibly unselected. Required manual checks need `--evidence <id>=<reference>`. | Production release preparation |
| `verify [<section>]` | Install & run `shared-verification-loop` (build, typecheck, lint, tests, `audit.mjs`, diff review). | Current section or repo |
| `review [<section>]` | Install & run `shared-subagent-review` (fresh-context code, security, architect, DB, silent-failure, and PR-test lenses). | Changed files / section |
| `handoff` | Install & run `shared-session-handoff` to save/resume `.agent/HANDOFF.md` across sessions or harnesses. | Session continuity |
| `learn "<err>" "<fix>"` | Run `node .agent/.skills-source/scripts/learn.mjs --error "<err>" --fix "<fix>" [--skill <name>] --target .` to record & promote error fixes into `LESSONS.md` and skill `Pitfalls`. | Past errors |
| `doctor [--json]` | Run `node .agent/.skills-source/scripts/doctor.mjs --target .` (add `--json` for machine-readable readiness checks) and `audit.mjs --target .`. | Workspace health & secrets |
| `list` | Run `node .agent/.skills-source/scripts/install.mjs --list --platform <p>` and show available skills. | Current platform |
| `install <a,b> --section <name>` | Install the requested skills into `.agent/skills/` for `<name>` (respecting platform firewall). | Named section |

## Routing
- **No argument**: present the Commands table above and ask which command to run. Never auto-edit files.
- **With argument**:
  1. If `.agent/.skills-source` exists, run `git -C .agent/.skills-source pull` first so the latest skills and rules are used.
  2. Use Superpowers brainstorming for the objective and writing-plans for multi-step work, honoring user scope and avoiding unrequested approval gates.
  3. Ensure `.agent/rules/` and `DESIGN.md` exist (if not, run `--baseline` first).
  4. Install only the skill(s) needed for the command/section using `node .agent/.skills-source/scripts/install.mjs`.
  5. Read only the installed `SKILL.md` for the active section and execute it.
  6. Verify with `.agent/rules/02-quality-gates.md` before marking done.

## Checklist
- [ ] Correct subcommand routed (`grill-me` / `analyse` / `audit` / `design` / `build` / `section` / `release` / `list` / `install`)
- [ ] Only the skills needed for the active section are installed and read
- [ ] Platform firewall respected
- [ ] `.agent/ACTIVE_SKILLS.md` updated
