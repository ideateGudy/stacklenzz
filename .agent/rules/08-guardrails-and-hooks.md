# 08 - Guardrails and Hooks

- **Destructive commands**: Never run `rm -rf`, `git reset --hard`, `git checkout --`, `git clean -fd`, or `find ... -exec` without explicit user confirmation in the current turn.
- **Sensitive files**: Never read, print, or commit `.env`, `.env.*` (except `.env.example`), `.key`, `.pem`, `id_rsa`, or credential files.
- **Debug hygiene**: Remove leftover `console.log`, `debugger`, and temporary print statements before finishing a section.
- **Pre-commit audit**: Run `node .agent/.skills-source/scripts/audit.mjs --target .` before committing or claiming done (or install the git hook via `install.mjs --hooks`).
