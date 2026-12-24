import React from "react";
import { Cpu, HardDrive, Zap, Box } from "lucide-react";
import { useObservability } from "../context.js";

export interface RuntimeMetricsProps {
  cpuPercent: number;
  memoryRssMb: number;
  heapUsedMb: number;
  heapTotalMb: number;
  eventLoopLagMs: number;
  nodeVersion: string;
}

export function RuntimeMetrics({
  cpuPercent,
  memoryRssMb,
  heapUsedMb,
  heapTotalMb,
  eventLoopLagMs,
  nodeVersion,
}: RuntimeMetricsProps) {
  const { themeColors } = useObservability();
  const heapPercent = heapTotalMb > 0 ? Math.min(100, Math.round((heapUsedMb / heapTotalMb) * 100)) : 0;
  const lagStatus =
    eventLoopLagMs >= 100
      ? { label: "High lag", color: "#f87171" }
      : eventLoopLagMs >= 30
      ? { label: "Elevated lag", color: "#fbbf24" }
      : { label: "Healthy pace", color: "#34d399" };

  return (
    <div
      className="slz-card"
      style={{
        background: themeColors?.cardBg || "#11141e",
        border: `1px solid ${themeColors?.cardBorder || "#1f2536"}`,
        borderRadius: "var(--slz-radius-lg, 0.75rem)",
        padding: "1.25rem",
        marginBottom: "1.25rem",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", gap: "0.5rem" }}>
        <h3 style={{ fontSize: "0.9375rem", fontWeight: 600, color: themeColors?.text || "#f1f5f9", margin: 0 }}>
          Node.js runtime
        </h3>
        <span className="slz-tabular" style={{ fontSize: "0.8125rem", color: themeColors?.textMuted || "#94a3b8" }}>
          Node {nodeVersion}
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0.875rem" }}>
        <div
          style={{
            padding: "0.875rem 1rem",
            borderRadius: "var(--slz-radius-md, 0.5rem)",
            background: themeColors?.surfaceSubtle || "#161b28",
            border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", color: themeColors?.textMuted || "#94a3b8", marginBottom: "0.45rem" }}>
            <Cpu size={14} aria-hidden="true" />
            <span style={{ fontSize: "0.8125rem", fontWeight: 500 }}>Process CPU</span>
          </div>
          <div className="slz-tabular" style={{ fontSize: "1.375rem", fontWeight: 600, color: themeColors?.text || "#f1f5f9" }}>
            {cpuPercent}%
          </div>
          <div
            role="progressbar"
            aria-valuenow={Math.min(100, cpuPercent)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Process CPU utilization"
            style={{ width: "100%", height: "4px", background: themeColors?.borderSubtle || "#1f2536", borderRadius: "9999px", marginTop: "0.625rem", overflow: "hidden" }}
          >
            <div
              className="slz-bar"
              style={{
                width: `${Math.min(100, cpuPercent)}%`,
                height: "100%",
                background: cpuPercent > 80 ? "#ef4444" : themeColors?.accent || "#38bdf8",
                transition: "width 250ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          </div>
        </div>

        <div
          style={{
            padding: "0.875rem 1rem",
            borderRadius: "var(--slz-radius-md, 0.5rem)",
            background: themeColors?.surfaceSubtle || "#161b28",
            border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", color: themeColors?.textMuted || "#94a3b8", marginBottom: "0.45rem" }}>
            <HardDrive size={14} aria-hidden="true" />
            <span style={{ fontSize: "0.8125rem", fontWeight: 500 }}>Memory RSS</span>
          </div>
          <div className="slz-tabular" style={{ fontSize: "1.375rem", fontWeight: 600, color: themeColors?.text || "#f1f5f9" }}>
            {memoryRssMb}{" "}
            <span style={{ fontSize: "0.8125rem", fontWeight: 500, color: themeColors?.textMuted || "#94a3b8" }}>MB</span>
          </div>
          <div style={{ fontSize: "0.75rem", color: themeColors?.textMuted || "#94a3b8", marginTop: "0.5rem" }}>
            Total process allocation
          </div>
        </div>

        <div
          style={{
            padding: "0.875rem 1rem",
            borderRadius: "var(--slz-radius-md, 0.5rem)",
            background: themeColors?.surfaceSubtle || "#161b28",
            border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", color: themeColors?.textMuted || "#94a3b8", marginBottom: "0.45rem" }}>
            <Box size={14} aria-hidden="true" />
            <span style={{ fontSize: "0.8125rem", fontWeight: 500 }}>V8 heap</span>
          </div>
          <div className="slz-tabular" style={{ fontSize: "1.375rem", fontWeight: 600, color: themeColors?.text || "#f1f5f9" }}>
            {heapUsedMb}{" "}
            <span style={{ fontSize: "0.8125rem", fontWeight: 500, color: themeColors?.textMuted || "#94a3b8" }}>
              / {heapTotalMb} MB
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={heapPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="V8 heap utilization"
            style={{ width: "100%", height: "4px", background: themeColors?.borderSubtle || "#1f2536", borderRadius: "9999px", marginTop: "0.625rem", overflow: "hidden" }}
          >
            <div
              className="slz-bar"
              style={{
                width: `${heapPercent}%`,
                height: "100%",
                background: heapPercent >= 90 ? "#ef4444" : "#10b981",
                transition: "width 250ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          </div>
        </div>

        <div
          style={{
            padding: "0.875rem 1rem",
            borderRadius: "var(--slz-radius-md, 0.5rem)",
            background: themeColors?.surfaceSubtle || "#161b28",
            border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", color: themeColors?.textMuted || "#94a3b8", marginBottom: "0.45rem" }}>
            <Zap size={14} aria-hidden="true" />
            <span style={{ fontSize: "0.8125rem", fontWeight: 500 }}>Event loop lag</span>
          </div>
          <div className="slz-tabular" style={{ fontSize: "1.375rem", fontWeight: 600, color: themeColors?.text || "#f1f5f9" }}>
            {eventLoopLagMs}{" "}
            <span style={{ fontSize: "0.8125rem", fontWeight: 500, color: themeColors?.textMuted || "#94a3b8" }}>ms</span>
          </div>
          <div style={{ fontSize: "0.75rem", color: lagStatus.color, marginTop: "0.5rem", fontWeight: 500 }}>
            {lagStatus.label}
          </div>
        </div>
      </div>
    </div>
  );
}
