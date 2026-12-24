export type RuntimeTheme =
  | "tokyo-night"
  | "nord"
  | "dracula"
  | "catppuccin"
  | "emerald-terminal"
  | "cyberpunk";

export interface ThemeColors {
  id: RuntimeTheme;
  name: string;
  description: string;
  accent: string;
  accentSecondary: string;
  background: string;
  cardBg: string;
  cardBorder: string;
  headerBg: string;
  text: string;
  textMuted: string;
  switcherBg: string;
  badgeBg: string;
  badgeBorder: string;
  glow: string;
  surfaceSubtle: string;
  borderSubtle: string;
}

export const RUNTIME_THEMES: Record<RuntimeTheme, ThemeColors> = {
  "tokyo-night": {
    id: "tokyo-night",
    name: "Tokyo Night",
    description: "Dark charcoal slate with sky blue accent",
    accent: "#38bdf8",
    accentSecondary: "#818cf8",
    background: "#0b0d14",
    cardBg: "#11141e",
    cardBorder: "#1f2536",
    headerBg: "#11141e",
    text: "#f1f5f9",
    textMuted: "#94a3b8",
    switcherBg: "#0e111a",
    badgeBg: "rgba(56, 189, 248, 0.1)",
    badgeBorder: "rgba(56, 189, 248, 0.25)",
    glow: "transparent",
    surfaceSubtle: "#161b28",
    borderSubtle: "#1f2536",
  },
  nord: {
    id: "nord",
    name: "Nord",
    description: "Muted polar slate with frost blue accent",
    accent: "#38bdf8",
    accentSecondary: "#88c0d0",
    background: "#0f141c",
    cardBg: "#151c27",
    cardBorder: "#232e3f",
    headerBg: "#151c27",
    text: "#f8fafc",
    textMuted: "#94a3b8",
    switcherBg: "#121822",
    badgeBg: "rgba(136, 192, 208, 0.1)",
    badgeBorder: "rgba(136, 192, 208, 0.25)",
    glow: "transparent",
    surfaceSubtle: "#1b2432",
    borderSubtle: "#232e3f",
  },
  dracula: {
    id: "dracula",
    name: "Dracula",
    description: "Graphite violet with restrained lilac accent",
    accent: "#c084fc",
    accentSecondary: "#f472b6",
    background: "#0e0d15",
    cardBg: "#151320",
    cardBorder: "#252136",
    headerBg: "#151320",
    text: "#f8fafc",
    textMuted: "#a8b3cf",
    switcherBg: "#12101b",
    badgeBg: "rgba(192, 132, 252, 0.1)",
    badgeBorder: "rgba(192, 132, 252, 0.25)",
    glow: "transparent",
    surfaceSubtle: "#1b1828",
    borderSubtle: "#252136",
  },
  catppuccin: {
    id: "catppuccin",
    name: "Catppuccin Mocha",
    description: "Warm mocha neutral with soft lavender accent",
    accent: "#b4befe",
    accentSecondary: "#f5c2e7",
    background: "#11111b",
    cardBg: "#181825",
    cardBorder: "#262638",
    headerBg: "#181825",
    text: "#f5f5f7",
    textMuted: "#a6adc8",
    switcherBg: "#14141f",
    badgeBg: "rgba(180, 190, 254, 0.1)",
    badgeBorder: "rgba(180, 190, 254, 0.25)",
    glow: "transparent",
    surfaceSubtle: "#1f1f30",
    borderSubtle: "#262638",
  },
  "emerald-terminal": {
    id: "emerald-terminal",
    name: "Emerald Terminal",
    description: "Deep pine charcoal with emerald accent",
    accent: "#10b981",
    accentSecondary: "#34d399",
    background: "#030d08",
    cardBg: "#07160f",
    cardBorder: "#122b1e",
    headerBg: "#07160f",
    text: "#f0fdf4",
    textMuted: "#86b599",
    switcherBg: "#05110b",
    badgeBg: "rgba(16, 185, 129, 0.1)",
    badgeBorder: "rgba(16, 185, 129, 0.25)",
    glow: "transparent",
    surfaceSubtle: "#0b1f15",
    borderSubtle: "#122b1e",
  },
  cyberpunk: {
    id: "cyberpunk",
    name: "Cyberpunk",
    description: "High-contrast dark obsidian with rose accent",
    accent: "#ff2a85",
    accentSecondary: "#00f2fe",
    background: "#090514",
    cardBg: "#110b22",
    cardBorder: "#22183d",
    headerBg: "#110b22",
    text: "#f8fafc",
    textMuted: "#a3adc2",
    switcherBg: "#0d081a",
    badgeBg: "rgba(255, 42, 133, 0.1)",
    badgeBorder: "rgba(255, 42, 133, 0.26)",
    glow: "transparent",
    surfaceSubtle: "#17102c",
    borderSubtle: "#22183d",
  },
};

export function getThemeCssVars(theme: ThemeColors): Record<string, string> {
  return {
    "--slz-bg": theme.background,
    "--slz-card-bg": theme.cardBg,
    "--slz-card-border": theme.cardBorder,
    "--slz-header-bg": theme.headerBg,
    "--slz-switcher-bg": theme.switcherBg,
    "--slz-surface-subtle": theme.surfaceSubtle,
    "--slz-border-subtle": theme.borderSubtle,
    "--slz-text": theme.text,
    "--slz-text-muted": theme.textMuted,
    "--slz-accent": theme.accent,
    "--slz-accent-2": theme.accentSecondary,
    "--slz-badge-bg": theme.badgeBg,
    "--slz-badge-border": theme.badgeBorder,
  };
}
