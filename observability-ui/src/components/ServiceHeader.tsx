import React from "react";
import { RefreshCw, Server, Clock, Tag, Target } from "lucide-react";
import { ObservabilitySnapshot } from "../types.js";
import { useObservability } from "../context.js";

export interface ServiceHeaderProps {
  snapshot: ObservabilitySnapshot | null;
  onRefresh: () => void;
  isRefreshing?: boolean;
  isMock?: boolean;
  activeErrorRate?: number;
}

export function ServiceHeader({
  snapshot,
  onRefresh,
  isRefreshing = false,
  isMock = false,
  activeErrorRate,
}: ServiceHeaderProps) {
  const { themeColors } = useObservability();
  const serviceName = snapshot?.service.name || "backend-service";
  const env = snapshot?.service.environment || "development";
  const uptime = snapshot?.service.uptimeSeconds
    ? formatUptime(snapshot.service.uptimeSeconds)
    : "0s";
  const timestamp = snapshot?.service.timestamp
    ? new Date(snapshot.service.timestamp).toLocaleTimeString()
    : "--:--:--";

  const healthStatus = React.useMemo(() => {
    if (!snapshot) {
      return {
        label: "Healthy",
        color: "#34d399",
        bg: "rgba(16, 185, 129, 0.1)",
        border: "rgba(16, 185, 129, 0.25)",
      };
    }

    const errorRate = activeErrorRate !== undefined ? activeErrorRate : snapshot.summary?.errorRate || 0;
    const p95Latency = snapshot.summary?.p95LatencyMs || 0;
    const cpu = snapshot.runtime?.cpuPercent || 0;
    const lag = snapshot.runtime?.eventLoopLagMs || 0;
    const heapUsed = snapshot.runtime?.heapUsedMb || 0;
    const heapTotal = snapshot.runtime?.heapTotalMb || 1;
    const heapUsagePct = heapUsed > 128 ? (heapUsed / heapTotal) * 100 : 0;

    if (errorRate >= 5.0 || p95Latency >= 2000 || cpu >= 90 || lag >= 100 || heapUsagePct >= 95) {
      return {
        label: "Critical",
        color: "#f87171",
        bg: "rgba(239, 68, 68, 0.1)",
        border: "rgba(239, 68, 68, 0.28)",
      };
    }

    if (errorRate >= 1.0 || p95Latency >= 800 || cpu >= 75 || lag >= 30 || heapUsagePct >= 85) {
      return {
        label: "Degraded",
        color: "#fbbf24",
        bg: "rgba(245, 158, 11, 0.1)",
        border: "rgba(245, 158, 11, 0.28)",
      };
    }

    return {
      label: "Healthy",
      color: "#34d399",
      bg: "rgba(16, 185, 129, 0.1)",
      border: "rgba(16, 185, 129, 0.25)",
    };
  }, [snapshot, activeErrorRate]);

  const sloStatusColor =
    snapshot?.slo?.status === "healthy"
      ? { color: "#34d399", bg: "rgba(16, 185, 129, 0.1)", border: "rgba(16, 185, 129, 0.25)" }
      : snapshot?.slo?.status === "at_risk"
      ? { color: "#fbbf24", bg: "rgba(245, 158, 11, 0.1)", border: "rgba(245, 158, 11, 0.28)" }
      : { color: "#f87171", bg: "rgba(239, 68, 68, 0.1)", border: "rgba(239, 68, 68, 0.28)" };

  return (
    <header
      className="slz-card"
      style={{
        background: themeColors?.headerBg || "#11141e",
        border: `1px solid ${themeColors?.cardBorder || "#1f2536"}`,
        borderRadius: "var(--slz-radius-lg, 0.75rem)",
        padding: "1rem 1.25rem",
        marginBottom: "1.25rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.875rem",
        width: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.75rem",
          paddingBottom: "0.875rem",
          borderBottom: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
          width: "100%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", minWidth: 0, flexWrap: "wrap" }}>
          <div
            style={{
              background: themeColors?.surfaceSubtle || "#161b28",
              border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
              width: "2.25rem",
              height: "2.25rem",
              borderRadius: "var(--slz-radius-md, 0.5rem)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: themeColors?.accent || "#38bdf8",
              flexShrink: 0,
            }}
          >
            <Server size={18} aria-hidden="true" />
          </div>

          <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
              <h1
                style={{
                  color: themeColors?.text || "#f1f5f9",
                  fontSize: "1.125rem",
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                  margin: 0,
                  lineHeight: 1.25,
                }}
              >
                {serviceName}
              </h1>
              <span
                style={{
                  padding: "0.15rem 0.5rem",
                  borderRadius: "var(--slz-radius-sm, 0.375rem)",
                  background: themeColors?.surfaceSubtle || "#161b28",
                  border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  color: themeColors?.textMuted || "#94a3b8",
                  textTransform: "capitalize",
                }}
              >
                {env}
              </span>

              {snapshot?.service.release && (
                <span
                  style={{
                    padding: "0.15rem 0.5rem",
                    borderRadius: "var(--slz-radius-sm, 0.375rem)",
                    background: themeColors?.surfaceSubtle || "#161b28",
                    border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
                    fontSize: "0.75rem",
                    fontWeight: 500,
                    color: themeColors?.textMuted || "#94a3b8",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.3rem",
                  }}
                >
                  <Tag size={12} aria-hidden="true" />
                  <span className="slz-tabular">{snapshot.service.release}</span>
                </span>
              )}
            </div>
            <span
              className="slz-tabular"
              style={{
                fontSize: "0.75rem",
                color: themeColors?.textMuted || "#94a3b8",
                marginTop: "0.15rem",
              }}
            >
              Synced at {timestamp}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={isRefreshing}
          className="slz-interactive slz-btn-ghost"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.4rem",
            padding: "0.4rem 0.8rem",
            borderRadius: "var(--slz-radius-md, 0.5rem)",
            background: themeColors?.surfaceSubtle || "#161b28",
            border: `1px solid ${themeColors?.cardBorder || "#1f2536"}`,
            color: themeColors?.text || "#f1f5f9",
            fontSize: "0.8125rem",
            fontWeight: 500,
            cursor: isRefreshing ? "not-allowed" : "pointer",
            opacity: isRefreshing ? 0.6 : 1,
          }}
        >
          <RefreshCw size={14} className={isRefreshing ? "slz-spin" : undefined} aria-hidden="true" />
          <span>{isRefreshing ? "Refreshing" : "Refresh"}</span>
        </button>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.625rem",
          fontSize: "0.8125rem",
          color: themeColors?.textMuted || "#94a3b8",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.375rem",
              padding: "0.2rem 0.6rem",
              borderRadius: "var(--slz-radius-sm, 0.375rem)",
              background: healthStatus.bg,
              color: healthStatus.color,
              border: `1px solid ${healthStatus.border}`,
              fontSize: "0.75rem",
              fontWeight: 600,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: "0.4rem",
                height: "0.4rem",
                borderRadius: "50%",
                backgroundColor: healthStatus.color,
              }}
            />
            {healthStatus.label}
          </span>

          {snapshot?.slo && (
            <span
              className="slz-tabular"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.35rem",
                padding: "0.2rem 0.6rem",
                borderRadius: "var(--slz-radius-sm, 0.375rem)",
                background: sloStatusColor.bg,
                color: sloStatusColor.color,
                border: `1px solid ${sloStatusColor.border}`,
                fontSize: "0.75rem",
                fontWeight: 600,
              }}
            >
              <Target size={12} aria-hidden="true" />
              SLO {snapshot.slo.status.replace("_", " ")} ({snapshot.slo.currentAvailability}%)
            </span>
          )}

          {isMock && (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "0.2rem 0.6rem",
                borderRadius: "var(--slz-radius-sm, 0.375rem)",
                background: "rgba(245, 158, 11, 0.1)",
                color: "#fbbf24",
                border: "1px solid rgba(245, 158, 11, 0.25)",
                fontSize: "0.75rem",
                fontWeight: 600,
              }}
            >
              Mock data
            </span>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
          <span
            className="slz-tabular"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              background: themeColors?.surfaceSubtle || "#161b28",
              padding: "0.2rem 0.6rem",
              borderRadius: "var(--slz-radius-sm, 0.375rem)",
              border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
              fontSize: "0.75rem",
              color: themeColors?.textMuted || "#94a3b8",
            }}
          >
            <Clock size={12} aria-hidden="true" />
            <span>
              Uptime <strong style={{ color: themeColors?.text || "#f1f5f9", fontWeight: 600 }}>{uptime}</strong>
            </span>
          </span>
          <span
            className="slz-tabular"
            style={{
              background: themeColors?.surfaceSubtle || "#161b28",
              padding: "0.2rem 0.6rem",
              borderRadius: "var(--slz-radius-sm, 0.375rem)",
              border: `1px solid ${themeColors?.borderSubtle || "#1f2536"}`,
              fontSize: "0.75rem",
              color: themeColors?.textMuted || "#94a3b8",
            }}
          >
            Node <strong style={{ color: themeColors?.text || "#f1f5f9", fontWeight: 600 }}>{snapshot?.runtime.nodeVersion || "v20"}</strong>
          </span>
        </div>
      </div>
    </header>
  );
}

function formatUptime(seconds: number): string {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const mins = Math.floor((seconds % 3600) / 60);

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${mins}m ${seconds % 60}s`;
}
