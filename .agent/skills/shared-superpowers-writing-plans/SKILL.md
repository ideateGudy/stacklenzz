---
name: shared-superpowers-writing-plans
description: Turn a clear multi-step specification into a file-by-file implementation plan with small tasks and observable checks before implementation.
platform: shared
sections: [planning, implementation, workflow]
tags: [planning, implementation, superpowers]
requires: [shared-superpowers-brainstorming]
---

# Superpowers Writing Plans

Adapted from [obra/superpowers writing-plans](https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md) (MIT).

## Workflow
1. Start from the objective and constraints established through brainstorming. Check repository conventions and map the files the work will touch.
2. For multiple independent deliverables, split work into plans that can be reviewed and verified on their own.
3. Save the plan to `docs/superpowers/plans/<feature>.md` without a date prefix, unless the user or project specifies another location.
4. Write tasks in execution order. For each task, name target files, the concrete change, relevant skill(s), and a checkable acceptance condition. Include tests when appropriate to the requested work and project rules.
5. Respect project platform boundaries, section-scoped skill limits, and any role requirements such as the web UI designer/animator/library mix. Use precise commands only when confirmed by project configuration or documentation.
6. Keep the plan short enough to execute, track completion with checkboxes, and update it as work is completed.

## Checklist
- [ ] Plan follows the agreed objective and project conventions
- [ ] Files and responsibilities are identified
- [ ] Tasks are ordered, scoped, and independently checkable
- [ ] Skills respect platform and section limits
- [ ] Plan location and completion state are accurate
