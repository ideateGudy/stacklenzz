import React from "react";
import { CheckCircle2, AlertTriangle, XCircle, Info } from "lucide-react";
import { useObservability } from "../context.js";

export interface HttpStatusChartProps {
  breakdown: {
    status2xx: number;
    status3xx: number;
    status4xx: number;
    status5xx: number;
  };
}

export function HttpStatusChart({ breakdown }: HttpStatusChartProps) {
  const { themeColors } = useObservability();
  const total =
    breakdown.status2xx +
    breakdown.status3xx +
    breakdown.status4xx +
    breakdown.status5xx;

  const pct = (val: number) =>
    total > 0 ? ((val / total) * 100).toFixed(1) : "0.0";

  const pct2xx = parseFloat(pct(breakdown.status2xx));
  const pct3xx = parseFloat(pct(breakdown.status3xx));
  const pct4xx = parseFloat(pct(breakdown.status4xx));
  const pct5xx = parseFloat(pct(breakdown.status5xx));

  const segments = [
    { label: "2xx Success", count: breakdown.status2xx, pct: pct2xx, color: "#10b981", icon: CheckCircle2 },
    { label: "3xx Redirect", count: breakdown.status3xx, pct: pct3xx, color: "#3b82f6", icon: Info },
    { label: "4xx Client error", count: breakdown.status4xx, pct: pct4xx, color: "#f59e0b", icon: AlertTriangle },
    { label: "5xx Server error", count: breakdown.status5xx, pct: pct5xx, color: "#ef4444", icon: XCircle },
  ];

  return (
    <div
      className="slz-card"
      style={{
        background: themeColors?.cardBg || "#11141e",
        border: `1px solid ${themeColors?.cardBorder || "#1f2536"}`,
        borderRadius: "var(--slz-radius-lg, 0.75rem)",
        padding: "1.25rem",
        width: "100%",
        maxWidth: "100%",
        minWidth: 0,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", gap: "0.5rem" }}>
        <h3 style={{ fontSize: "0.9375rem", fontWeight: 600, color: themeColors?.text || "#f1f5f9", margin: 0 }}>
          HTTP status distribution
        </h3>
        <span className="slz-tabular" style={{ fontSize: "0.8125rem", color: themeColors?.textMuted || "#94a3b8" }}>
          {total.toLocaleString()} total
        </span>
      </div>

      <div
        role="img"
        aria-label={`HTTP status breakdown: ${pct2xx}% 2xx, ${pct3xx}% 3xx, ${pct4xx}% 4xx, ${pct5xx}% 5xx`}
        style={{
          width: "100%",
          height: "0.5rem",
          borderRadius: "9999px",
          background: themeColors?.surfaceSubtle || "#161b28",
          overflow: "hidden",
          display: "flex",
          marginBottom: "1.125rem",
        }}
      >
        {segments.map((seg) => (
          <div
            key={seg.label}
            className="slz-bar"
            style={{
              width: `${seg.pct}%`,
              background: seg.color,
              transition: "width 250ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 160px), 1fr))", gap: "0.75rem" }}>
        {segments.map((seg) => {
          const Icon = seg.icon;
          return (
            <div key={seg.label} style={{ display: "flex", alignItems: "center", gap: "0.5rem", minWidth: 0 }}>
              <Icon size={15} color={seg.color} aria-hidden="true" style={{ flexShrink: 0 }} />
              <div className="slz-tabular" style={{ fontSize: "0.8125rem", minWidth: 0 }}>
                <span style={{ color: themeColors?.textMuted || "#94a3b8" }}>{seg.label}: </span>
                <strong style={{ color: themeColors?.text || "#f1f5f9", fontWeight: 600 }}>
                  {seg.count.toLocaleString()}
                </strong>{" "}
                <span style={{ color: themeColors?.textMuted || "#94a3b8" }}>({seg.pct}%)</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
