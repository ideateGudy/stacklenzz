---
name: shared-security-review
description: Audit code for OWASP Top 10 risks, secret hygiene, input validation, auth/authz, and dependency vulnerabilities. Use when adding auth, endpoints, uploads, or payments. Not for static UI copy.
platform: shared
sections: [security, auth, api]
tags: [security, owasp, validation, secrets]
requires: []
---

# Security Review

Ported from `affaan-m/ECC` (`security-review` & `security-reviewer`). Catch vulnerabilities before they ship.

## When to use
- Adding authentication, authorization, or session handling
- Creating API endpoints, webhooks, or file upload handlers
- Handling payments, PII, or third-party secrets

## When NOT to use
- Pure static marketing copy or token/CSS styling changes

## Steps
1. **Secrets & env check**: Ensure all keys come from `process.env` (never hardcoded), `.env*` is gitignored, and `.env.example` documents required keys without real values.
2. **Input validation at boundaries**: Parse all external input (body, query, params, headers, IPC) with `zod` or strict schema validation using allowlists, not blocklists.
3. **Injection & XSS defense**:
   - Use parameterized queries/ORM bindings; never concatenate SQL.
   - Never pass untrusted HTML to `dangerouslySetInnerHTML` or `innerHTML`.
   - Use `execFile` with arg arrays instead of shell string interpolation.
4. **Auth & access control**: Verify authentication *and* resource ownership (`userId === resource.ownerId`) on every protected route.
5. **Uploads & SSRF**: Restrict upload size, MIME type, and extension; validate/allowlist outbound URLs before server-side `fetch`.
6. **Automated scan**: Run `npm audit --audit-level=high` and `node .agent/.skills-source/scripts/audit.mjs --target .`.

## Code / commands
```bash
npm audit --audit-level=high
node .agent/.skills-source/scripts/audit.mjs --target .
```

## Pitfalls
- Checking authentication (`isLoggedIn`) without checking authorization (`canAccessResource`).
- Returning raw stack traces or database error strings in 500 responses.
- Trusting client-side validation alone without server-side schema parsing.

## Checklist
- [ ] Zero hardcoded secrets; `.env*` ignored in `.gitignore`
- [ ] All external inputs validated with strict schemas
- [ ] Parameterized queries used everywhere; no raw SQL concatenation
- [ ] Auth and ownership checks enforced on every protected endpoint
- [ ] `npm audit --audit-level=high` and `audit.mjs` pass cleanly
