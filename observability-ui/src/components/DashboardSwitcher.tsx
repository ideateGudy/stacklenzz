import React, { useState, useRef, useEffect } from "react";
import {
  LayoutDashboard,
  Globe,
  Gauge,
  AlertTriangle,
  Cpu,
  SquareDashedBottom,
  ChevronDown,
  Palette,
  Check,
  Database,
} from "lucide-react";
import { useObservability } from "../context.js";
import { RUNTIME_THEMES, RuntimeTheme } from "../themes.js";

export type DashboardTemplateType =
  | "full"
  | "api"
  | "performance"
  | "errors"
  | "runtime"
  | "minimal"
  | "crash-logs";

export interface DashboardSwitcherProps {
  currentDashboard: DashboardTemplateType;
  onChangeDashboard: (type: DashboardTemplateType) => void;
  endpoint?: string;
}

export const DASHBOARD_TEMPLATES: {
  id: DashboardTemplateType;
  label: string;
  shortDesc: string;
  icon: React.ReactNode;
}[] = [
  {
    id: "full",
    label: "Full Suite",
    shortDesc: "Complete metrics, traffic, latencies, runtime & errors",
    icon: <LayoutDashboard size={14} aria-hidden="true" />,
  },
  {
    id: "api",
    label: "API Overview",
    shortDesc: "Traffic volume, HTTP status distribution & endpoints",
    icon: <Globe size={14} aria-hidden="true" />,
  },
  {
    id: "performance",
    label: "Performance",
    shortDesc: "P50/P95/P99 latency gauge & route response times",
    icon: <Gauge size={14} aria-hidden="true" />,
  },
  {
    id: "errors",
    label: "Errors & Failures",
    shortDesc: "Aggregated exceptions, breadcrumbs & fingerprints",
    icon: <AlertTriangle size={14} aria-hidden="true" />,
  },
  {
    id: "crash-logs",
    label: "Database Crash Logs",
    shortDesc: "Persisted 5xx server crashes stored in database",
    icon: <Database size={14} aria-hidden="true" />,
  },
  {
    id: "runtime",
    label: "Node Runtime",
    shortDesc: "CPU load, RSS/Heap memory & event loop lag",
    icon: <Cpu size={14} aria-hidden="true" />,
  },
  {
    id: "minimal",
    label: "Minimal Widget",
    shortDesc: "Compact summary card for existing admin sidebars",
    icon: <SquareDashedBottom size={14} aria-hidden="true" />,
  },
];

