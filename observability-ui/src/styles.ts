const STYLE_ID = "stacklenzz-ui-styles";

const STACKLENZZ_CSS = `
:root {
  --slz-radius-sm: 0.375rem;
  --slz-radius-md: 0.5rem;
  --slz-radius-lg: 0.75rem;
  --slz-space-1: 0.25rem;
  --slz-space-2: 0.5rem;
  --slz-space-3: 0.75rem;
  --slz-space-4: 1rem;
  --slz-space-5: 1.25rem;
  --slz-space-6: 1.5rem;
  --slz-transition-fast: 150ms cubic-bezier(0.22, 1, 0.36, 1);
  --slz-transition-normal: 220ms cubic-bezier(0.22, 1, 0.36, 1);
  --slz-font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --slz-font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
}

@keyframes slz-spin {
  to {
    transform: rotate(360deg);
  }
}

.slz-spin {
  animation: slz-spin 0.9s linear infinite;
}

.slz-tabular {
  font-variant-numeric: tabular-nums;
}

.slz-root {
  font-family: var(--slz-font-sans);
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.slz-root *,
.slz-root *::before,
.slz-root *::after {
  box-sizing: border-box;
}

.slz-card {
  background: var(--slz-card-bg);
  border: 1px solid var(--slz-card-border);
  border-radius: var(--slz-radius-lg);
  transition: border-color var(--slz-transition-fast), background-color var(--slz-transition-fast);
}

.slz-interactive {
  transition: border-color var(--slz-transition-fast), background-color var(--slz-transition-fast), color var(--slz-transition-fast), opacity var(--slz-transition-fast);
}

.slz-interactive:focus-visible,
.slz-input:focus-visible,
.slz-select:focus-visible {
  outline: 2px solid var(--slz-accent, #38bdf8);
  outline-offset: 2px;
}

.slz-input:focus,
.slz-select:focus {
  border-color: var(--slz-accent, #38bdf8);
}

.slz-row {
  transition: background-color var(--slz-transition-fast);
}

.slz-scroll::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

.slz-scroll::-webkit-scrollbar-track {
  background: transparent;
}

.slz-scroll::-webkit-scrollbar-thumb {
  background: var(--slz-border-subtle, rgba(255, 255, 255, 0.14));
  border-radius: 9999px;
}

@supports (-moz-appearance: none) {
  .slz-scroll {
    scrollbar-width: thin;
    scrollbar-color: var(--slz-border-subtle, rgba(255, 255, 255, 0.14)) transparent;
  }
}

@media (hover: hover) {
  .slz-btn-ghost:hover:not(:disabled) {
    background-color: var(--slz-surface-subtle) !important;
    border-color: var(--slz-card-border) !important;
  }

  .slz-row:hover {
    background-color: var(--slz-surface-subtle);
  }

  .slz-menu-item:hover {
    background-color: var(--slz-surface-subtle) !important;
  }
}

@media (prefers-reduced-motion: reduce) {
  .slz-spin {
    animation: none;
  }

  .slz-card,
  .slz-interactive,
  .slz-row,
  .slz-bar {
    transition: none !important;
  }
}
`;

export function ensureStacklenzzStyles(): void {
  if (typeof document === "undefined") return;
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = STACKLENZZ_CSS;
  document.head.appendChild(style);
}
