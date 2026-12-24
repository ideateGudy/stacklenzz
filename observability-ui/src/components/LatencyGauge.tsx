import React from "react";
import { useObservability } from "../context.js";

export interface LatencyGaugeProps {
  p50: number;
  p95: number;
  p99: number;
  avg: number;
}

export function LatencyGauge({ p50, p95, p99, avg }: LatencyGaugeProps) {
  const { themeColors } = useObservability();

  const getLatencyColor = (ms: number) => {
    if (ms < 100) return "#10b981";
    if (ms < 300) return "#f59e0b";
    return "#ef4444";
  };

  const percentiles = [
    { label: "P50 median", value: p50 },
    { label: "P95 threshold", value: p95 },
    { label: "P99 tail", value: p99 },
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
          Response latency percentiles
        </h3>
        <span className="slz-tabular" style={{ fontSize: "0.8125rem", color: themeColors?.textMuted || "#94a3b8" }}>
          Avg{" "}
          <strong style={{ color: getLatencyColor(avg), fontWeight: 600 }}>
            {avg} ms
          </strong>
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 96px), 1fr))", gap: "0.75rem" }}>
        {percentiles.map((item) => (
          <div
            key={item.label}
            style={{
              padding: "0.875rem",
              borderRadius: "var(--slz-radius-md, 0.5rem)",
              background: themeColors?.surfaceSubtle || "#161b28",
              border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "0.75rem", color: themeColors?.textMuted || "#94a3b8", fontWeight: 500, marginBottom: "0.25rem" }}>
              {item.label}
            </div>
            <div
              className="slz-tabular"
              style={{ fontSize: "1.25rem", fontWeight: 600, color: getLatencyColor(item.value) }}
            >
              {item.value}{" "}
              <span style={{ fontSize: "0.8125rem", fontWeight: 500, color: themeColors?.textMuted || "#94a3b8" }}>ms</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
