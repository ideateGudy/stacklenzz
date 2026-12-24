# 09 - Context and Token Budget

- **Minimal skill loading**: Load at most 5 skills per section. Web UI design sections use the required 3-5
  designer/animator/UI-library role mix in `SKILLS.md`; other sections should use 1-2 where possible.
  Remove unused skills with `install.mjs --remove`.
- **Subagent isolation**: When the host harness supports subagents, delegate broad read-only codebase exploration and independent post-build reviews (`shared-subagent-review`) to fresh-context subagents rather than polluting the main implementation context.
- **Output discipline**: Prefer targeted file ranges and filtered search output over dumping entire files or unfiltered logs into context.
- **Scoped exploration (existing projects)**: Never read an entire codebase to handle a scoped chat request. Start from files/symbols named in the prompt, use targeted search or a single-folder listing, read only the needed line ranges (plus 1–2 sibling files for local conventions), and bind `plan.mjs --path` to the narrow target scope (not `--path .`). Broaden only when explicitly asked (e.g. `full project`) or when a direct dependency requires it.
- **Strategic handoff**: Before context grows stale or before compacting/switching sessions, write a structured checkpoint to `.agent/HANDOFF.md` (`shared-session-handoff`).
