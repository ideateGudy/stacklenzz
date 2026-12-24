# ACTIVE_SKILLS

Platform: web
Catalog revision: f46fecb480118a682fded53053f75ce4600ac16f; local changes: no; update: attempted

## Plan (section -> skills -> reason)
| Planning | shared-superpowers-brainstorming, shared-superpowers-writing-plans | Required to plan before implementation |

## Installed
| Skill | Section | Installed |
|---|---|---|
| shared-superpowers-brainstorming | planning | baseline |
| shared-superpowers-writing-plans | planning | baseline |

| shared-design-tokens | dashboard-ui | 2026-12-24 |
| web-unslop | dashboard-ui | 2026-12-24 |
| web-motion-ui-craft | dashboard-ui | 2026-12-24 |
| web-ui-library-research | dashboard-ui | 2026-12-24 |
| shared-dashboard-and-charts | dashboard-ui | 2026-12-24 |
| shared-project-audit | audit | 2026-12-24 |
| shared-security-review | security-hardening | 2026-12-24 |
## Section plans
<!-- COMBO_SECTION_PLANS_START -->
| Section | Platform | Skills | Reason | Status | Verification | Checks | Paths | Planned revision | Revision | Source SHA-256 | Skill-lock SHA-256 | Verified at |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| audit | web | shared-project-audit | Read-only architecture, security, error-handling, and quality audit of observability-server, observability-cli, and observability-mcp | installed |  | %5B%5D | ["observability-cli/src","observability-mcp/src","observability-server/src"] | 0ea43a7111eca531f2e1f0609045ed0e41c07dbd |  |  |  |  |
| dashboard-ui | web | web-unslop, web-motion-ui-craft, web-ui-library-research, shared-dashboard-and-charts | Remove AI slop, centralize design tokens, and upgrade observability dashboard UI/UX and accessibility | installed |  | %5B%5D | ["observability-ui/src"] | 0ea43a7111eca531f2e1f0609045ed0e41c07dbd |  |  |  |  |
| security-hardening | web | shared-security-review | Harden CLI command exec, MCP URL validation/timeouts/limits, and Express/NestJS CORS and optional auth checks | installed |  | %5B%5D | ["observability-cli/src/commands/dashboard.ts","observability-mcp/src/index.ts","observability-server/src/express/metrics-route.ts","observability-server/src/nestjs/observability.controller.ts"] | 0ea43a7111eca531f2e1f0609045ed0e41c07dbd |  |  |  |  |
<!-- COMBO_SECTION_PLANS_END -->