export function DashboardSwitcher({
  currentDashboard,
  onChangeDashboard,
  endpoint,
}: DashboardSwitcherProps) {
  const { theme, setTheme } = useObservability();
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
  const [menuPlacement, setMenuPlacement] = useState<"left" | "right">("right");
  const themeMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setIsThemeMenuOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsThemeMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (isThemeMenuOpen && themeMenuRef.current) {
      const rect = themeMenuRef.current.getBoundingClientRect();
      setMenuPlacement(rect.left < 260 ? "left" : "right");
    }
  }, [isThemeMenuOpen]);

  const activeTheme = RUNTIME_THEMES[theme] || RUNTIME_THEMES["tokyo-night"];

  return (
    <nav
      aria-label="Dashboard views"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "0.75rem",
        padding: "0.625rem 0.875rem",
        marginBottom: "1.25rem",
        background: activeTheme.switcherBg,
        border: `1px solid ${activeTheme.cardBorder}`,
        borderRadius: "var(--slz-radius-lg, 0.75rem)",
        width: "100%",
        maxWidth: "100%",
        position: "relative",
        zIndex: 50,
      }}
    >
      <div
        role="tablist"
        aria-label="Dashboard templates"
        style={{ display: "flex", alignItems: "center", gap: "0.25rem", flexWrap: "wrap", minWidth: 0, maxWidth: "100%" }}
      >
        {DASHBOARD_TEMPLATES.map((tmpl) => {
          const isActive = tmpl.id === currentDashboard;
          return (
            <button
              key={tmpl.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={tmpl.shortDesc ? `${tmpl.label}: ${tmpl.shortDesc}` : tmpl.label}
              onClick={() => onChangeDashboard(tmpl.id)}
              className="slz-interactive slz-btn-ghost"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                padding: "0.35rem 0.7rem",
                fontSize: "0.8125rem",
                fontWeight: isActive ? 600 : 500,
                color: isActive ? activeTheme.text : activeTheme.textMuted,
                background: isActive ? activeTheme.badgeBg : "transparent",
                border: `1px solid ${isActive ? activeTheme.badgeBorder : "transparent"}`,
                borderRadius: "var(--slz-radius-md, 0.5rem)",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ display: "inline-flex", color: isActive ? activeTheme.accent : "inherit" }}>
                {tmpl.icon}
              </span>
              <span>{tmpl.label}</span>
            </button>
          );
        })}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", minWidth: 0, maxWidth: "100%" }}>
        <div style={{ position: "relative", flexShrink: 0 }} ref={themeMenuRef}>
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={isThemeMenuOpen}
            aria-label="Switch dashboard theme"
            onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
            className="slz-interactive slz-btn-ghost"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              background: activeTheme.surfaceSubtle,
              border: `1px solid ${isThemeMenuOpen ? activeTheme.accent : activeTheme.borderSubtle}`,
              borderRadius: "var(--slz-radius-md, 0.5rem)",
              padding: "0.35rem 0.65rem",
              color: activeTheme.text,
              fontSize: "0.8125rem",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            <Palette size={13} color={activeTheme.accent} aria-hidden="true" />
            <span>{activeTheme.name}</span>
            <ChevronDown
              size={13}
              aria-hidden="true"
              style={{
                color: activeTheme.textMuted,
                transform: isThemeMenuOpen ? "rotate(180deg)" : "none",
                transition: "transform var(--slz-transition-fast)",
              }}
            />
          </button>

          {isThemeMenuOpen && (
            <div
              role="menu"
              aria-label="Runtime themes"
              className="slz-scroll"
              style={{
                position: "absolute",
                top: "calc(100% + 6px)",
                left: menuPlacement === "left" ? 0 : "auto",
                right: menuPlacement === "right" ? 0 : "auto",
                zIndex: 9999,
                width: "248px",
                maxWidth: "calc(100vw - 2rem)",
                maxHeight: "min(400px, calc(100vh - 120px))",
                overflowY: "auto",
                backgroundColor: activeTheme.cardBg,
                border: `1px solid ${activeTheme.cardBorder}`,
                borderRadius: "var(--slz-radius-lg, 0.75rem)",
                padding: "0.375rem",
                boxShadow: "0 12px 24px -8px rgba(0, 0, 0, 0.5)",
              }}
            >
              <div
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  color: activeTheme.textMuted,
                  padding: "0.3rem 0.5rem 0.35rem",
                  borderBottom: `1px solid ${activeTheme.borderSubtle}`,
                  marginBottom: "0.25rem",
                }}
              >
                Theme
              </div>
              {(Object.keys(RUNTIME_THEMES) as RuntimeTheme[]).map((themeKey) => {
                const t = RUNTIME_THEMES[themeKey];
                const isSelected = theme === themeKey;
                return (
                  <button
                    key={themeKey}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    onClick={() => {
                      setTheme(themeKey);
                      setIsThemeMenuOpen(false);
                    }}
                    className="slz-interactive slz-menu-item"
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0.45rem 0.55rem",
                      borderRadius: "var(--slz-radius-sm, 0.375rem)",
                      border: "none",
                      background: isSelected ? activeTheme.badgeBg : "transparent",
                      color: isSelected ? activeTheme.text : activeTheme.textMuted,
                      cursor: "pointer",
                      fontSize: "0.8125rem",
                      textAlign: "left",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", minWidth: 0 }}>
                      <span
                        aria-hidden="true"
                        style={{
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          backgroundColor: t.accent,
                          flexShrink: 0,
                        }}
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: isSelected ? 600 : 500, color: activeTheme.text }}>{t.name}</div>
                        <div style={{ fontSize: "0.75rem", color: activeTheme.textMuted }}>{t.description}</div>
                      </div>
                    </div>
                    {isSelected && <Check size={14} color={activeTheme.accent} aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {endpoint && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              fontSize: "0.75rem",
              color: activeTheme.textMuted,
              background: activeTheme.surfaceSubtle,
              padding: "0.3rem 0.6rem",
              borderRadius: "var(--slz-radius-md, 0.5rem)",
              border: `1px solid ${activeTheme.borderSubtle}`,
              maxWidth: "100%",
              minWidth: 0,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                backgroundColor: "#10b981",
                flexShrink: 0,
              }}
            />
            <code
              style={{
                color: activeTheme.text,
                fontFamily: "var(--slz-font-mono)",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                maxWidth: "220px",
                display: "inline-block",
              }}
            >
              {endpoint}
            </code>
          </div>
        )}
      </div>
    </nav>
  );
}
