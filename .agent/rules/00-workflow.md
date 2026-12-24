# 00 - Workflow

1. **Understand and plan**: Use `shared-superpowers-brainstorming` for every new objective (use its short path when the request is clear); use `shared-superpowers-writing-plans` for multi-step work. On follow-up messages, check `.agent/LESSONS.md` and `.agent/HANDOFF.md` (if present) first. Do not add approval gates that the user did not request.
2. **Scaffold once** (use the scaffold skill if the project is empty), commit.
3. **Per section**: plan -> install skills (auto-prunes old section skills) -> build + write tests -> verify -> log -> commit.
   - Write comprehensive tests alongside every feature section (unit tests for pure logic/validation, component/integration tests for UI states & API routes, and E2E tests for critical flows).
4. **Learn from errors**: Whenever a non-obvious bug is resolved, record it via `node .agent/.skills-source/scripts/learn.mjs --error "..." --fix "..." --skill <name> --target .`.
5. **Sequential atomic commits**: Never commit everything at once (`git add -A` across unrelated changes). Split into small, sequential conventional commits (`feat(hero): ...`, `fix(nav): ...`, `test(auth): ...`)—one logical concern per commit.
6. **Run it**: start the dev server/app and look at the result. Typecheck, lint, test suite, and build must pass.
7. **Report**: after each section give 3 lines max: what was built, what skills were used, what remains.
8. **Don't rewrite working sections** unless the user asks or a bug demands it.
9. Keep `.agent/ACTIVE_SKILLS.md` accurate: planned, in progress, done.
